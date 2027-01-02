/**
 * Kontrast-Aufrufzählung (Phase 2): Ruft der Seed je Instanz die Kontrastauflösung?
 * Der contrast-Chunk (createContrastColorPair, rekursive WCAG-Auflösung) wird per route-Interception
 * instrumentiert (Zähler in `o` und der Rekursion `i`), und je Slot zählt der gemischt-Block
 * (900 Elemente, inkl. 150 badge mit _color-Default) die Aufrufe.
 * Slots: 4.5.0 (Referenz — dort heißt die Funktion anders und läuft ggf. woanders), 5.1.0-rc.2,
 * opt-clean (= rc.2 + seed-cache: der Seed-Walk ist je Config gecacht).
 * Schreibt results/kontrast-zaehlung.json. PW_CHROMIUM nötig. Nicht parallel zu anderen Messungen.
 */
import { startPreview, bereit } from './server.mjs';
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';

// Der 4.5-Slot bleibt draußen: sein contrast-Chunk hat andere minifizierte Namen, der Zähler-Patch
// trifft dort nicht. Die 4.5-Referenz der Kontrastkosten steht im Prod-Profil (results/profil-prod.json).
const SLOTS = [
	{ id: '5.1-rc2', dist: 'dist-einzeln/kolibri-perf-5.1-rc2', port: 4491 },
	{ id: 'opt-clean', dist: 'dist-einzeln/kolibri-perf-opt-clean', port: 4492 },
];
const RUNDEN = 5;
const PER_TYPE = 150;
const TYPES = [
	['kol-badge', ['_label']],
	['kol-input-text', ['_label']],
	['kol-heading', ['_label']],
];

const servers = SLOTS.map((s) => startPreview(s.port, s.dist));
await bereit(SLOTS.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const raw = {};
try {
	for (const s of SLOTS) {
		const page = await browser.newPage();
		await page.addInitScript(() => {
			globalThis.__cc = { o: 0, i: 0 };
		});
		if (s.id !== '4.5') {
			// Der contrast-Chunk instrumentiert: Zähler in o (Entry) und i (Rekursion).
			const chunk = (await import('node:fs')).readdirSync(`${s.dist}/assets`).find((f) => f.startsWith('contrast-'));
			const text = (await import('node:fs')).readFileSync(`${s.dist}/assets/${chunk}`, 'utf8');
			let gepatcht = text.replace(/(i=\(n,r,a,o=1\)=>\{)/, '$1globalThis.__cc.i++;');
			gepatcht = gepatcht.replace(/(o=\(e,r=7\)=>\{)/, '$1globalThis.__cc.o++;');
			if (gepatcht === text) throw new Error(`Patch fehlgeschlagen für ${chunk}`);
			await page.route(`**/assets/${chunk}`, async (route) => {
				const r = await route.fetch();
				await route.fulfill({ response: r, body: gepatcht, contentType: 'text/javascript' });
			});
		}
		await page.goto(`http://localhost:${s.port}/kolibri-perf.html`, { waitUntil: 'networkidle' });
		await page.evaluate(() => window.kolibriReady);
		await page.evaluate(() => {
			globalThis.__cc = { o: 0, i: 0 };
		});
		const werte = [];
		for (let r = 0; r < RUNDEN; r++) {
			await page.evaluate(() => {
				const stage = document.getElementById('stage');
				if (stage) stage.innerHTML = '';
			});
			const vor = await page.evaluate(() => ({ ...globalThis.__cc }));
			await page.evaluate(
				({ types, perType }) => {
					const stage = document.getElementById('stage');
					const frag = document.createDocumentFragment();
					const els = [];
					for (const [tag, attrs] of types) {
						for (let j = 0; j < perType; j++) {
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
			await page.evaluate(() => new Promise((r) => setTimeout(r, 300)));
			const nach = await page.evaluate(() => ({ ...globalThis.__cc }));
			werte.push({ o: nach.o - vor.o, i: nach.i - vor.i });
		}
		const gesamt = werte.reduce((a, b) => ({ o: a.o + b.o, i: a.i + b.i }), { o: 0, i: 0 });
		const elemente = PER_TYPE * TYPES.length;
		raw[s.id] = {
			runden: werte,
			aufrufeJeElement: {
				o: +(gesamt.o / (RUNDEN * elemente)).toFixed(2),
				i: +(gesamt.i / (RUNDEN * elemente)).toFixed(2),
			},
			gesamtJeBlock: gesamt,
			elemente,
		};
		console.log(s.id, JSON.stringify(raw[s.id]));
		await page.close();
	}
} finally {
	await browser.close();
	servers.forEach((s) => s.kill());
}
writeFileSync('results/kontrast-zaehlung.json', `${JSON.stringify({ stand: new Date().toISOString(), runden: RUNDEN, perType: PER_TYPE, raw }, null, '\t')}\n`);
console.log('Ergebnis in results/kontrast-zaehlung.json');
