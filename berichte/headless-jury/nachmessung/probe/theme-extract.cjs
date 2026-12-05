const fs=require('fs');
/** Löst die Escape-Sequenzen eines JS-String-Literals auf (\\n, \\t, \\xHH, \\uHHHH, \\u{…}, sonst das Zeichen selbst). */
function unescapeLiteral(body){
  return body.replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|\r\n|[\s\S])/g,(_,e)=>{
    if(e[0]==='u') return String.fromCodePoint(parseInt(e[1]==='{'?e.slice(2,-1):e.slice(1),16));
    if(e[0]==='x') return String.fromCharCode(parseInt(e.slice(1),16));
    const map={n:'\n',t:'\t',r:'\r',b:'\b',f:'\f',v:'\v','0':'\0'};
    if(e==='\r\n'||e==='\n'||e==='\r') return '';
    return map[e]??e;
  });
}
const f=process.argv[2]; const s=fs.readFileSync(f,'utf8');
// find theme object: entries 'KOL-XXX': css_248z...$2
const entryRe=/'(KOL-[A-Z-]+)':\s*(css_248z[\w$]*\$2)\b/g; let m; const map={};
while((m=entryRe.exec(s))) map[m[1]]=m[2];
const out={};
for(const [k,v] of Object.entries(map)){
  const esc=v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const d=new RegExp('(?:const|var|let)\\s+'+esc+'\\s*=\\s*("(?:[^"\\\\]|\\\\.)*"|`[^`]*`|\'(?:[^\'\\\\]|\\\\.)*\')');
  const mm=d.exec(s); if(!mm){out[k]=null;continue}
  const lit=mm[1];
  // Literal ohne eval auswerten: Anführungszeichen abnehmen, Escape-Sequenzen auflösen (`…` bleibt roh).
  const css=lit[0]==='`'?lit.slice(1,-1):unescapeLiteral(lit.slice(1,-1));
  out[k]=css;
}
fs.writeFileSync(process.argv[3],JSON.stringify(out));
console.log(Object.keys(map).length, Object.values(out).filter(x=>x===null).length);
