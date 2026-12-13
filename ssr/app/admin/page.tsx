"use client";
import {useEffect,useState} from "react";
const URL_=process.env.NEXT_PUBLIC_SUPABASE_URL, KEY=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const ADMIN="ausiaam83@gmail.com";
type P={id?:string;slug:string;title:string;description:string;demo_url:string;image:string;gallery:string[];featured:boolean;sort_order:number};
const empty:P={slug:"",title:"",description:"",demo_url:"",image:"",gallery:[],featured:false,sort_order:99};
const GoogleG=()=>(<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.4 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z"/></svg>);
export default function Admin(){
 const [token,setToken]=useState(""),[email,setEmail]=useState(ADMIN),[pw,setPw]=useState(""),
 [list,setList]=useState<P[]>([]),[form,setForm]=useState<P>(empty),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
 const H=()=>({apikey:KEY||"",Authorization:`Bearer ${token}`,"Content-Type":"application/json",Prefer:"return=representation"});
 async function load(t=token){const r=await fetch(`${URL_}/rest/v1/portfolio_projects?select=*&order=sort_order.asc`,{headers:{apikey:KEY||"",Authorization:`Bearer ${t}`}});
  if(r.ok)setList(await r.json());else setMsg("Load failed — run seed SQL first.");}
 // Accept a token only after Supabase confirms it belongs to the admin email.
 async function accept(t:string){
  const r=await fetch(`${URL_}/auth/v1/user`,{headers:{apikey:KEY||"",Authorization:`Bearer ${t}`}});
  const u=r.ok?await r.json():null;
  if(!u||(u.email||"").toLowerCase()!==ADMIN){
   sessionStorage.removeItem("admin_token");setToken("");
   setMsg("Only "+ADMIN+" can sign in.");return false;}
  sessionStorage.setItem("admin_token",t);setToken(t);setMsg("Signed in as "+ADMIN+".");load(t);return true;}
 useEffect(()=>{
  // Google OAuth (Supabase) returns here with #access_token=... or #error_description=...
  const h=new URLSearchParams(location.hash.replace(/^#/,""));
  const err=h.get("error_description")||h.get("error"), at=h.get("access_token");
  if(err||at)history.replaceState(null,"",location.pathname);
  if(err){setMsg("Google sign-in failed: "+err);return;}
  if(at){accept(at);return;}
  const t=sessionStorage.getItem("admin_token");if(t)accept(t);
 },[]);
 function googleLogin(){
  if(!URL_||!KEY){setMsg("Auth env not set yet.");return;}
  setBusy(true);setMsg("Redirecting to Google…");
  const redirect=encodeURIComponent(location.origin+"/admin");
  location.href=`${URL_}/auth/v1/authorize?provider=google&redirect_to=${redirect}`;}
 async function login(e:any){e.preventDefault();
  if(email.trim().toLowerCase()!==ADMIN){setMsg("Only "+ADMIN+" can sign in.");return;}
  const r=await fetch(`${URL_}/auth/v1/token?grant_type=password`,{method:"POST",headers:{apikey:KEY||"","Content-Type":"application/json"},body:JSON.stringify({email,password:pw})});
  const d=await r.json();
  if(!r.ok||!d.access_token){setMsg(d.error_description||d.msg||"Login failed.");return;}
  accept(d.access_token);}
 function signOut(){sessionStorage.removeItem("admin_token");setToken("");setList([]);setMsg("Signed out.");}
 async function save(e:any){e.preventDefault();const body={...form,gallery:form.gallery.filter(Boolean)};
  const r=form.id?await fetch(`${URL_}/rest/v1/portfolio_projects?id=eq.${form.id}`,{method:"PATCH",headers:H(),body:JSON.stringify(body)})
   :await fetch(`${URL_}/rest/v1/portfolio_projects`,{method:"POST",headers:H(),body:JSON.stringify(body)});
  setMsg(r.ok?"Saved.":"Save failed: "+(await r.text()).slice(0,200));if(r.ok){setForm(empty);load();}}
 async function del(p:P){if(!confirm("Delete "+p.title+"?"))return;
  const r=await fetch(`${URL_}/rest/v1/portfolio_projects?id=eq.${p.id}`,{method:"DELETE",headers:H()});
  setMsg(r.ok?"Deleted.":"Delete failed.");load();}
 if(!URL_||!KEY)return(<main className="wrap"><p className="mono">Protected</p><h2>Admin login</h2>
  <div className="adminform">
   <button className="googlebtn" type="button" disabled><GoogleG/> Continue with Google</button>
   <p className="sub">Auth env not set yet (NEXT_PUBLIC_SUPABASE_URL / ANON_KEY). Add them in Vercel, then sign in with Google as {ADMIN}.</p>
  </div></main>);
 if(!token)return(<main className="wrap"><p className="mono">Protected</p><h2>Admin login</h2>
  <div className="adminform">
   <button className="googlebtn" type="button" onClick={googleLogin} disabled={busy}><GoogleG/> Continue with Google</button>
   <p className="orline"><span>or with email</span></p>
  </div>
  <form className="adminform" onSubmit={login}><label>Email<input value={email} onChange={e=>setEmail(e.target.value)} required/></label>
  <label>Password<input type="password" value={pw} onChange={e=>setPw(e.target.value)} required/></label>
  <button className="btn" type="submit">Sign in</button>
  <p className="sub">Admin only: {ADMIN}</p>{msg&&<p>{msg}</p>}</form></main>);
 const set=(k:string,v:any)=>setForm({...form,[k]:v});
 return(<main className="wrap"><p className="mono">Admin · {ADMIN}</p><h2>Projects</h2>{msg&&<p>{msg}</p>}
  <p><button className="btn" type="button" onClick={signOut}>Sign out</button></p>
  <div className="grid">{list.map(p=><div className="card" key={p.slug}>{p.image&&<img src={p.image} alt=""/>}
   <h3>{p.title}{p.featured?" ★":""}</h3><p>{p.slug}</p>
   <button className="btn" onClick={()=>setForm(p)}>Edit</button>{" "}
   <button className="btn" onClick={()=>del(p)}>Delete</button></div>)}</div>
  <h2 style={{marginTop:60}}>{form.id?"Edit":"Add"} project</h2>
  <form className="adminform" onSubmit={save}>
   <label>Title<input value={form.title} onChange={e=>set("title",e.target.value)} required/></label>
   <label>Slug<input value={form.slug} onChange={e=>set("slug",e.target.value)} required/></label>
   <label>Description<textarea value={form.description||""} onChange={e=>set("description",e.target.value)}/></label>
   <label>Live URL<input value={form.demo_url||""} onChange={e=>set("demo_url",e.target.value)}/></label>
   <label>Cover image URL<input value={form.image||""} onChange={e=>set("image",e.target.value)}/></label>
   <label>Gallery URLs (one per line)<textarea value={(form.gallery||[]).join("\n")} onChange={e=>set("gallery",e.target.value.split("\n"))}/></label>
   <label>Sort order<input type="number" value={form.sort_order} onChange={e=>set("sort_order",+e.target.value)}/></label>
   <label><input type="checkbox" checked={form.featured} onChange={e=>set("featured",e.target.checked)}/> Featured</label>
   <div><button className="btn" type="submit">Save project</button>{" "}
   <button className="btn" type="button" onClick={()=>setForm(empty)}>New / clear</button></div>
  </form></main>);
}
