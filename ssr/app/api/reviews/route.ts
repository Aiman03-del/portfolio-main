import {NextResponse} from "next/server";import {isAdmin} from "@/lib/auth";import {sql,ensureReviewsTable} from "@/lib/neon";
export const dynamic="force-dynamic";
const deny=()=>NextResponse.json({error:"unauthorized"},{status:401});
const cols="reviewer_name,reviewer_photo_url,company_name,review_text,rating,project_slug,project_title,company_link,facebook_link,other_link,sort_order,is_visible";
const vals=(b:any)=>[b.reviewer_name,b.reviewer_photo_url||"",b.company_name||"",b.review_text,b.rating?+b.rating:null,b.project_slug||"",b.project_title||"",b.company_link||"",b.facebook_link||"",b.other_link||"",b.sort_order??0,b.is_visible!==false];
export async function GET(req:Request){if(!isAdmin(req))return deny();try{await ensureReviewsTable();
 return NextResponse.json(await sql("select * from portfolio_reviews order by sort_order asc,created_at desc"));}catch(e:any){return NextResponse.json({error:"database_unavailable",detail:String(e.message||e).slice(0,200),reviews:[]},{status:200});}}
export async function POST(req:Request){if(!isAdmin(req))return deny();await ensureReviewsTable();const b=await req.json();
 const rows=await sql(`insert into portfolio_reviews(${cols}) values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) returning *`,vals(b));
 return NextResponse.json(rows[0]);}
export async function PATCH(req:Request){if(!isAdmin(req))return deny();await ensureReviewsTable();const b=await req.json();
 const rows=await sql(`update portfolio_reviews set reviewer_name=$1,reviewer_photo_url=$2,company_name=$3,review_text=$4,rating=$5,project_slug=$6,project_title=$7,company_link=$8,facebook_link=$9,other_link=$10,sort_order=$11,is_visible=$12 where id=$13 returning *`,[...vals(b),b.id]);
 return NextResponse.json(rows[0]);}
export async function DELETE(req:Request){if(!isAdmin(req))return deny();const id=new URL(req.url).searchParams.get("id");
 await sql("delete from portfolio_reviews where id=$1",[id]);return NextResponse.json({ok:true});}
