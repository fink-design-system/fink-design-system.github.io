const fs=require('fs');
const f=process.argv[2]; const s=fs.readFileSync(f,'utf8');
// find theme object: entries 'KOL-XXX': css_248z...$2
const entryRe=/'(KOL-[A-Z-]+)':\s*(css_248z[\w$]*\$2)\b/g; let m; const map={};
while((m=entryRe.exec(s))) map[m[1]]=m[2];
const out={};
for(const [k,v] of Object.entries(map)){
  const esc=v.replace(/\$/g,'\\$');
  const d=new RegExp('(?:const|var|let)\\s+'+esc+'\\s*=\\s*("(?:[^"\\\\]|\\\\.)*"|`[^`]*`|\'(?:[^\'\\\\]|\\\\.)*\')');
  const mm=d.exec(s); if(!mm){out[k]=null;continue}
  let css; try{css=eval(mm[1])}catch(e){css=mm[1]}
  out[k]=css;
}
fs.writeFileSync(process.argv[3],JSON.stringify(out));
console.log(Object.keys(map).length, Object.values(out).filter(x=>x===null).length);
