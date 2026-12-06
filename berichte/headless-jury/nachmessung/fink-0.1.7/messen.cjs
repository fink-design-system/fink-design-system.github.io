/**
 * Nachmessung „Fink 0.1.7“: lädt den Build jeder Variante im Browser, merkt sich, welche Skripte bis zum
 * ersten fertigen Rendern geladen werden, und zählt deren Größe als gzip der Dateien im Build (deterministisch,
 * unabhängig davon, wann der Browser die Antwort liefert). Prüft Rendern, Klick und Konsolenfehler.
 *
 * Aufruf: node messen.cjs <ordner-mit-varianten> [variante ...]   (Varianten: siehe aufbau.sh)
 */
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const { gzipSync } = require('node:zlib');
const { readFileSync, readdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const [basis, ...namen] = process.argv.slice(2);
const varianten = namen.length ? namen : ['v016', 'kol5', 'sim017'];
const THEME_BLOCK = /^index-a9nqFMHI-/; // Fink-Themes samt Theming-Werkzeug, in allen Varianten byte-gleich
const gz = (datei) => gzipSync(readFileSync(datei), { level: 9 }).length;

(async () => {
	const browser = await chromium.launch();
	const out = {};
	let port = 4950;
	for (const v of varianten) {
		port++;
		const assets = join(basis, v, 'dist', 'assets');
		const server = spawn('node', ['node_modules/vite/bin/vite.js', 'preview', '--port', String(port), '--strictPort'], {
			cwd: join(basis, v),
			stdio: 'ignore',
		});
		await new Promise((r) => setTimeout(r, 2500));
		const laeufe = [];
		for (let i = 0; i < 3; i++) {
			const page = await browser.newPage();
			const fehler = [];
			const skripte = new Set();
			page.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
			page.on('pageerror', (e) => fehler.push(String(e)));
			page.on('request', (r) => r.resourceType() === 'script' && skripte.add(new URL(r.url()).pathname.split('/').pop()));
			const t0 = Date.now();
			await page.goto(`http://localhost:${port}/`, { waitUntil: 'networkidle' });
			await page.waitForFunction(() => document.querySelector('fink-page-header')?.shadowRoot?.childNodes.length > 0, null, { timeout: 10000 });
			const bereitMs = Date.now() - t0;
			await page.waitForTimeout(1000);
			const zustand = () =>
				page.evaluate(() => {
					const alle = [];
					const lauf = (root) => {
						for (const e of root.querySelectorAll('*')) {
							alle.push(e);
							if (e.shadowRoot) lauf(e.shadowRoot);
						}
					};
					lauf(document);
					const ce = alle.filter((e) => /^(FINK|KOL)-/.test(e.tagName));
					return {
						tags: new Set(ce.map((e) => e.tagName)).size,
						elemente: ce.length,
						undefiniert: ce.filter((e) => !customElements.get(e.tagName.toLowerCase())).length,
						leer: ce.filter((e) => !e.shadowRoot || !e.shadowRoot.childNodes.length).length,
					};
				});
			const start = await zustand();
			const startSkripte = [...skripte].sort();
			await page.getByText('Nachweise hochladen').first().click();
			await page.waitForTimeout(1000);
			const alert = await page.evaluate(() => document.querySelector('fink-alert')?.textContent?.trim() ?? null);
			laeufe.push({ bereitMs, start, startSkripte, alertNachKlick: alert, fehler });
			await page.close();
		}
		server.kill();
		const dateien = laeufe[0].startSkripte;
		const startJs = dateien.reduce((n, f) => n + gz(join(assets, f)), 0);
		const themeBlock = dateien.filter((f) => THEME_BLOCK.test(f)).reduce((n, f) => n + gz(join(assets, f)), 0);
		const distJs = readdirSync(assets).filter((f) => f.endsWith('.js'));
		out[v] = {
			startJsGzip: startJs,
			themeBlockGzip: themeBlock,
			startJsOhneThemeBlockGzip: startJs - themeBlock,
			startDateien: dateien.length,
			gleicheDateienInAllenLaeufen: laeufe.every((l) => l.startSkripte.join() === dateien.join()),
			distJsGzip: distJs.reduce((n, f) => n + gz(join(assets, f)), 0),
			distDateien: distJs.length,
			laeufe: laeufe.map(({ startSkripte, ...l }) => l),
		};
		const kb = (b) => (b / 1024).toFixed(1).padStart(6);
		const l = laeufe[0];
		console.log(
			`${v.padEnd(7)} Start-JS ${kb(startJs)} KB gz (ohne Theme-Block ${kb(startJs - themeBlock)}) in ${dateien.length} Dateien | dist ${kb(out[v].distJsGzip)} KB | bereit ${laeufe.map((x) => x.bereitMs).join('/')} ms | ${JSON.stringify(l.start)} | Klick → Alert "${l.alertNachKlick}" | Fehler ${laeufe.reduce((n, x) => n + x.fehler.length, 0)}`,
		);
	}
	writeFileSync(join(__dirname, 'results', 'fink-0.1.7.json'), JSON.stringify(out, null, 1) + '\n');
	await browser.close();
})();
