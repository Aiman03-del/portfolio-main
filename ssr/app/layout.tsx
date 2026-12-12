import "./globals.css";
export const metadata={title:"Aiman Uddin Siam — Web Developer",description:"React and Next.js developer from Chattogram, Bangladesh."};
export default function Root({children}:{children:React.ReactNode}){return(<html lang="en"><body>
<header className="nav"><a className="logo" href="/">AIMAN<span>.</span></a><nav><a href="/projects">Projects</a><a href="/admin">Admin</a><a href="https://github.com/Aiman03-del">GitHub</a><a className="cta" href="mailto:ausiaam83@gmail.com">Hire me</a></nav></header>
{children}<footer>© Aiman Uddin Siam — Chattogram, Bangladesh</footer></body></html>)}
