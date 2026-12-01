import { list, get, del } from "@vercel/blob";
import { Readable } from "node:stream";
import { auth, cookie, sameOrigin } from "../../server/admin.js";

const storeId = () => process.env.CIVIL_TEC_STORE_ID || process.env.BLOB_STORE_ID;
const blobOptions = () => ({ storeId: storeId() });

async function readJsonStream(stream) {
  return JSON.parse(await new Response(stream).text());
}

export default async function handler(req, res) {
  const action = String(req.query?.action || "");

  if (action === "session" && req.method === "GET") {
    return res.status(200).json({ authenticated: auth(req, { status() { return this; }, json() {} }) });
  }

  if (action === "logout" && req.method === "POST") {
    if (!sameOrigin(req)) return res.status(403).json({ error: "Origem inválida." });
    res.setHeader("Set-Cookie", cookie(req, true));
    return res.status(200).json({ ok: true });
  }

  if (!auth(req, res)) return;

  try {
    if (!storeId()) {
      return res.status(503).json({ error: "O armazenamento Blob não está conectado ao projeto. Verifique a conexão em Vercel → Storage." });
    }

    if (action === "list" && req.method === "GET") {
      const { blobs } = await list({
        prefix: "submissions/records/",
        limit: 1000,
        ...blobOptions(),
      });

      const rows = await Promise.all(blobs.map(async (blob) => {
        try {
          const record = await get(blob.pathname, {
            access: "private",
            ...blobOptions(),
          });
          if (!record || record.statusCode !== 200 || !record.stream) return null;
          return await readJsonStream(record.stream);
        } catch (error) {
          console.error("Falha ao ler registro CivilTec:", blob.pathname, error);
          return null;
        }
      }));

      return res.status(200).json({
        submissions: rows
          .filter(Boolean)
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
      });
    }

    if (action === "delete" && req.method === "POST") {
      if (!sameOrigin(req)) return res.status(403).json({ error: "Origem inválida." });

      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      const id = String(body.id || "");
      if (!/^[a-f0-9-]{36}$/i.test(id)) {
        return res.status(400).json({ error: "Identificador inválido." });
      }

      const recordPath = `submissions/records/${id}.json`;
      const record = await get(recordPath, { access: "private", ...blobOptions() });
      if (!record || record.statusCode !== 200 || !record.stream) {
        return res.status(404).json({ error: "Artigo não encontrado." });
      }

      const metadata = await readJsonStream(record.stream);
      const filePath = String(metadata.filePath || "");
      if (!filePath.startsWith(`submissions/files/${id}/`)) {
        return res.status(400).json({ error: "Caminho do arquivo inválido. Nada foi excluído." });
      }

      await del([filePath, recordPath], blobOptions());
      return res.status(200).json({ ok: true });
    }

    if (action === "download" && req.method === "GET") {
      const id = String(req.query?.id || "");
      if (!/^[a-f0-9-]{36}$/i.test(id)) {
        return res.status(400).json({ error: "Identificador inválido." });
      }

      const record = await get(`submissions/records/${id}.json`, {
        access: "private",
        ...blobOptions(),
      });
      if (!record || record.statusCode !== 200 || !record.stream) {
        return res.status(404).json({ error: "Artigo não encontrado." });
      }

      const metadata = await readJsonStream(record.stream);
      const filePath = String(metadata.filePath || "");
      if (!filePath.startsWith(`submissions/files/${id}/`)) {
        return res.status(404).json({ error: "Arquivo não encontrado." });
      }

      const file = await get(filePath, { access: "private", ...blobOptions() });
      if (!file || file.statusCode !== 200 || !file.stream) {
        return res.status(404).json({ error: "Arquivo não encontrado." });
      }

      const filename = String(metadata.originalName || "artigo").replace(/[\\r\\n"]/g, "_");
      res.setHeader("Content-Type", file.blob?.contentType || "application/octet-stream");
      res.setHeader("Content-Disposition", `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
      res.setHeader("Cache-Control", "private, no-store");
      return Readable.fromWeb(file.stream).pipe(res);
    }

    return res.status(404).json({ error: "Ação não encontrada." });
  } catch (error) {
    console.error("Admin CivilTec:", error);
    return res.status(503).json({
      error: "Não foi possível acessar o armazenamento privado. Confira a conexão do Blob e as credenciais do projeto.",
    });
  }
}
