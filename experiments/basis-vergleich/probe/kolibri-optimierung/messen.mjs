// Aufruf aus experiments/basis-vergleich: node probe/kolibri-optimierung/messen.mjs . <dist> <seite> <port>. Misst eine gebaute Seite: geladene Bytes (gzip je Antwort), Anfragen, Konsolenfehler, gerenderte Tags, genutzte Icon-Klassen.
import { gzipSync } from 'node:zlib';
import { resolve } from 'node:path';
const [E, dist, pfad, port] = process.argv.slice(2);
const { startPreview, bereit } = await import(resolve(E, 'scripts/server.mjs'));
const { chromium } = await import(resolve(E, 'node_modules/@playwright/test/index.mjs'));
const srv = startPreview(Number(port), dist);
await bereit([Number(port)]);
const b = await chromium.launch();
const p = await b.newPage();
const fehler = [];
p.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
p.on('pageerror', (e) => fehler.push(e.message));
let gz = 0,
	n = 0,
	gzOhneSchrift = 0;
p.on('response', async (r) => {
	const t = r.request().resourceType();
	if (['script', 'stylesheet', 'font'].includes(t)) {
		try {
			const g = gzipSync(await r.body()).length;
			gz += g;
			n++;
			if (t !== 'font') gzOhneSchrift += g;
		} catch {}
	}
});
await p.goto(`http://localhost:${port}/${pfad}.html`, { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
const info = await p.evaluate(() => {
	const tags = new Set(),
		icons = new Set();
	let hydr = 0,
		kol = 0;
	const walk = (r) => {
		for (const el of r.querySelectorAll('*')) {
			if (el.tagName.startsWith('KOL-')) {
				tags.add(el.tagName);
				kol++;
				if (el.shadowRoot) hydr++;
			}
			for (const c of el.classList) if (/^(codicon|fa|kolicon)-/.test(c) || /^(codicon|fa-solid|fa-regular|fa)$/.test(c)) icons.add(c);
			if (el.shadowRoot) walk(el.shadowRoot);
		}
	};
	walk(document);
	return { tags: [...tags], icons: [...icons], kol, hydr };
});
await b.close();
srv.kill();
console.log(JSON.stringify({ gesamtKB: Math.round(gz / 1024), ohneSchriftenKB: Math.round(gzOhneSchrift / 1024), anfragen: n, fehler, ...info }));
