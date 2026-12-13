export async function sql(query:string,params:any[]=[]){
 const url=process.env.DATABASE_URL||process.env.NEON_DATABASE_URL; if(!url)throw new Error("DATABASE_URL not set");
 const host=new URL(url).host;
 const r=await fetch(`https://${host}/sql`,{method:"POST",headers:{"Content-Type":"application/json","Neon-Connection-String":url},body:JSON.stringify({query,params}),cache:"no-store"});
 if(!r.ok)throw new Error("Neon "+r.status+" "+(await r.text()).slice(0,200));
 const d=await r.json(); return d.rows||[];
}
export async function ensureTable(){
 await sql(`create table if not exists portfolio_projects(id uuid primary key default gen_random_uuid(),slug text unique not null,title text not null,description text,demo_url text,image text,gallery jsonb default '[]',featured boolean default false,sort_order int default 0,tags jsonb default '[]',created_at timestamptz default now())`);
 await sql(`alter table portfolio_projects add column if not exists tags jsonb default '[]'`);
 // Real-data cleanup in the database itself (idempotent)
 try{await sql(`update portfolio_projects set title=trim(regexp_replace(title,'\\s*\\[Neon DB\\]\\s*','','i')) where title ilike '%[Neon DB]%'`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set image=replace(image,'https://aiman-uddin.vercel.app/projects/gallery/','/projects/') where image like 'https://aiman-uddin.vercel.app/projects/gallery/%'`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set gallery=(select coalesce(jsonb_agg(replace(x,'https://aiman-uddin.vercel.app/projects/gallery/','/projects/')),'[]'::jsonb) from jsonb_array_elements_text(gallery) x) where gallery::text like '%aiman-uddin.vercel.app/projects/gallery/%'`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set title='Visimet',demo_url='https://visimet.pages.dev',image='/projects/visimet-1.jpg',gallery='["/projects/visimet-1.jpg","/projects/visimet-2.jpg","/projects/visimet-3.jpg","/projects/visimet-mobile.jpg"]'::jsonb,tags='["Next.js","Google Analytics API","OAuth","Cloudflare"]'::jsonb where slug='visimet' and (tags is null or tags='[]'::jsonb or demo_url='' or demo_url is null)`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set title='JR Sportswear',demo_url='https://jr-sportswear.vercel.app',image='/projects/jr-sportswear-1.jpg',gallery='["/projects/jr-sportswear-1.jpg","/projects/jr-sportswear-2.jpg","/projects/jr-sportswear-3.jpg","/projects/jr-sportswear-mobile.jpg"]'::jsonb,tags='["Next.js","TypeScript","Supabase","AI Chatbot"]'::jsonb where slug='jr-sportswear' and (tags is null or tags='[]'::jsonb or demo_url='' or demo_url is null)`);}catch(e){console.error('cleanup',e);}
}
