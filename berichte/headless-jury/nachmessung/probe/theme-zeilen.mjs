import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(`${process.cwd()}/package.json`);
const prettier = require('prettier');
const t = JSON.parse(fs.readFileSync(process.argv[2] ?? 'theme.json','utf8'));
let total=0; const rows=[];
for (const [k,css] of Object.entries(t)) {
  const f = await prettier.format(css, { parser: 'css', useTabs: true, printWidth: 160 });
  const n = f.split('\n').filter(l => l.trim() && !l.trim().startsWith('/*') && !l.trim().startsWith('*')).length;
  rows.push([k,n]); total+=n;
}
rows.sort((a,b)=>b[1]-a[1]); console.log(rows.map(r=>r.join(' ')).join('\n')); console.log('TOTAL', total, 'components', rows.length);
