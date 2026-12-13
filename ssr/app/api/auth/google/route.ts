import {NextResponse} from "next/server";
export const dynamic="force-dynamic";
export async function GET(req:Request){const id=process.env.GOOGLE_CLIENT_ID;
 if(!id)return NextResponse.redirect(new URL("/admin?error=google_env_not_set",req.url));
 const origin=new URL(req.url).origin;
 const u=new URL("https://accounts.google.com/o/oauth2/v2/auth");
 u.searchParams.set("client_id",id);u.searchParams.set("redirect_uri",origin+"/api/auth/google/callback");
 u.searchParams.set("response_type","code");u.searchParams.set("scope","openid email profile");
 u.searchParams.set("login_hint","ausiaam83@gmail.com");u.searchParams.set("prompt","select_account");
 return NextResponse.redirect(u);}
