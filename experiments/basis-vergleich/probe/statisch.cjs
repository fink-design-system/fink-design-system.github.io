// Statisch erreichbare Chunks ab dem Einstieg (ohne dynamische Imports): das, was beim Import sofort lädt.
const fs=require('fs'),z=require('zlib'),p=require('path');
const d=process.argv[2]; const files=fs.readdirSync(d); const entry=files.find(f=>f.startsWith(process.argv[3]))||files.find(f=>!f.includes('-')||true);
const seen=new Set(); const stack=[process.argv[3]? files.find(f=>f.startsWith(process.argv[3])) : files[0]];
while(stack.length){const f=stack.pop(); if(!f||seen.has(f))continue; seen.add(f); const s=fs.readFileSync(p.join(d,f),'utf8');
 for(const m of s.matchAll(/(?:^|[;\n}])\s*import\s*(?:[^'"()]*?from\s*)?["']\.\/([^"']+)["']/g)) stack.push(m[1]);}
let g=0,c=0; for(const f of seen){const b=fs.readFileSync(p.join(d,f)); g+=z.gzipSync(b).length; c+=(b.toString().match(/class extends [A-Za-z$_]+\{constructor\(/g)||[]).length}
console.log(String(seen.size).padStart(3),'Chunks statisch,',Math.round(g/1024),'KB gzip, Komponentenklassen:',c);
