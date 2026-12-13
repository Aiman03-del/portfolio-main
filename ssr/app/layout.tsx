import "./globals.css";
export const metadata={title:"Aiman Uddin Siam — Web Developer",description:"React and Next.js developer from Chattogram, Bangladesh.",manifest:"/site.webmanifest",icons:{icon:[{url:"/favicon-32.png",sizes:"32x32",type:"image/png"},{url:"/favicon-16.png",sizes:"16x16",type:"image/png"},{url:"/favicon.svg",type:"image/svg+xml"}],shortcut:"/favicon.ico",apple:"/apple-touch-icon.png"},openGraph:{images:["/og-image.jpg"]}};
export default function Root({children}:{children:React.ReactNode}){return(<html lang="en"><body>
<header className="nav"><a className="logo" href="/">AIMAN<span>.</span></a><nav><a href="/projects">Projects</a><a href="/admin">Admin</a><a href="https://github.com/Aiman03-del">GitHub</a><a className="cta" href="mailto:ausiaam83@gmail.com">Hire me</a></nav></header>
{children}<footer>© Aiman Uddin Siam — Chattogram, Bangladesh</footer></body></html>)}
