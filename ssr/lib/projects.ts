import seed from "./seed.json";
export type Project={slug:string;title:string;description:string;demo_url:string;image:string;gallery:string[];featured:boolean;sort_order:number};
export const dynamic="force-dynamic";
// Server-only: reads Supabase (ausiaam83 portfolio DB) when env set, seed fallback so site never breaks.
export async function getProjects():Promise<Project[]>{
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(url&&key){try{const r=await fetch(`${url}/rest/v1/portfolio_projects?select=*&order=sort_order.asc`,{headers:{apikey:key,Authorization:`Bearer ${key}`},cache:"no-store"});
  if(r.ok){const d=await r.json(); if(Array.isArray(d)&&d.length) return d.map(fix);}}catch{}}
 return (seed as Project[]).map(fix);
}

const fix=(p:Project):Project=>({...p,
 image:p.image?.replace("https://aiman-uddin.vercel.app/projects/gallery/visimet-","/projects/visimet-"),
 gallery:(p.gallery||[]).map(g=>g.replace("https://aiman-uddin.vercel.app/projects/gallery/visimet-","/projects/visimet-"))});
