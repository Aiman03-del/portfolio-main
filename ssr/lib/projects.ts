import seed from "./seed.json";import {sql} from "./neon";
export type Project={slug:string;title:string;description:string;demo_url:string;image:string;gallery:string[];featured:boolean;sort_order:number;tags?:string[]};
const TAGS:Record<string,string[]>={visimet:["Next.js","Google Analytics API","OAuth","Cloudflare"],"jr-sportswear":["Next.js","TypeScript","Supabase","AI Chatbot"],freshhire:["Next.js","TypeScript","Supabase","Tailwind CSS"],cineorbit:["Next.js","TypeScript","TMDB API","Tailwind CSS"],"falcon-warriors":["Next.js","TypeScript","Supabase","Tailwind CSS"],wavvy:["Next.js","TypeScript","Tailwind CSS"],aimanos:["React","TypeScript","Tailwind CSS"],avihire:["Next.js","React","TypeScript","Tailwind CSS"],brainiacs:["Next.js","React","TypeScript","Supabase"],resumly:["Next.js","TypeScript","Tailwind CSS"],fourier:["React","TypeScript","Web Audio API"],glowify:["React","TypeScript","Tailwind CSS"],"l-or-sombre":["React","TypeScript","Tailwind CSS"],healers:["React","TypeScript","Tailwind CSS"],"noir-expresso":["React","TypeScript","Tailwind CSS"]};
export const dynamic="force-dynamic";
// Server-only: reads Supabase (ausiaam83 portfolio DB) when env set, seed fallback so site never breaks.
export async function getProjects():Promise<Project[]>{
 try{const d=await sql("select * from portfolio_projects order by sort_order asc");
  if(d.length)return d.map(fix);}catch{}
 return (seed as Project[]).map(fix);
}

const fix=(p:Project):Project=>({...p,tags:p.tags?.length?p.tags:(TAGS[p.slug]||[]),
 image:p.image?.replace("https://aiman-uddin.vercel.app/projects/gallery/visimet-","/projects/visimet-"),
 gallery:(p.gallery||[]).map(g=>g.replace("https://aiman-uddin.vercel.app/projects/gallery/visimet-","/projects/visimet-"))});
