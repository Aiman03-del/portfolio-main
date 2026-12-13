import {NextResponse} from "next/server";
import {getProjects} from "@/lib/projects";
export const dynamic="force-dynamic";
// Public read-only feed of the Neon DB projects, so the main portfolio
// (aiman-uddin.vercel.app) shows the same live data. No writes here.
export async function GET(){
 const projects=await getProjects();
 return NextResponse.json({projects},{
  headers:{
   "Access-Control-Allow-Origin":"*",
   "Cache-Control":"public, s-maxage=60, stale-while-revalidate=300",
  },
 });
}
