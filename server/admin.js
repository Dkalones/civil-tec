import { createHmac, timingSafeEqual } from "node:crypto";
const NAME="civiltec_admin";
function key(){const s=process.env.CIVILTEC_SESSION_SECRET;if(!s||s.length<32)throw new Error("Configure CIVILTEC_SESSION_SECRET (32+ caracteres).");return s;}
function sig(v){return createHmac("sha256",key()).update(v).digest("hex");}
export function cookie(req,logout=false){const secure=process.env.VERCEL==="1"||req.headers["x-forwarded-proto"]==="https";const exp=logout?0:Date.now()+8*60*60*1000;const v=logout?"":`${exp}.${sig(String(exp))}`;return `${NAME}=${v}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${logout?0:28800}${secure?"; Secure":""}`;}
export function valid(req){try{const raw=req.headers.cookie||"";const v=raw.split(";").map(x=>x.trim()).find(x=>x.startsWith(NAME+"="))?.slice(NAME.length+1)||"";const [exp,s]=decodeURIComponent(v).split(".");if(!exp||!s||Number(exp)<Date.now())return false;const a=Buffer.from(s),b=Buffer.from(sig(exp));return a.length===b.length&&timingSafeEqual(a,b);}catch{return false;}}
export function auth(req,res){if(!valid(req)){res.status(401).json({error:"Sessão expirada. Entre novamente."});return false;}return true;}
export function body(req){return typeof req.body==="string"?JSON.parse(req.body||"{}"):req.body||{};}
export function sameOrigin(req){const o=req.headers.origin;if(!o)return true;try{return new URL(o).host===(req.headers["x-forwarded-host"]||req.headers.host);}catch{return false;}}
