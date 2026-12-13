import {NextResponse} from "next/server";import {isAdmin} from "@/lib/auth";import {sql,ensureTable} from "@/lib/neon";
export const dynamic="force-dynamic";
const deny=()=>NextResponse.json({error:"unauthorized"},{status:401});
export async function GET(req:Request){if(!isAdmin(req))return deny();try{await ensureTable();
 return NextResponse.json(await sql("select * from portfolio_projects order by sort_order asc"));}catch(e:any){return NextResponse.json({error:"database_unavailable",detail:String(e.message||e).slice(0,200),projects:[]},{status:200});}}
export async function POST(req:Request){if(!isAdmin(req))return deny();await ensureTable();const b=await req.json();
 const rows=await sql(`insert into portfolio_projects(slug,title,description,demo_url,image,gallery,featured,sort_order,tags) values($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9::jsonb) returning *`,
 [b.slug,b.title,b.description||"",b.demo_url||"",b.image||"",JSON.stringify(b.gallery||[]),!!b.featured,b.sort_order??99,JSON.stringify(b.tags||[])]);
 return NextResponse.json(rows[0]);}
export async function PATCH(req:Request){if(!isAdmin(req))return deny();await ensureTable();const b=await req.json();
 const rows=await sql(`update portfolio_projects set slug=$1,title=$2,description=$3,demo_url=$4,image=$5,gallery=$6::jsonb,featured=$7,sort_order=$8,tags=$9::jsonb where id=$10 returning *`,
 [b.slug,b.title,b.description||"",b.demo_url||"",b.image||"",JSON.stringify(b.gallery||[]),!!b.featured,b.sort_order??99,JSON.stringify(b.tags||[]),b.id]);
 return NextResponse.json(rows[0]);}
export async function DELETE(req:Request){if(!isAdmin(req))return deny();const id=new URL(req.url).searchParams.get("id");
 await sql("delete from portfolio_projects where id=$1",[id]);return NextResponse.json({ok:true});}
