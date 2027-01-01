/**
 * Stufe-3-Zählung (02.01.2027): adoptedStyleSheets, CSS-Regeln und CSS-Bytes je Element — verifiziert
 * die Layout-Ursachen-Kandidaten des Form-Field-Rückstands. Ergebnis in KOLIBRI-OPTIMIERUNG.md:
 * Sheets identisch (3 je Element), Regeln +0,2 %, CSS-Bytes −17 % (komprimierte rc.2-Ausgabe) —
 * die CSS-Menge erklärt den Layout-Anstieg nicht. Läuft auf den npm-Dists (kein Build nötig).
 */
import { startPreview, bereit } from './server.mjs';
import { chromium } from '@playwright/test';

const SLOTS = [
	{ id: '4.5', dist: 'dist-einzeln/kolibri-perf-4.5', port: 4451 },
	{ id: '5.1-rc2', dist: 'dist-einzeln/kolibri-perf-5.1-rc2', port: 4452 },
];
const TYPES = [['kol-input-text', ['_label']], ['kol-heading', ['_label']]];
const servers = SLOTS.map((s) => startPreview(s.port, s.dist));
await bereit(SLOTS.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
try {
	for (const s of SLOTS) {
		const page = await browser.newPage();
		await page.goto('http://localhost:' + s.port + '/kolibri-perf.html', { waitUntil: 'networkidle' });
		await page.evaluate(() => window.kolibriReady);
		const z = await page.evaluate((types) => {
			const stage = document.getElementById('stage');
			const els = [];
			for (const [tag, attrs] of types) {
				const el = document.createElement(customElements.get('fink-button') ? tag.replace(/^kol-/, 'fink-') : tag);
				for (const a of attrs) el.setAttribute(a, 'x');
				stage.appendChild(el); els.push(el);
			}
			return new Promise((done) => {
				const check = () => (els.every((e) => e.classList.contains('hydrated')) ? done() : requestAnimationFrame(check));
				check();
			}).then(() => {
				let sheets = 0, regeln = 0, cssBytes = 0, selektoren = 0;
				const jeElement = [];
				for (const el of els) {
					const r = el.shadowRoot; if (!r) continue;
					sheets += r.adoptedStyleSheets.length;
					let elRegeln = 0, elBytes = 0;
					for (const sheet of r.adoptedStyleSheets) {
						const walk = (rules) => { for (const rule of rules) { elRegeln++; elBytes += rule.cssText.length; if (rule.cssRules) walk(rule.cssRules); } };
						walk(sheet.cssRules);
					}
					regeln += elRegeln; cssBytes += elBytes;
					jeElement.push(elRegeln);
				}
				jeElement.sort((a, b) => b - a);
				return { typ: types.map(t => t[0]).join(','), sheetsProElement: +(sheets / els.length).toFixed(1), regelnProElement: +(regeln / els.length).toFixed(1), cssBytesProElement: Math.round(cssBytes / els.length), regelnMax: jeElement[0] };
			});
		}, TYPES);
		console.log(s.id, JSON.stringify(z));
		await page.close();
	}
} finally { await browser.close(); servers.forEach((x) => x.kill()); }
