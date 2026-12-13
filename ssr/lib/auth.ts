import crypto from "crypto";
export const ADMIN="ausiaam83@gmail.com";
const secret=()=>process.env.ADMIN_SESSION_SECRET||process.env.GOOGLE_CLIENT_SECRET||"dev-secret";
export function makeSession(email:string){const p=Buffer.from(JSON.stringify({email,exp:Date.now()+7*864e5})).toString("base64url");
 const s=crypto.createHmac("sha256",secret()).update(p).digest("base64url");return p+"."+s;}
export function isAdmin(req:Request){const c=req.headers.get("cookie")||"";const m=c.match(/admin_session=([^;]+)/);if(!m)return false;
 const [p,s]=m[1].split(".");const exp=crypto.createHmac("sha256",secret()).update(p).digest("base64url");
 if(s!==exp)return false;try{const d=JSON.parse(Buffer.from(p,"base64url").toString());
 return d.email===ADMIN&&d.exp>Date.now();}catch{return false;}}
