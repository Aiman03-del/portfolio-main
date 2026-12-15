import {NextResponse} from "next/server";
import {getProjects} from "@/lib/projects";
export const revalidate=3600;
// Public read-only feed of the Neon DB projects, so the main portfolio
// (aiman-uddin.vercel.app) shows the same live data. No writes here.
export async function GET(){
 const projects=await getProjects();
 return NextResponse.json({projects},{
  headers:{
   "Access-Control-Allow-Origin":"*",
   "Cache-Control":"public, s-maxage=3600, stale-while-revalidate=86400",
   "CDN-Cache-Control":"public, s-maxage=3600, stale-while-revalidate=86400",
  },
 });
}
