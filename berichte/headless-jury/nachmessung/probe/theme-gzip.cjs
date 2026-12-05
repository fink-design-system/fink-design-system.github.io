const fs=require('fs'),zlib=require('zlib');
const f=process.argv[2]; const s=fs.readFileSync(f,'utf8');
const gz=x=>zlib.gzipSync(Buffer.from(x),{level:9}).length/1024;
console.log('chunk min KB',(s.length/1024).toFixed(0),'gzip KB',gz(s).toFixed(0));
// css strings
const re=/var (css_248z[\w$]*) = ("(?:[^"\\]|\\.)*");/g; let m; let all='',n=0; const byS={};
while((m=re.exec(s))){ all+=m[2]; n++; const suf=(m[1].match(/\$\d$/)||['$0'])[0]; byS[suf]=(byS[suf]||'')+m[2]; }
console.log('css strings',n,'raw KB',(all.length/1024).toFixed(0),'gzip KB',gz(all).toFixed(0));
for(const [k,v] of Object.entries(byS)) console.log(k,(v.length/1024).toFixed(0),'gz',gz(v).toFixed(0));
const rest=s.replace(re,''); console.log('rest gzip',gz(rest).toFixed(0));
