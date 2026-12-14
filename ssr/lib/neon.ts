export async function sql(query:string,params:any[]=[]){
 const url=process.env.DATABASE_URL||process.env.NEON_DATABASE_URL; if(!url)throw new Error("DATABASE_URL not set");
 const host=new URL(url).host;
 const r=await fetch(`https://${host}/sql`,{method:"POST",headers:{"Content-Type":"application/json","Neon-Connection-String":url},body:JSON.stringify({query,params}),cache:"no-store"});
 if(!r.ok)throw new Error("Neon "+r.status+" "+(await r.text()).slice(0,200));
 const d=await r.json(); return d.rows||[];
}
export async function ensureTable(){
 await sql(`create table if not exists portfolio_projects(id uuid primary key default gen_random_uuid(),slug text unique not null,title text not null,description text,demo_url text,image text,gallery text[] default '{}',featured boolean default false,sort_order int default 0,tags text[] default '{}',created_at timestamptz default now())`);
 await sql(`alter table portfolio_projects add column if not exists tags text[] default '{}'`);
 // Real-data cleanup in the database itself (idempotent)
 try{await sql(`update portfolio_projects set title=trim(regexp_replace(title,'\\s*\\[Neon DB\\]\\s*','','i')) where title ilike '%[Neon DB]%'`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set image=replace(image,'https://aiman-uddin.vercel.app/projects/gallery/','/projects/') where image like 'https://aiman-uddin.vercel.app/projects/gallery/%'`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set gallery=(select coalesce(array_agg(replace(x,'https://aiman-uddin.vercel.app/projects/gallery/','/projects/')),'{}'::text[]) from unnest(gallery) x) where gallery::text like '%aiman-uddin.vercel.app/projects/gallery/%'`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set title='Visimet',demo_url='https://visimet.pages.dev',image='/projects/visimet-1.jpg',gallery=array['/projects/visimet-1.jpg','/projects/visimet-2.jpg','/projects/visimet-3.jpg','/projects/visimet-mobile.jpg'],tags=array['Next.js','Google Analytics API','OAuth','Cloudflare'] where slug='visimet' and (tags is null or cardinality(tags)=0)`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set title='JR Sportswear',demo_url='https://jr-sportswear.vercel.app',image='/projects/jr-sportswear-1.jpg',gallery=array['/projects/jr-sportswear-1.jpg','/projects/jr-sportswear-2.jpg','/projects/jr-sportswear-3.jpg','/projects/jr-sportswear-mobile.jpg'],tags=array['Next.js','TypeScript','Supabase','AI Chatbot'] where slug='jr-sportswear' and (tags is null or cardinality(tags)=0)`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set description='Google Analytics dashboard — sign in with Google and see your own GA4 sites, users, page views and locations in one clean view.' where slug='visimet' and description ilike '%hospital%'`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set description='eFootball tournament platform — fixtures, brackets, points tables and player profiles for a gaming community.' where slug='falcon' and description ilike '%cricket%'`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set description='Team workspace — boards, Kanban tasks and group chat in one place.' where slug='brainiacs' and description ilike '%coaching%'`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set description='Music streaming app — trending tracks, artist pages, playlists, synced lyrics and an AI song finder.' where slug='wavvy' and description ilike '%streaming UI%'`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set demo_url='https://myresumly.vercel.app' where slug='resumly' and demo_url in ('https://resumly.pages.dev','https://resumly.pages.dev/')`);}catch(e){console.error('cleanup',e);}
 try{await sql(`update portfolio_projects set demo_url=case slug when 'freshhire' then 'https://freshhirehub.vercel.app' when 'cineorbit' then 'https://cineorbit1.vercel.app' when 'falcon' then 'https://falcon-warriors.vercel.app' when 'wavvy' then 'https://wavvyplay.vercel.app' when 'aimanos' then 'https://aimanos-pro.vercel.app' when 'avihire' then 'https://avihire.co' when 'brainiacs' then 'https://brainiacs-next.vercel.app' when 'fourier' then 'https://fourier-1.vercel.app' when 'glowify' then 'https://glowify-phi.vercel.app' when 'l-or-sombre' then 'https://l-or-sombre.vercel.app' when 'healers' then 'https://healers1.netlify.app' when 'noir-expresso' then 'https://noir-expresso.vercel.app' else demo_url end where demo_url like 'https://%.pages.dev%' and slug<>'visimet'`);}catch(e){console.error('cleanup',e);}
}

export async function ensureReviewsTable(){
 await sql(`create table if not exists portfolio_reviews(id uuid primary key default gen_random_uuid(),reviewer_name text not null,reviewer_photo_url text default '',company_name text default '',review_text text not null,rating int,project_slug text default '',project_title text default '',company_link text default '',facebook_link text default '',other_link text default '',sort_order int default 0,is_visible boolean default true,created_at timestamptz default now())`);
}
