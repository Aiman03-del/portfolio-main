import {getProjects} from "../lib/projects";
export const dynamic="force-dynamic";
export default async function Home(){const all=await getProjects();const f=all.filter(p=>p.featured);
return(<main><section className="hero"><p className="mono">React · Next.js · TypeScript</p>
<h1>AIMAN<br/>UDDIN <em>SIAM</em></h1><p className="sub">Web developer from Chattogram, Bangladesh. I build fast, clean websites and web apps for businesses.</p>
<a className="btn" href="/projects">See all {all.length} projects</a></section>
<section className="wrap"><p className="mono">Featured work</p><h2>Selected projects</h2>
{f.length===0&&<p className="sub">No projects yet.</p>}{f.map((p,i)=>(<a key={p.slug} className={`row ${i%2?"rev":""}`} href={`/projects/${p.slug}`}>
<img src={p.image} alt={p.title}/><div><p className="mono">0{i+1} — Featured</p><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.tags?.map(t=><span key={t} className="tag">{t}</span>)}</div><span className="live"><i/>Live</span> <span className="link">View project →</span></div></a>))}
</section></main>)}
