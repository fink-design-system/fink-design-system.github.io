/**
 * Breadcrumb-Label-Diagnose: die Label-Texte der gerenderten Breadcrumb-Links in DOM-Reihenfolge
 * je Version (4.5 gegen 5.1-rc.2) — die Reihenfolge-Vergleich identifies the label assignment bug.
 */
import { startPreview, bereit } from './server.mjs';
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';

const SLOTS = [
	{ id: '4.5', dist: 'dist-einzeln/kolibri-perf-4.5', port: 4471 },
	{ id: '5.1-rc2', dist: 'dist-einzeln/kolibri-perf-5.1-rc2', port: 4472 },
];
const servers = SLOTS.map((s) => startPreview(s.port, s.dist));
await bereit(SLOTS.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const raw = {};
try {
	for (const s of SLOTS) {
		const page = await browser.newPage();
		await page.goto(`http://localhost:${s.port}/kolibri-perf.html`, { waitUntil: 'networkidle' });
		await page.evaluate(() => window.kolibriReady);
		const z = await page.evaluate(() => {
			const stage = document.getElementById('stage');
			const kolibri = document.createElement('kol-breadcrumb');
			kolibri.setAttribute('_label', 'Aria-Label');
			kolibri.setAttribute(
				'_links',
				JSON.stringify([
					{ _href: 'https://example.com', _label: 'Label 1' },
					{ _href: 'https://example.com', _label: 'Label 2' },
				]),
			);
			stage.appendChild(kolibri);
			return new Promise((done) => {
				const check = () => (kolibri.classList.contains('hydrated') ? done() : requestAnimationFrame(check));
				check();
			}).then(() => {
				// Die Label-Texte der gerenderten Links in DOM-Reihenfolge (die kol-link-Elemente des Shadow Root)
				const links = kolibri.shadowRoot.querySelectorAll('kol-link');
				const label = [];
				for (const link of links) {
					const span = link.shadowRoot.querySelector('.kol-span__label');
					label.push(span ? span.textContent : '(kein Label)');
				}
				return {
					links: links.length,
					label: label,
					htmlAuszug: kolibri.shadowRoot.innerHTML.slice(0, 600),
				};
			});
		});
		raw[s.id] = z;
		console.log(s.id, 'Links:', z.links, '| Label je Link:', JSON.stringify(z.label));
		await page.close();
	}
} finally {
	await browser.close();
	servers.forEach((s) => s.kill());
}
writeFileSync('results/breadcrumb-label-diagnose.json', `${JSON.stringify({ stand: new Date().toISOString(), raw }, null, '\t')}\n`);
