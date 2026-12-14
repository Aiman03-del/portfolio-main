"use client";
import {useEffect,useState} from "react";
const ADMIN="ausiaam83@gmail.com";
type R={id?:string;reviewer_name:string;reviewer_photo_url:string;company_name:string;review_text:string;rating:number|string;project_slug:string;project_title:string;company_link:string;facebook_link:string;other_link:string;sort_order:number;is_visible:boolean};
const emptyR:R={reviewer_name:"",reviewer_photo_url:"",company_name:"",review_text:"",rating:"",project_slug:"",project_title:"",company_link:"",facebook_link:"",other_link:"",sort_order:0,is_visible:true};
type P={id?:string;slug:string;title:string;description:string;demo_url:string;image:string;gallery:string[];featured:boolean;sort_order:number;tags?:string[]};
const empty:P={slug:"",title:"",description:"",demo_url:"",image:"",gallery:[],featured:false,sort_order:99,tags:[]};
const GoogleG=()=>(<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.4 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z"/></svg>);
export default function Admin(){
 const [token,setToken]=useState(""),[email,setEmail]=useState(ADMIN),[pw,setPw]=useState(""),
 [list,setList]=useState<P[]>([]),[form,setForm]=useState<P>(empty),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false),
 [reviews,setReviews]=useState<R[]>([]),[rform,setRform]=useState<R>(emptyR);
 async function loadReviews(){const r=await fetch("/api/reviews");if(r.ok){const d=await r.json();setReviews(Array.isArray(d)?d:(d.reviews||[]));}}
 async function saveReview(e:any){e.preventDefault();const r=await fetch("/api/reviews",{method:rform.id?"PATCH":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(rform)});
  setMsg(r.ok?"Review saved.":"Review save failed: "+(await r.text()).slice(0,200));if(r.ok){setRform(emptyR);loadReviews();}}
 async function delReview(rv:R){if(!confirm("Delete review by "+rv.reviewer_name+"?"))return;
  const r=await fetch("/api/reviews?id="+rv.id,{method:"DELETE"});setMsg(r.ok?"Review deleted.":"Delete failed.");loadReviews();}
 async function load(){loadReviews();const r=await fetch("/api/projects");
  if(r.ok){const d=await r.json();setList(Array.isArray(d)?d:(d.projects||[]));setToken("yes");if(d.error)setMsg("Signed in. Database unavailable: "+(d.detail||d.error)+" — fix DATABASE_URL in Vercel.");}else setToken("");}
 useEffect(()=>{const e=new URLSearchParams(location.search).get("error");
  if(e)setMsg(e==="only_admin"?"Only "+ADMIN+" can sign in.":e==="google_env_not_set"?"Google env not set yet.":"Google sign-in failed.");
  load();},[]);
 function googleLogin(){location.href="/api/auth/google";}
 async function signOut(){await fetch("/api/auth/logout",{method:"POST"});setToken("");setList([]);setMsg("Signed out.");}
 async function save(e:any){e.preventDefault();const body={...form,gallery:form.gallery.filter(Boolean),tags:(form.tags||[]).map(t=>t.trim()).filter(Boolean)};
  const r=await fetch("/api/projects",{method:form.id?"PATCH":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  setMsg(r.ok?"Saved to Neon.":"Save failed: "+(await r.text()).slice(0,200));if(r.ok){setForm(empty);load();}}
 async function del(p:P){if(!confirm("Delete "+p.title+"?"))return;
  const r=await fetch("/api/projects?id="+p.id,{method:"DELETE"});
  setMsg(r.ok?"Deleted.":"Delete failed.");load();}
 if(!token)return(<main className="wrap"><p className="mono">Protected</p><h2>Admin login</h2>
  <div className="adminform">
   <button className="googlebtn" type="button" onClick={googleLogin}><GoogleG/> Continue with Google</button>
   <p className="sub">Admin only: {ADMIN}</p>{msg&&<p>{msg}</p>}
  </div></main>);
 const set=(k:string,v:any)=>setForm({...form,[k]:v});
 return(<main className="wrap"><p className="mono">Admin · {ADMIN}</p><h2>Projects</h2>{msg&&<p>{msg}</p>}
  <p><button className="btn" type="button" onClick={signOut}>Sign out</button></p>
  <div className="grid">{list.map(p=><div className="card" key={p.slug}>{p.image&&<img src={p.image} alt=""/>}
   <h3>{p.title}{p.featured?" ★":""}</h3><p>{p.slug}</p>
   <button className="btn" onClick={()=>setForm({...empty,...p,tags:p.tags||[]})}>Edit</button>{" "}
   <button className="btn" onClick={()=>del(p)}>Delete</button></div>)}</div>
  <h2 style={{marginTop:60}}>{form.id?"Edit":"Add"} project</h2>
  <form className="adminform" onSubmit={save}>
   <label>Title<input value={form.title} onChange={e=>set("title",e.target.value)} required/></label>
   <label>Slug<input value={form.slug} onChange={e=>set("slug",e.target.value)} required/></label>
   <label>Description<textarea value={form.description||""} onChange={e=>set("description",e.target.value)}/></label>
   <label>Live URL<input value={form.demo_url||""} onChange={e=>set("demo_url",e.target.value)}/></label>
   <label>Cover image URL<input value={form.image||""} onChange={e=>set("image",e.target.value)}/></label>
   <label>Gallery URLs (one per line)<textarea value={(form.gallery||[]).join("\n")} onChange={e=>set("gallery",e.target.value.split("\n"))}/></label>
   <label>Tags (comma separated)<input value={(form.tags||[]).join(", ")} onChange={e=>set("tags",e.target.value.split(","))} placeholder="Next.js, TypeScript, Supabase"/></label>
   <label>Sort order<input type="number" value={form.sort_order} onChange={e=>set("sort_order",+e.target.value)}/></label>
   <label><input type="checkbox" checked={form.featured} onChange={e=>set("featured",e.target.checked)}/> Featured</label>
   <div><button className="btn" type="submit">Save project</button>{" "}
   <button className="btn" type="button" onClick={()=>setForm(empty)}>New / clear</button></div>
  </form>
  <h2 style={{marginTop:60}}>Reviews</h2>
  <div className="grid">{reviews.map(rv=><div className="card" key={rv.id}>{rv.reviewer_photo_url&&<img src={rv.reviewer_photo_url} alt=""/>}
   <h3>{rv.reviewer_name}{rv.rating?" · "+"★".repeat(+rv.rating):""}</h3>
   <p>{rv.company_name}{rv.project_title?" · "+rv.project_title:""}{rv.is_visible?"":" · hidden"}</p>
   <p>{rv.review_text}</p>
   <button className="btn" onClick={()=>setRform({...emptyR,...rv})}>Edit</button>{" "}
   <button className="btn" onClick={()=>delReview(rv)}>Delete</button></div>)}</div>
  {reviews.length===0&&<p className="sub">No reviews yet. Add the first one below — it will appear on the main portfolio.</p>}
  <h2 style={{marginTop:40}}>{rform.id?"Edit":"Add"} review</h2>
  <form className="adminform" onSubmit={saveReview}>
   <label>Reviewer name<input value={rform.reviewer_name} onChange={e=>setRform({...rform,reviewer_name:e.target.value})} required/></label>
   <label>Reviewer photo URL<input value={rform.reviewer_photo_url||""} onChange={e=>setRform({...rform,reviewer_photo_url:e.target.value})} placeholder="https://…"/></label>
   <label>Company name<input value={rform.company_name||""} onChange={e=>setRform({...rform,company_name:e.target.value})}/></label>
   <label>Review text<textarea value={rform.review_text} onChange={e=>setRform({...rform,review_text:e.target.value})} required/></label>
   <label>Rating (1-5, optional)<input type="number" min="1" max="5" value={rform.rating} onChange={e=>setRform({...rform,rating:e.target.value})}/></label>
   <label>Project slug (optional, e.g. jr-sportswear)<input value={rform.project_slug||""} onChange={e=>setRform({...rform,project_slug:e.target.value})}/></label>
   <label>Project title (optional)<input value={rform.project_title||""} onChange={e=>setRform({...rform,project_title:e.target.value})}/></label>
   <label>Company link (optional)<input value={rform.company_link||""} onChange={e=>setRform({...rform,company_link:e.target.value})}/></label>
   <label>Facebook link (optional)<input value={rform.facebook_link||""} onChange={e=>setRform({...rform,facebook_link:e.target.value})}/></label>
   <label>Other link (optional)<input value={rform.other_link||""} onChange={e=>setRform({...rform,other_link:e.target.value})}/></label>
   <label>Sort order<input type="number" value={rform.sort_order} onChange={e=>setRform({...rform,sort_order:+e.target.value})}/></label>
   <label><input type="checkbox" checked={rform.is_visible} onChange={e=>setRform({...rform,is_visible:e.target.checked})}/> Visible on portfolio</label>
   <div><button className="btn" type="submit">Save review</button>{" "}
   <button className="btn" type="button" onClick={()=>setRform(emptyR)}>New / clear</button></div>
  </form>
</main>);
}
