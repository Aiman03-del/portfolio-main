import {NextResponse} from "next/server";
import {sql,ensureReviewsTable} from "@/lib/neon";
export const revalidate=3600;
// Public read-only feed of visible reviews for the main portfolio.
// No writes here; reviews are managed in /admin.
export async function GET(){
 let reviews:any[]=[];
 try{await ensureReviewsTable();
  reviews=await sql("select id,reviewer_name,reviewer_photo_url,company_name,review_text,rating,project_slug,project_title,company_link,facebook_link,other_link,sort_order,created_at from portfolio_reviews where is_visible=true order by sort_order asc,created_at desc");
 }catch(e){console.error("reviews feed",e);}
 return NextResponse.json({reviews},{
  headers:{
   "Access-Control-Allow-Origin":"*",
   "Cache-Control":"public, s-maxage=3600, stale-while-revalidate=86400",
   "CDN-Cache-Control":"public, s-maxage=3600, stale-while-revalidate=86400",
  },
 });
}
