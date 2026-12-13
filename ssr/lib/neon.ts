export async function sql(query:string,params:any[]=[]){
 const url=process.env.DATABASE_URL||process.env.NEON_DATABASE_URL; if(!url)throw new Error("DATABASE_URL not set");
 const host=new URL(url).host;
 const r=await fetch(`https://${host}/sql`,{method:"POST",headers:{"Content-Type":"application/json","Neon-Connection-String":url},body:JSON.stringify({query,params}),cache:"no-store"});
 if(!r.ok)throw new Error("Neon "+r.status+" "+(await r.text()).slice(0,200));
 const d=await r.json(); return d.rows||[];
}
export async function ensureTable(){await sql(`create table if not exists portfolio_projects(id uuid primary key default gen_random_uuid(),slug text unique not null,title text not null,description text,demo_url text,image text,gallery jsonb default '[]',featured boolean default false,sort_order int default 0,created_at timestamptz default now())`);}
