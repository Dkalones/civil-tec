import { FileText, Download, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import SectionHeading from "@/components/site/SectionHeading";

const DOCUMENTS = [
  { label: "Edital de submissão", href: "https://drive.google.com/uc?export=download&id=193n0MW7MdMBUXt36kcd6hUjtxXx97b2n" },
  { label: "Template do artigo (Word)", href: "https://docs.google.com/document/d/1QiM-_cVkVkILxkjQYHAhrWliWD8rW6zO/export?format=docx" },
  { label: "Orientações de formatação (Word)", href: "https://docs.google.com/document/d/1CW7Mw2fYklmPf66ZcvoJIaykv5DFyXDd/export?format=docx" },
];

export default function CallForPapers({ preview = false }) {
  return (
    <section id="submissao" className="relative overflow-hidden border-t border-ink bg-ink">
      <div className="blueprint-grid-dark absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 md:py-16">
        <SectionHeading
          index="05"
          eyebrow="Artigos e trabalhos"
          tone="dark"
          title="Compartilhe sua pesquisa."
          description={preview ? "Consulte as orientações e envie seu trabalho científico pela área de submissão." : "Consulte o edital e acesse os documentos necessários para preparar sua submissão."}
        />
        {preview ? (
          <div className="mt-8 flex flex-col items-start justify-between gap-5 border border-ink-foreground/20 bg-ink-foreground/[0.05] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <FileText className="mt-1 h-6 w-6 shrink-0 text-signal" aria-hidden="true" />
              <div>
                <p className="font-heading text-base font-bold text-white">Edital, modelos e envio de trabalhos</p>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-white/60">Acesse os documentos e envie seu artigo pela área de submissão.</p>
              </div>
            </div>
            <Link to="/submissao" className="inline-flex shrink-0 items-center gap-2 bg-signal px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition hover:brightness-110">
              Acessar submissão <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {DOCUMENTS.map((document) => (
              <a key={document.label} href={document.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-[150px] flex-col justify-between border border-ink-foreground/20 bg-ink-foreground/[0.04] p-5 transition hover:border-signal hover:bg-ink-foreground/[0.08]">
                <div className="flex items-start justify-between gap-3">
                  <FileText className="h-5 w-5 text-signal" aria-hidden="true" />
                  <Download className="h-4 w-4 text-ink-foreground/50 transition group-hover:text-signal" aria-hidden="true" />
                </div>
                <span className="mt-6 font-heading text-sm font-bold text-ink-foreground">{document.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
