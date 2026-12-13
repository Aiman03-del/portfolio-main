import {sql,ensureTable} from "./neon";
export type Project={slug:string;title:string;description:string;demo_url:string;image:string;gallery:string[];featured:boolean;sort_order:number;tags?:string[]};
export const dynamic="force-dynamic";
// Server-only: projects come ONLY from the Neon database. No seed/demo fallback:
// if the database is empty or unreachable the site shows no projects.
export async function getProjects():Promise<Project[]>{
 try{await ensureTable();}catch(e){console.error("ensureTable",e);}
 try{const d=await sql("select * from portfolio_projects order by sort_order asc");
  return d.map(fix);}catch(e){console.error("getProjects",e);return [];}
}
const local=(u:string)=>u?.replace("https://aiman-uddin.vercel.app/projects/gallery/","/projects/")||"";
const fix=(p:Project):Project=>({...p,
 title:(p.title||"").replace(/\s*\[Neon DB\]\s*/i,"").trim(),
 tags:Array.isArray(p.tags)?p.tags:[],
 image:local(p.image),gallery:(p.gallery||[]).map(local)});
