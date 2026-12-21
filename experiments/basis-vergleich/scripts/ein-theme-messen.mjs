/**
 * Nachmessung „ein Theme“ (Jury-Runde 1): lädt jede Seite aus dist-ein-theme und summiert Skripte, Stylesheets
 * und Schriften getrennt (gzip je Antwort, wie stichprobe-messen.mjs). Prüft zusätzlich, dass die KoliBri-
 * Komponenten wirklich gerendert sind (Shadow Root vorhanden). Schreibt results/ein-theme.json.
 */
import { writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';
import { bereit, startPreview } from './server.mjs';

const PORT = 4393;
const VARIANTEN = ['fink', 'react-aria', 'lion', 'ark', 'base-ui'];
const SEITEN = ['leer', 'input-text', 'dialog', 'tabs', 'table-stateful', 'alle'];
const pfade = [...SEITEN.map((s) => `ein-theme/${s}`), ...SEITEN.map((s) => `ein-theme-wc/${s}`), ...SEITEN.map((s) => `ein-theme-ce/${s}`), ...VARIANTEN.flatMap((v) => SEITEN.map((s) => `stichprobe/${s}-${v}`))];

async function messen(browser, url) {
	const page = await browser.newPage();
	const bodies = [];
	page.on('response', async (response) => {
		const type = response.request().resourceType();
		if (['script', 'stylesheet', 'font'].includes(type)) {
			try { bodies.push({ type, url: response.url(), body: await response.body() }); } catch { /* leer */ }
		}
	});
	await page.goto(url, { waitUntil: 'networkidle' });
	await page.evaluate(() => document.fonts.ready);
	await page.waitForTimeout(1500);
	const gerendert = await page.evaluate(() => [...document.querySelectorAll('*')].filter((e) => e.tagName.startsWith('KOL-') && e.shadowRoot).map((e) => e.tagName.toLowerCase()));
	await page.close();
	const gz = (f) => Math.round(bodies.filter(f).reduce((n, b) => n + gzipSync(b.body).length, 0) / 1024);
	return { gesamt: gz(() => true), ohneSchriften: gz((b) => b.type !== 'font'), schriften: gz((b) => b.type === 'font'), gerendert: [...new Set(gerendert)] };
}

const SE = process.env.SE === '1';
const NUR_KOLIBRI = process.env.NUR_KOLIBRI === '1';
const server = startPreview(PORT, NUR_KOLIBRI ? 'dist-je-seite' : SE ? 'dist-ein-theme-se' : 'dist-ein-theme');
await bereit([PORT]);
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const out = {};
try {
	for (const p of NUR_KOLIBRI ? pfade.filter((x) => x.startsWith('ein-theme')) : pfade) out[p] = await messen(browser, `http://localhost:${PORT}/${p}.html`);
} finally {
	await browser.close();
	server.kill();
}
writeFileSync(new URL(NUR_KOLIBRI ? '../results/kolibri-pur.json' : SE ? '../results/ein-theme-se.json' : '../results/ein-theme.json', import.meta.url), JSON.stringify(out, null, '\t'));
for (const [p, w] of Object.entries(out)) console.log(p.padEnd(32), String(w.ohneSchriften).padStart(5), '+', String(w.schriften).padStart(3), 'Schriften', w.gerendert.join(','));
