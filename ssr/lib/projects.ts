import seed from "./seed.json";
export type Project={slug:string;title:string;description:string;demo_url:string;image:string;gallery:string[];featured:boolean;sort_order:number;tags?:string[]};
const TAGS:Record<string,string[]>={visimet:["Next.js","Google Analytics API","OAuth","Cloudflare"],"jr-sportswear":["Next.js","E-commerce","Supabase","Cloudflare"],freshhire:["Next.js","Supabase","Auth","Jobs"],cineorbit:["React","TMDB API","Movies"],"falcon-warriors":["Next.js","Supabase","Cricket"],wavvy:["React","Music","Audio"],aimanos:["React","Desktop UI","Portfolio"],avihire:["Next.js","Jobs","Aviation"],brainiacs:["Next.js","LMS","Education"],resumly:["React","Resume","PDF"],fourier:["Canvas","Math","Visualisation"],glowify:["Next.js","E-commerce","Beauty"],"l-or-sombre":["Next.js","Luxury","Perfume"],healers:["Next.js","Healthcare","Booking"],"noir-expresso":["Next.js","Coffee","Restaurant"]};
export const dynamic="force-dynamic";
// Server-only: reads Neon portfolio-ssr DB (DATABASE_URL) first, then Supabase, seed fallback so site never breaks. Admin: ausiaam83@gmail.com only.
export async function getProjects():Promise<Project[]>{
const db=process.env.DATABASE_URL;
if(db){try{const host=new URL(db).host;const r=await fetch(`https://${host}/sql`,{method:"POST",headers:{"Content-Type":"application/json","Neon-Connection-String":db},body:JSON.stringify({query:"select slug,title,description,demo_url,image,gallery,featured,sort_order,tags from public.portfolio_projects order by sort_order asc",params:[]}),cache:"no-store"});if(r.ok){const d=await r.json();const rows=d.rows||d;if(Array.isArray(rows)&&rows.length)return rows.map(fix);}}catch{}}
const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if(url&&key){try{const r=await fetch(`${url}/rest/v1/portfolio_projects?select=*&order=sort_order.asc`,{headers:{apikey:key,Authorization:`Bearer ${key}`},cache:"no-store"});
if(r.ok){const d=await r.json(); if(Array.isArray(d)&&d.length) return d.map(fix);}}catch{}}
return (seed as Project[]).map(fix);
}
const fix=(p:Project):Project=>({...p,tags:p.tags?.length?p.tags:(TAGS[p.slug]||[]),
image:p.image?.replace("https://aiman-uddin.vercel.app/projects/gallery/visimet-","/projects/visimet-").replace("https://aiman-uddin.vercel.app/projects/gallery/jr-","/projects/jr-"),
gallery:(p.gallery||[]).map(g=>g.replace("https://aiman-uddin.vercel.app/projects/gallery/visimet-","/projects/visimet-").replace("https://aiman-uddin.vercel.app/projects/gallery/jr-","/projects/jr-"))});
