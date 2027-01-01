/**
 * Validierungs-Bisect (Phase 2, Ursachen-Zone): Kostet die validators/validity-Schicht die
 * heading-Renderzeit? Das validators-Asset-Chunk wird per route-Interception durch einen Stub mit
 * identischen Exporten ersetzt (leere Funktionen) — wenn der heading-Render dann schneller läuft und
 * die Seite korrekt hydratisiert, ist die Validierungs-Schicht ein bewiesener Kosten-Posten. Läuft auf
 * der npm-5.1-rc.2-Dist. Schreibt results/validierung-bisect.json.
 * Ausführen: `node scripts/validierung-bisect.mjs`. Nicht parallel zu anderen Messungen. PW_CHROMIUM nötig.
 */
import { startPreview, bereit } from './server.mjs';
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';

const dist = 'dist-einzeln/kolibri-perf-5.1-rc2';
const PORT_NORMAL = 4481;
const PORT_STUB = 4482;
const servers = [startPreview(PORT_NORMAL, dist), startPreview(PORT_STUB, dist)];
await bereit([PORT_NORMAL, PORT_STUB]);
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});

const html = readFileSync(dist + '/kolibri-perf.html', 'utf8');
const bundle = html.match(/assets\/(kolibri-perf-[^"]+\.js)/)?.[1];
const assets = readFileSync(dist + '/assets/' + bundle, 'utf8');
const chunkName = (await import('node:fs')).readdirSync(dist + '/assets').find((f) => f.startsWith('validators-'));
const chunkText = chunkName ? readFileSync(dist + '/assets/' + chunkName, 'utf8') : '';
const exporte = (chunkText.match(/export\s*\{([^}]+)\}/)?.[1] ?? '')
	.split(',')
	.map((p) => p.trim().split(/\s+as\s+/))
	.filter((p) => p.length === 2);
const stubBody = exporte.map(([lokal]) => `const ${lokal} = () => true;`).join('\n') + '\nexport { ' + exporte.map(([lokal, extern]) => `${lokal} as ${extern}`).join(', ') + ' };\n';
console.log('validators-chunk:', chunkName, '| exporte:', exporte.map((e) => e[1]).join(', ') || 'keine');

const RUNDEN = 5;
const PER_TYPE = 150;
const TYPES = [['kol-heading', ['_label', '_level']]];

const mess = async (page) => {
	const werte = [];
	for (let r = 0; r < RUNDEN; r++) {
		await page.evaluate(() => {
			const stage = document.getElementById('stage');
			if (stage) stage.innerHTML = '';
		});
		const t0 = await page.evaluate(() => performance.now());
		await page.evaluate(
			({ types, perType }) => {
				const stage = document.getElementById('stage');
				const frag = document.createDocumentFragment();
				const els = [];
				for (const [tag, attrs] of types) {
					for (let i = 0; i < perType; i++) {
						const el = document.createElement(customElements.get('fink-button') ? tag.replace(/^kol-/, 'fink-') : tag);
						for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
						frag.appendChild(el);
						els.push(el);
					}
				}
				window.__probe = els;
				stage.appendChild(frag);
			},
			{ types: TYPES, perType: PER_TYPE },
		);
		await page.waitForFunction(() => (window.__probe ?? []).every((e) => e.classList.contains('hydrated')), null, { timeout: 20000 }).catch(() => console.log('HYDRATE_TIMEOUT'));
		await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
		werte.push((await page.evaluate(() => performance.now())) - t0);
	}
	const s = [...werte].sort((a, b) => a - b);
	return { median: +(s[Math.floor(s.length / 2)] ?? 0).toFixed(1), min: +s[0].toFixed(1), max: +s[s.length - 1].toFixed(1), roh: werte.map((w) => +w.toFixed(1)) };
};

const raw = {};
try {
	// (a) Normal
	{
		const page = await browser.newPage();
		await page.goto(`http://localhost:${PORT_NORMAL}/kolibri-perf.html`, { waitUntil: 'networkidle' });
		await page.evaluate(() => window.kolibriReady);
		raw.normal = await mess(page);
		console.log('normal:', JSON.stringify(raw.normal));
		await page.close();
	}
	// (b) validators-Chunk gestubbt
	{
		const page = await browser.newPage();
		if (chunkName && exporte.length) {
			await page.route(`**/assets/${chunkName}`, async (route) => {
				const r = await route.fetch();
				await route.fulfill({ response: r, body: stubBody, contentType: 'text/javascript' });
			});
		}
		await page.goto(`http://localhost:${PORT_STUB}/kolibri-perf.html`, { waitUntil: 'networkidle' });
		await page.evaluate(() => window.kolibriReady);
		raw.stub = await mess(page);
		console.log('stub:', JSON.stringify(raw.stub));
		await page.close();
	}
} finally {
	await browser.close();
	servers.forEach((s) => s.kill());
}
const diff = raw.stub && raw.normal ? +(raw.stub.median - raw.normal.median).toFixed(1) : null;
writeFileSync('results/validierung-bisect.json', `${JSON.stringify({ stand: new Date().toISOString(), chunk: chunkName, exporte: exporte.map((e) => e[1]), raw, diffMs: diff }, null, '\t')}\n`);
console.log('Differenz stub − normal:', diff, 'ms (positiv = Validierungsschicht kostet)');
