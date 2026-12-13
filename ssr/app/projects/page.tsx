import {getProjects} from "../../lib/projects";
export const dynamic="force-dynamic";
export const metadata={title:"Projects — Aiman Uddin Siam"};
export default async function Projects(){const all=await getProjects();
return(<main className="wrap"><p className="mono">All work</p><h2>Projects ({all.length})</h2>
{all.length===0&&<p className="sub">No projects yet.</p>}<div className="grid">{all.map(p=>(<a key={p.slug} className="card" href={`/projects/${p.slug}`}>
<img src={p.image} alt={p.title}/><h3>{p.title}{p.featured?" ★":""}</h3><p>{p.description}</p><div className="tags">{p.tags?.map(t=><span key={t} className="tag">{t}</span>)}</div><span className="live"><i/>Live</span></a>))}</div></main>)}
