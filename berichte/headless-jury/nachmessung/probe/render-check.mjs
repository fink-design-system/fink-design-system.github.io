import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
const b = await chromium.launch();
for (const v of ['orig', 'se']) {
	const srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--outDir', `dist-render-${v}`, '--port', '4400', '--strictPort'], { stdio: 'ignore' });
	await new Promise((r) => setTimeout(r, 2500));
	const p = await b.newPage(); let gz = 0; const errs = [];
	p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
	p.on('response', async (r) => { if (['script', 'stylesheet'].includes(r.request().resourceType())) { try { gz += gzipSync(await r.body()).length; } catch {} } });
	await p.goto('http://localhost:4400/g-render.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
	const r = await p.evaluate(() => ['kol-input-text', 'kol-badge'].map((t) => { const e = document.querySelector(t); return `${t}:${!!e?.shadowRoot}:${(e?.shadowRoot?.textContent ?? '').trim().slice(0, 20)}`; }));
	console.log(v.padEnd(5), Math.round(gz / 1024), 'KB gzip geladen', r.join(' | '), 'Konsolenfehler:', errs.length);
	await p.close(); srv.kill();
}
await b.close();
