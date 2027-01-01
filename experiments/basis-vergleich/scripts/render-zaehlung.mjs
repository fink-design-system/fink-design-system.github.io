/**
 * Render-Mutationen zählen (Phase 2, Schritt 1 des Optimierungsplans): Wie viel DOM-Arbeit leistet die
 * Version je Element? Bei gleicher Knotenzahl (dom-zaehlung.mjs) trennt das „mehr Render-Pässe" von
 * „teureren Aufrufen". Verfahren: Jedes Element wird einzeln eingefügt; Stencil upgradet synchron
 * (Shadow Root existiert) und rendert asynchron — ein Observer, der direkt nach dem appendChild am
 * Shadow Root hängt, fängt das komplette Initialrendering (childList-Einfügungen und Attribut-Sets).
 * Danach je Element ein Update-Pass über eine Attributänderung mit frischem Observer. Läuft auf den
 * npm-Dists (Prod-Builds; gezählt wird das DOM-Verhalten, Minifizierung ist egal).
 *
 * Schreibt results/render-zaehlung.json. Ausführen: `node scripts/render-zaehlung.mjs 4.5 5.1-rc2`.
 * Nicht parallel zu anderen Messungen laufen lassen. PW_CHROMIUM für einen System-Browser.
 */
import { startPreview, bereit } from './server.mjs';
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';

const SLOTS = (process.argv.slice(2).length ? process.argv.slice(2) : ['4.5', '5.1-rc2']).map((id, i) => ({
	id,
	dist: `dist-einzeln/kolibri-perf-${id}`,
	port: 4371 + i,
}));
const WITHOUT_ICONS = [
	['kol-heading', ['_label', '_level']],
	['kol-progress', ['_label', '_value', '_max']],
	['kol-quote', ['_label', '_quote', '_href']],
];
const INPUT = [['kol-input-text', ['_label']]];
const SCENARIOS = { ohne: WITHOUT_ICONS, input: INPUT };
const PER_TYPE = 150;

const servers = SLOTS.map((s) => startPreview(s.port, s.dist));
await bereit(SLOTS.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const raw = {};
try {
	for (const [sid, types] of Object.entries(SCENARIOS)) {
		raw[sid] = {};
		for (const s of SLOTS) {
			const page = await browser.newPage();
			await page.goto(`http://localhost:${s.port}/kolibri-perf.html`, { waitUntil: 'networkidle' });
			await page.evaluate(() => window.kolibriReady);
			const z = await page.evaluate(
				({ types, perType }) => {
					const stage = document.getElementById('stage');
					const zähler = { childAdds: 0, childRemoves: 0, textChanges: 0, attrSets: 0, attrNames: {}, observer: [] };
					const beobachte = (root) => {
						const obs = new MutationObserver((list) => {
							for (const m of list) {
								if (m.type === 'attributes') {
									zähler.attrSets++;
									zähler.attrNames[m.attributeName] = (zähler.attrNames[m.attributeName] ?? 0) + 1;
								} else if (m.type === 'characterData') {
									zähler.textChanges++;
								} else {
									zähler.childAdds += m.addedNodes.length;
									zähler.childRemoves += m.removedNodes.length;
								}
							}
						});
						obs.observe(root, { attributes: true, childList: true, characterData: true, subtree: true });
						zähler.observer.push(obs);
						return obs;
					};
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
					stage.appendChild(frag);
					// Shadow Roots existieren synchron nach dem Upgrade; das erste Rendering läuft
					// asynchron — jeder Observer, der jetzt hängt, fängt es vollständig.
					const ohneRoot = [];
					for (const el of els) {
						if (el.shadowRoot) beobachte(el.shadowRoot);
						else ohneRoot.push(el);
					}
					const initialFertig = new Promise((done) => {
						const check = () => (els.every((e) => e.classList.contains('hydrated')) ? done() : requestAnimationFrame(check));
						check();
					});
					return initialFertig.then(async () => {
						const initiale = { childAdds: zähler.childAdds, childRemoves: zähler.childRemoves, textChanges: zähler.textChanges, attrSets: zähler.attrSets };
						for (const obs of zähler.observer) obs.disconnect();
						// Update-Pass: frische Observer, ein Attribut ändern, Render abwarten.
						const update = { childAdds: 0, childRemoves: 0, textChanges: 0, attrSets: 0, attrNames: {} };
						for (const el of els) {
							if (!el.shadowRoot) continue;
							const obs = new MutationObserver((list) => {
								for (const m of list) {
									if (m.type === 'attributes') {
										update.attrSets++;
										update.attrNames[m.attributeName] = (update.attrNames[m.attributeName] ?? 0) + 1;
									} else if (m.type === 'characterData') {
										update.textChanges++;
									} else {
										update.childAdds += m.addedNodes.length;
										update.childRemoves += m.removedNodes.length;
									}
								}
							});
							obs.observe(el.shadowRoot, { attributes: true, childList: true, characterData: true, subtree: true });
							el.setAttribute('_label', 'y');
							await new Promise((r) => setTimeout(r, 4));
							obs.disconnect();
						}
						const elemente = els.length;
						return {
							elemente,
							initial: {
								childAddsProElement: +(initiale.childAdds / elemente).toFixed(2),
								childRemovesProElement: +(initiale.childRemoves / elemente).toFixed(2),
								textChangesProElement: +(initiale.textChanges / elemente).toFixed(2),
								attrSetsProElement: +(initiale.attrSets / elemente).toFixed(2),
								gesamt: initiale,
							},
							update: {
								childAddsProElement: +(update.childAdds / elemente).toFixed(2),
								childRemovesProElement: +(update.childRemoves / elemente).toFixed(2),
								textChangesProElement: +(update.textChanges / elemente).toFixed(2),
								attrSetsProElement: +(update.attrSets / elemente).toFixed(2),
								attrNames: update.attrNames,
							},
							ohneShadowRoot: ohneRoot.length,
						};
					});
				},
				{ types, perType: PER_TYPE },
			);
			raw[sid][s.id] = z;
			console.log(sid, s.id, JSON.stringify(z));
			await page.close();
		}
	}
} finally {
	await browser.close();
	servers.forEach((s) => s.kill());
}
writeFileSync('results/render-zaehlung.json', `${JSON.stringify({ stand: new Date().toISOString(), perType: PER_TYPE, raw }, null, '\t')}\n`);