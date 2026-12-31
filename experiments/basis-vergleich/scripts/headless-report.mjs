/**
 * Erzeugt HEADLESS-REPORT.md aus der Seite website/src/pages/ReuseHeadless.tsx, deutsche Fassung,
 * mit den Daten aus website/src/site/headless-ergebnis.ts (vorher `node scripts/stichprobe-website.mjs`).
 *
 * Ablauf: esbuild bündelt die Seite, die Fink-Bausteine sind durch schlichtes HTML ersetzt (Seitenkopf → Überschrift
 * und Absatz, Kennzahl-Karten → Liste „**Label:** Wert“), t() setzt nur die Platzhalter ein (Deutsch ist der Schlüssel).
 * react-dom/server rendert statisch, Chromium wandelt das DOM in Markdown, Prettier formatiert.
 * Aufruf: node scripts/headless-report.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const website = resolve(root, '../../website');
const require = createRequire(import.meta.url);
const esbuild = createRequire(require.resolve('vite'))('esbuild');
const out = resolve(root, 'dist-report');
mkdirSync(out, { recursive: true });

const STUB_FINK = `
import { jsx, jsxs } from 'react/jsx-runtime';
export const FinkPageHeader = ({ _heading, _description }) => jsxs('header', { children: [jsx('h1', { children: _heading }), _description ? jsx('p', { children: _description }) : null] });
export const FinkGrid = ({ children }) => jsx('ul', { 'data-karten': '', children });
export const FinkStatCard = ({ _label, _value }) => jsxs('li', { children: [jsx('strong', { children: _label + ':' }), ' ', _value] });
export const FinkStatus = ({ _label }) => jsx('span', { children: _label + ' ' });
export const FinkDetails = ({ _label, children }) => jsxs('div', { children: [jsx('h4', { children: _label }), children] });
`;
const STUB_I18N = `
export const t = (key, options) => key.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g, (_, k) => String(options?.[k] ?? ''));
export const language = 'de';
export const isEnglish = false;
`;

await esbuild.build({
	entryPoints: [resolve(website, 'src/pages/ReuseHeadless.tsx')],
	bundle: true,
	format: 'esm',
	platform: 'node',
	jsx: 'automatic',
	outfile: resolve(out, 'seite.mjs'),
	external: ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/server'],
	logLevel: 'warning',
	plugins: [
		{
			name: 'stubs',
			setup(build) {
				build.onResolve({ filter: /^@fink-ui\/react$/ }, () => ({ path: 'fink', namespace: 'stub' }));
				build.onResolve({ filter: /\/i18n$/ }, () => ({ path: 'i18n', namespace: 'stub' }));
				build.onLoad({ filter: /.*/, namespace: 'stub' }, (a) => ({ contents: a.path === 'fink' ? STUB_FINK : STUB_I18N, loader: 'js', resolveDir: root }));
			},
		},
	],
});

const { ReuseHeadless } = await import(pathToFileURL(resolve(out, 'seite.mjs')).href + `?t=${Date.now()}`);
const React = await import('react');
const { renderToStaticMarkup } = await import('react-dom/server');
const html = renderToStaticMarkup(React.createElement(ReuseHeadless));
const daten = readFileSync(resolve(website, 'src/site/headless-ergebnis.ts'), 'utf8');
const stand = daten.match(/stand: '([^']+)'/)[1];

