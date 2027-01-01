/**
 * Aufrufzählung der Stencil-DOM-Funktionen (Phase 2, Schritt 1): Wie oft ruft jede Version die
 * DOM-Handling-Funktionen je Element auf? Die drei Funktionen werden im Bundle per body-Keyword
 * identifiziert (setAccessor: 7 Parameter + toLowerCase; createElement: 3 Parameter + createElementNS;
 * updateElement: 4 Parameter + $elm$) und vor der Ausführung mit einem globalThis-Zähler versehen
 * (route-Interception, Minifizierungs-Namen spielen keine Rolle). Gemessen wird das Einfügen von
 * 450 Elementen (Initial-Pass) und danach ein Attribut-Update je Element (Update-Pass) — Aufrufe
 * pro Element. Bei gleicher Knotenzahl (dom-zaehlung.mjs) beweist eine höhere Aufrufzahl mehr
 * Render-Pässe; gleiche Aufrufzahlen bei längerer Zeit wären teurere Aufrufe.
 *
 * Schreibt results/aufruf-zaehlung.json. Ausführen: `node scripts/aufruf-zaehlung.mjs 4.5 5.1-rc2`.
 * Nicht parallel zu anderen Messungen laufen lassen. PW_CHROMIUM für einen System-Browser.
 */
import { startPreview, bereit } from './server.mjs';
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const SLOTS = (process.argv.slice(2).length ? process.argv.slice(2) : ['4.5', '5.1-rc2']).map((id, i) => ({
	id,
	dist: `dist-einzeln/kolibri-perf-${id}`,
	port: 4381 + i,
}));
const PER_TYPE = 150;
const TYPES = [
	['kol-heading', ['_label', '_level']],
	['kol-progress', ['_label', '_value', '_max']],
	['kol-quote', ['_label', '_quote', '_href']],
];

