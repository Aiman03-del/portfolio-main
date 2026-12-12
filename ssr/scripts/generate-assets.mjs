import fs from "fs";import path from "path";
const src="assets-b64",dst="public";
function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);
if(e.isDirectory())walk(p);else if(e.name.endsWith(".b64")){const out=path.join(dst,path.relative(src,p).replace(/\.b64$/,""));
fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,Buffer.from(fs.readFileSync(p,"utf8").trim(),"base64"));}}}
if(fs.existsSync(src))walk(src);
