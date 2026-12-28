import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import ts from 'typescript';
import { compositionSources, createSnippets } from '../snippets/index.mjs';
import { expect, test } from './fixtures';
import { openRoute } from './helpers';

/**
 * Der Code unter „Code anzeigen“ passt zum Live-Beispiel: Der React-Code ist ein vollständiges, typkorrektes Modul, und das
 * Web-Component-Beispiel zeigt dieselben Komponenten mit denselben Texten wie die Demo.
 */
const root = join(import.meta.dirname, '..');

/** Läuft von selbst weiter (Ladezustand → Inhalt); der HTML-Code zeigt den Ausgangszustand. */
const ANIMATED = ['pattern/loading'];

/** Tags der Fink-Komponenten, die der React-Code benutzt (Typen in useState<…> zählen nicht). */
const usedTags = (react: string) => [
	...new Set([...react.matchAll(/(?<!\w)<(Fink\w+)/g)].map(([, name]) => name.replace(/(?!^)([A-Z])/g, '-$1').toLowerCase())),
];

for (const language of ['de', 'en'] as const) {
	test(`React-Code ist vollständig und typkorrekt (${language})`, async () => {
		const snippets = await createSnippets(root, language);
		const dir = join(root, `node_modules/.fink-snippets-${language}`);
		rmSync(dir, { recursive: true, force: true });
		mkdirSync(dir, { recursive: true });
		const files = Object.entries(snippets).map(([key, { react }]) => {
			const file = join(dir, `${key.replace('/', '--')}.tsx`);
			writeFileSync(file, react);
			return file;
		});
		const options: ts.CompilerOptions = {
			target: ts.ScriptTarget.ES2022,
			module: ts.ModuleKind.ESNext,
			moduleResolution: ts.ModuleResolutionKind.Bundler,
			jsx: ts.JsxEmit.ReactJSX,
			strict: true,
			noUnusedLocals: true,
			noEmit: true,
			skipLibCheck: true,
			lib: ['lib.es2022.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
			types: [],
		};
		const errors = ts
			.getPreEmitDiagnostics(ts.createProgram(files, options))
			.map((d) => `${d.file?.fileName.split('/').pop()}: ${ts.flattenDiagnosticMessageText(d.messageText, '\n')}`);
		expect(files.length).toBeGreaterThan(100);
		expect(errors).toEqual([]);
	});
}

test('Kompositionen zeigen ihren Quellcode mit den Texten der Sprache', async () => {
	const compositions = await compositionSources(root, 'en');
	expect(Object.keys(compositions).sort()).toEqual(['benutzer', 'buerger-app', 'foerderportal', 'hilfe', 'konto', 'online-antrag']);
	const untranslated = Object.values(compositions).flatMap((tabs) => tabs.filter(({ code }) => /\bt\('|\/i18n'/.test(code)).map(({ filename }) => filename));
	expect(untranslated).toEqual([]);
});

/** Alle fink-*-Elemente eines Bereichs mit dem Text, den sie anzeigen (inklusive Shadow DOM). */
const describeStage = (page: Page, selector: string) =>
	page.locator(selector).evaluate((stage) => {
		const text = (node: Node): string => {
			if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? '';
			if (!(node instanceof Element) || ['style', 'script'].includes(node.localName)) return '';
			return `${node.shadowRoot ? [...node.shadowRoot.childNodes].map(text).join(' ') : ''} ${[...node.childNodes].map(text).join(' ')}`;
		};
		const clean = (value: string) => value.replace(/\s+/g, '');
		return [
			clean(text(stage)),
			...[...stage.querySelectorAll('*')].filter((el) => el.localName.startsWith('fink-')).map((el) => `${el.localName}: ${clean(text(el))}`),
		];
	});

test('Web-Component-Code zeigt dasselbe wie das Live-Beispiel', async ({ page }) => {
	test.setTimeout(600_000);
	const snippets = await createSnippets(root, 'de');
	const routes = new Map<string, { index: number; html: string }[]>();
	for (const [key, { html }] of Object.entries(snippets)) {
		if (ANIMATED.includes(key)) continue;
		const [id, rest] = key.split('/');
		const route = id === 'pattern' ? `/patterns/${rest}` : `/components/${id}`;
		routes.set(route, [...(routes.get(route) ?? []), { index: id === 'pattern' ? 0 : Number(rest), html }]);
	}
	const differences: string[] = [];
	for (const [route, demos] of routes) {
		await openRoute(page, route, { language: 'de', scheme: 'light' });
		if (route.startsWith('/patterns/')) {
			const listed = await page.locator('section[aria-labelledby="used"] .component-link').allInnerTexts();
			const used = usedTags(snippets[route.replace('/patterns', 'pattern')].react).map((tag) => `<${tag}>`);
			if (listed.sort().join() !== used.sort().join()) differences.push(`${route}: Verwendete Komponenten ${listed.join()} ≠ Code ${used.join()}`);
		}
		for (const { index, html } of demos) {
			await page
				.locator('.demo-stage')
				.nth(index)
				.evaluate((el) => el.setAttribute('data-live', ''));
			const live = await describeStage(page, '[data-live]');
			// Das Beispiel an die Stelle der Demo setzen: gleiche Seite, gleiches Theme, gleiche Breite.
			await page.locator('[data-live]').evaluate((el, markup) => {
				const copy = el.cloneNode(false) as Element;
				copy.removeAttribute('data-live');
				copy.setAttribute('data-copy', '');
				const [, body, script] = /^([\s\S]*?)(?:<script type="module">([\s\S]*)<\/script>)?$/.exec(markup)!;
				copy.innerHTML = body;
				el.after(copy);
				// Das Skript sucht seine Elemente nur im Beispiel, nicht in der Demo daneben.
				if (script) new Function('document', script)(copy);
			}, html);
			try {
				await expect.poll(async () => JSON.stringify(await describeStage(page, '[data-copy]')), { timeout: 4_000 }).toBe(JSON.stringify(live));
			} catch {
				const copy = await describeStage(page, '[data-copy]');
				const at = live.findIndex((value, i) => i > 0 && value !== copy[i]);
				differences.push(`${route} #${index}: Demo „${live[at]?.slice(0, 200)}“ ≠ Code „${copy[at]?.slice(0, 200)}“`);
			}
			await page.evaluate(() => {
				document.querySelector('[data-copy]')?.remove();
				document.querySelector('[data-live]')?.removeAttribute('data-live');
			});
		}
	}
	expect(differences).toEqual([]);
});
