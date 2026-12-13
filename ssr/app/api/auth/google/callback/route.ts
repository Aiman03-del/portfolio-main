import {NextResponse} from "next/server";import {ADMIN,makeSession} from "@/lib/auth";
export const dynamic="force-dynamic";
export async function GET(req:Request){const url=new URL(req.url),code=url.searchParams.get("code");
 const fail=(e:string)=>NextResponse.redirect(new URL("/admin?error="+e,req.url));
 if(!code||!process.env.GOOGLE_CLIENT_ID||!process.env.GOOGLE_CLIENT_SECRET)return fail("google_env_not_set");
 const r=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},
  body:new URLSearchParams({code,client_id:process.env.GOOGLE_CLIENT_ID,client_secret:process.env.GOOGLE_CLIENT_SECRET,
  redirect_uri:url.origin+"/api/auth/google/callback",grant_type:"authorization_code"})});
 const t=await r.json();if(!r.ok||!t.access_token)return fail("token_failed");
 const u=await (await fetch("https://openidconnect.googleapis.com/v1/userinfo",{headers:{Authorization:`Bearer ${t.access_token}`}})).json();
 if((u.email||"").toLowerCase()!==ADMIN||!u.email_verified)return fail("only_admin");
 const res=NextResponse.redirect(new URL("/admin",req.url));
 res.cookies.set("admin_session",makeSession(ADMIN),{httpOnly:true,secure:true,sameSite:"lax",path:"/",maxAge:7*86400});
 return res;}
