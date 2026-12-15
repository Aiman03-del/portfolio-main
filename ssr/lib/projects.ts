import {sql,ensureTable} from "./neon";
import {unstable_cache} from "next/cache";
export type Project={slug:string;title:string;description:string;demo_url:string;image:string;gallery:string[];featured:boolean;sort_order:number;tags?:string[]};
// Server-only: projects come ONLY from the Neon database. No seed/demo fallback:
// if the database is empty or unreachable the site shows no projects.
async function loadProjects():Promise<Project[]>{
 try{await ensureTable();}catch(e){console.error("ensureTable",e);}
 try{const d=await sql("select * from portfolio_projects order by sort_order asc");
  return d.map(fix);}catch(e){console.error("getProjects",e);return [];}
}
const local=(u:string)=>u?.replace("https://aiman-uddin.vercel.app/projects/gallery/","/projects/")||"";
const fix=(p:Project):Project=>({...p,
 title:(p.title||"").replace(/\s*\[Neon DB\]\s*/i,"").trim(),
 tags:Array.isArray(p.tags)?p.tags:[],
 image:local(p.image),gallery:(p.gallery||[]).map(local)});

// Public pages/feed only (admin reads Neon directly): cache 1h so ISR can
// serve pages without a database round-trip on every request.
export const getProjects=unstable_cache(loadProjects,["portfolio-projects"],{revalidate:3600});
