import {getProjects} from "../../../lib/projects";import {notFound} from "next/navigation";
export const dynamic="force-dynamic";
export default async function Detail({params}:{params:Promise<{slug:string}>}){const{slug}=await params;
const p=(await getProjects()).find(x=>x.slug===slug);if(!p)notFound();
return(<main className="wrap"><p className="mono">{p.featured?"Featured project":"Project"}</p><h2>{p.title}</h2>
<p className="sub">{p.description}</p><div className="tags">{p.tags?.map(t=><span key={t} className="tag">{t}</span>)}</div><p className="live"><i/>Live project</p>{p.demo_url&&<a className="btn" href={p.demo_url}>Visit live site →</a>}
<div className="gallery">{(p.gallery||[p.image]).map(g=><img key={g} src={g} alt={p.title}/>)}</div></main>)}