/** Die drei DOM-Handling-Funktionen im Bundle-Text per body-Keyword finden. */
function findeFunktionen(text) {
	const funde = {};
	const setAcc = text.match(/([A-Za-z$_][\w$]*)=\((\w+),(\w+),(\w+),(\w+),(\w+),(\w+),(\w+)\)=>\{[^}]{0,200}?toLowerCase\(\)/);
	if (setAcc) funde[setAcc[1]] = { zweck: 'setAccessor', param2: setAcc[3] };
	const createEl = text.match(/([A-Za-z$_][\w$]*)=\((\w+),(\w+),(\w+)\)=>\{[\s\S]{0,600}?createElementNS/);
	if (createEl) funde[createEl[1]] = { zweck: 'createElement', param2: createEl[3] };
	const updateEl = text.match(/([A-Za-z$_][\w$]*)=\((\w+),(\w+),(\w+),(\w+)\)=>\{[\s\S]{0,240}?\$elm\$/);
	if (updateEl) funde[updateEl[1]] = { zweck: 'updateElement', param2: updateEl[3] };
	return funde;
}

const servers = SLOTS.map((s) => startPreview(s.port, s.dist));
await bereit(SLOTS.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const raw = {};
try {
	for (const s of SLOTS) {
		const page = await browser.newPage();
		await page.addInitScript(() => {
			globalThis.__z = {};
			globalThis.__zn = {};
		});
		// Das Bundle-Asset lesen, die drei Funktionsnamen je Build finden und den Zähler einsetzen.
		const assets = resolve(s.dist, 'assets');
		const bundleName = readFileSync(resolve(assets, '..', 'kolibri-perf.html'), 'utf8').match(/assets\/(kolibri-perf-[^"]+\.js)/)?.[1];
		if (!bundleName) throw new Error(`Bundle in ${s.dist}/kolibri-perf.html nicht gefunden`);
		const text = readFileSync(resolve(assets, bundleName), 'utf8');
		const funde = findeFunktionen(text);
		if (Object.keys(funde).length !== 3) throw new Error(`Nur ${Object.keys(funde).length} von 3 Funktionen gefunden (${JSON.stringify(funde)})`);
		let gepatcht = text;
		for (const [name, { zweck, param2 }] of Object.entries(funde)) {
			const einfuegung =
				zweck === 'setAccessor'
					? `$1globalThis.__z["${zweck}"]=(globalThis.__z["${zweck}"]??0)+1;globalThis.__zn[${param2}]=(globalThis.__zn[${param2}]??0)+1;`
					: `$1globalThis.__z["${zweck}"]=(globalThis.__z["${zweck}"]??0)+1;`;
			gepatcht = gepatcht.replace(new RegExp(`(${name}=\\((?:\\w+,){1,7}\\w+\\)=>\\{)`), einfuegung);
		}
		const fehlen = ['setAccessor', 'createElement', 'updateElement'].filter((z) => !gepatcht.includes(`__z["${z}"]`));
		if (fehlen.length) throw new Error(`Patch fehlgeschlagen für: ${fehlen.join(', ')}`);
		await page.route(`**/assets/${bundleName}`, async (route) => {
			const antwort = await route.fetch();
			await route.fulfill({ response: antwort, body: gepatcht, contentType: 'text/javascript' });
		});
		await page.goto(`http://localhost:${s.port}/kolibri-perf.html`, { waitUntil: 'networkidle' });
		await page.evaluate(() => window.kolibriReady);
		await page.evaluate(() => {
			globalThis.__z = {};
			globalThis.__zn = {};
		});
		const mess = await page.evaluate(
			async ({ types, perType }) => {
				const stage = document.getElementById('stage');
				const frag = document.createDocumentFragment();
				const els = [];
				for (const [tag, attrs] of types) {
					for (let i = 0; i < perType; i++) {
						const el = document.createElement(customElements.get('fink-button') ? tag.replace(/^kol-/, 'fink-') : tag);
						for (const a of attrs) el.setAttribute(a, 'x');
						frag.appendChild(el);
						els.push(el);
					}
				}
				const t0 = performance.now();
				stage.appendChild(frag);
				await new Promise((done) => {
					const check = () => (els.every((e) => e.classList.contains('hydrated')) ? done() : requestAnimationFrame(check));
					check();
				});
				await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
				document.body.getBoundingClientRect();
				const initialMs = performance.now() - t0;
				const initial = { ...globalThis.__z };
				const initialNamen = { ...globalThis.__zn };
				globalThis.__zn = {};
				globalThis.__z = {};
				const t1 = performance.now();
				for (const el of els) el.setAttribute('_label', 'y');
				await new Promise((r) => setTimeout(r, 120));
				await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
				const updateMs = performance.now() - t1;
				const update = { ...globalThis.__z };
				const updateNamen = { ...globalThis.__zn };
				return { initialMs, updateMs, initial, initialNamen, update, updateNamen };
			},
			{ types: TYPES, perType: PER_TYPE },
		);
		const elemente = PER_TYPE * TYPES.length;
		const aufrufe = {};
		for (const fn of ['setAccessor', 'createElement', 'updateElement']) {
			aufrufe[fn] = {
				initialProElement: +((mess.initial[fn] ?? 0) / elemente).toFixed(2),
				updateProElement: +((mess.update[fn] ?? 0) / elemente).toFixed(2),
			};
		}
		const namenTop = (n) => Object.fromEntries(Object.entries(n ?? {}).sort((x, y) => y[1] - x[1]).slice(0, 12).map(([k, v]) => [k, v]));
		raw[s.id] = {
			elemente,
			blockMs: +mess.initialMs.toFixed(1),
			updateMs: +mess.updateMs.toFixed(1),
			aufrufe,
			setAccessorNamen: {
				initialTop: namenTop(mess.initialNamen),
				updateTop: namenTop(mess.updateNamen),
			},
		};
		console.log(s.id, JSON.stringify(raw[s.id]));
		await page.close();
	}
} finally {
	await browser.close();
	servers.forEach((s) => s.kill());
}
writeFileSync('results/aufruf-zaehlung.json', `${JSON.stringify({ stand: new Date().toISOString(), perType: PER_TYPE, raw }, null, '\t')}\n`);
