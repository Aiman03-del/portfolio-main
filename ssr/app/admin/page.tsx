"use client";
import {useEffect,useState} from "react";
const URL_=process.env.NEXT_PUBLIC_SUPABASE_URL, KEY=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const ADMIN="ausiaam83@gmail.com";
type P={id?:string;slug:string;title:string;description:string;demo_url:string;image:string;gallery:string[];featured:boolean;sort_order:number};
const empty:P={slug:"",title:"",description:"",demo_url:"",image:"",gallery:[],featured:false,sort_order:99};
export default function Admin(){
 const [token,setToken]=useState(""),[email,setEmail]=useState(ADMIN),[pw,setPw]=useState(""),
 [list,setList]=useState<P[]>([]),[form,setForm]=useState<P>(empty),[msg,setMsg]=useState("");
 const H=()=>({apikey:KEY||"",Authorization:`Bearer ${token}`,"Content-Type":"application/json",Prefer:"return=representation"});
 async function load(t=token){const r=await fetch(`${URL_}/rest/v1/portfolio_projects?select=*&order=sort_order.asc`,{headers:{apikey:KEY||"",Authorization:`Bearer ${t}`}});
  if(r.ok)setList(await r.json());else setMsg("Load failed — run seed SQL first.");}
 useEffect(()=>{const t=sessionStorage.getItem("admin_token");if(t){setToken(t);load(t);}},[]);
 async function login(e:any){e.preventDefault();
  if(email.trim().toLowerCase()!==ADMIN){setMsg("Only "+ADMIN+" can sign in.");return;}
  const r=await fetch(`${URL_}/auth/v1/token?grant_type=password`,{method:"POST",headers:{apikey:KEY||"","Content-Type":"application/json"},body:JSON.stringify({email,password:pw})});
  const d=await r.json();
  if(!r.ok||d.user?.email!==ADMIN){setMsg(d.error_description||d.msg||"Login failed.");return;}
  sessionStorage.setItem("admin_token",d.access_token);setToken(d.access_token);setMsg("Signed in.");load(d.access_token);}
 async function save(e:any){e.preventDefault();const body={...form,gallery:form.gallery.filter(Boolean)};
  const r=form.id?await fetch(`${URL_}/rest/v1/portfolio_projects?id=eq.${form.id}`,{method:"PATCH",headers:H(),body:JSON.stringify(body)})
   :await fetch(`${URL_}/rest/v1/portfolio_projects`,{method:"POST",headers:H(),body:JSON.stringify(body)});
  setMsg(r.ok?"Saved.":"Save failed: "+(await r.text()).slice(0,200));if(r.ok){setForm(empty);load();}}
 async function del(p:P){if(!confirm("Delete "+p.title+"?"))return;
  const r=await fetch(`${URL_}/rest/v1/portfolio_projects?id=eq.${p.id}`,{method:"DELETE",headers:H()});
  setMsg(r.ok?"Deleted.":"Delete failed.");load();}
 if(!URL_||!KEY)return(<main className="wrap"><h2>Admin</h2><p className="sub">Supabase env not set yet (NEXT_PUBLIC_SUPABASE_URL / ANON_KEY). Add them in Vercel, then sign in as {ADMIN}.</p></main>);
 if(!token)return(<main className="wrap"><p className="mono">Protected</p><h2>Admin login</h2>
  <form className="adminform" onSubmit={login}><label>Email<input value={email} onChange={e=>setEmail(e.target.value)} required/></label>
  <label>Password<input type="password" value={pw} onChange={e=>setPw(e.target.value)} required/></label>
  <button className="btn" type="submit">Sign in</button>{msg&&<p>{msg}</p>}</form></main>);
 const set=(k:string,v:any)=>setForm({...form,[k]:v});
 return(<main className="wrap"><p className="mono">Admin · {ADMIN}</p><h2>Projects</h2>{msg&&<p>{msg}</p>}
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
