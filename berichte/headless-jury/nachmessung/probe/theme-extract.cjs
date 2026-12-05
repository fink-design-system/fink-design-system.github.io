const fs=require('fs');
const f=process.argv[2]; const s=fs.readFileSync(f,'utf8');
// find theme object: entries 'KOL-XXX': css_248z...$2
const entryRe=/'(KOL-[A-Z-]+)':\s*(css_248z[\w$]*\$2)\b/g; let m; const map={};
while((m=entryRe.exec(s))) map[m[1]]=m[2];
const out={};
for(const [k,v] of Object.entries(map)){
  const esc=v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const d=new RegExp('(?:const|var|let)\\s+'+esc+'\\s*=\\s*("(?:[^"\\\\]|\\\\.)*"|`[^`]*`|\'(?:[^\'\\\\]|\\\\.)*\')');
  const mm=d.exec(s); if(!mm){out[k]=null;continue}
  const lit=mm[1]; const q=lit[0];
  // Literal ohne eval auswerten: "…" per JSON, '…' nach Umschreiben der Anführungszeichen, `…` roh.
  let css;
  try{css=q==='`'?lit.slice(1,-1):JSON.parse(q==='"'?lit:'"'+lit.slice(1,-1).replace(/\\'/g,"'").replace(/"/g,'\\"')+'"')}catch(e){css=lit}
  out[k]=css;
}
fs.writeFileSync(process.argv[3],JSON.stringify(out));
console.log(Object.keys(map).length, Object.values(out).filter(x=>x===null).length);