const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const page = await browser.newPage();
await page.setContent(`<!doctype html><html lang="de"><body>${html}</body></html>`);
const markdown = await page.evaluate(() => {
	const versteckt = (el) => el.classList?.contains('visually-hidden');
	const inline = (node) => {
		let s = '';
		for (const n of node.childNodes) {
			if (n.nodeType === Node.TEXT_NODE) s += n.textContent.replace(/\s+/g, ' ');
			else if (n.nodeType === Node.ELEMENT_NODE && !versteckt(n)) {
				const tag = n.tagName.toLowerCase();
				if (tag === 'strong' || tag === 'b') s += `**${inline(n).trim()}**`;
				else if (tag === 'code') s += `\`${n.textContent}\``;
				else if (tag === 'br') s += ' ';
				else s += inline(n);
			}
		}
		return s;
	};
	// Erst Backslashes, dann Tabellen-Trenner maskieren, sonst hebt ein Backslash vor „|“ die Maskierung auf.
	const zelle = (n) => inline(n).trim().replace(/\\/g, '\\\\').replace(/\|/g, '\\|');
	const bloecke = [];
	const walk = (node) => {
		for (const n of node.children) {
			if (versteckt(n)) continue;
			const tag = n.tagName.toLowerCase();
			// Die eingeklappte frühere Stichprobe beginnt mit ihrem summary; ohne Überschrift fehlte der Hinweis „überholt“.
			if (tag === 'summary') bloecke.push(`## ${inline(n).trim()}`);
			else if (/^h[1-6]$/.test(tag)) bloecke.push(`${'#'.repeat(Number(tag[1]))} ${inline(n).trim()}`);
			else if (tag === 'p') {
				if (n.querySelector('a[href="#/reuse"]')) continue;
				bloecke.push(inline(n).trim());
			} else if (tag === 'ul' || tag === 'ol') bloecke.push([...n.children].map((li, i) => `${tag === 'ol' ? `${i + 1}.` : '-'} ${inline(li).trim()}`).join(n.hasAttribute('data-karten') ? '\n\n' : '\n'));
			else if (tag === 'pre') bloecke.push('```bash\n' + n.textContent.replace(/\n+$/, '') + '\n```');
			else if (tag === 'table') {
				const kopf = [...n.querySelectorAll('thead th')].map(zelle);
				const zeilen = [...n.querySelectorAll('tbody tr')].map((tr) => [...tr.children].map(zelle));
				bloecke.push([kopf, kopf.map(() => '---'), ...zeilen].map((z) => `| ${z.join(' | ')} |`).join('\n'));
			} else walk(n);
		}
	};
	walk(document.body);
	return bloecke.filter(Boolean).join('\n\n');
});
await browser.close();

// Die Seite nennt diese Dateinamen als Fließtext; im Markdown brauchen sie Backticks, sonst liest der Renderer
// `<komponente>` als HTML-Tag (so auch im ersten, von Hand übertragenen Bericht vom 07.12.2026).
const markdownFertig = markdown.replace('Dateien alle-fink.html und stichprobe/<komponente>-fink.html.', 'Dateien `alle-fink.html` und `stichprobe/<komponente>-fink.html`.');

const prettier = await import('prettier');
const kopf = `<!-- Stand ${stand}. Erzeugt aus website/src/pages/ReuseHeadless.tsx (deutsche Fassung) mit \`node scripts/headless-report.mjs\`; der Report ist vorerst nicht auf der Website verlinkt. -->`;
const ergebnis = await prettier.format(`${kopf}\n\n${markdownFertig}\n`, { parser: 'markdown', printWidth: 160, useTabs: true, singleQuote: true });
// --check: nichts schreiben, sondern scheitern, wenn der abgelegte Bericht hinter der Seite zurückliegt.
if (process.argv.includes('--check')) {
	if (readFileSync(resolve(root, 'HEADLESS-REPORT.md'), 'utf8') !== ergebnis) {
		console.error('HEADLESS-REPORT.md ist veraltet: `node scripts/headless-report.mjs` ausführen.');
		process.exit(1);
	}
	console.log('HEADLESS-REPORT.md ist aktuell');
	process.exit(0);
}
writeFileSync(resolve(root, process.env.REPORT_ZIEL ?? 'HEADLESS-REPORT.md'), ergebnis);
console.log(`geschrieben: ${process.env.REPORT_ZIEL ?? 'HEADLESS-REPORT.md'} (Stand ${stand})`);
