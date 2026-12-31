import { expect, test } from '@playwright/test';
import { waitForApp } from './helpers';
import { routes } from './routes';

/** Stellt sicher, dass `routes.ts` jede verlinkte Hash-Route der Showcase enthält. */
test('route list covers every linked page', async ({ page }) => {
	test.setTimeout(600_000);
	const seen = new Set<string>(['/']);
	const queue = ['/'];
	while (queue.length) {
		const route = queue.shift()!;
		await page.goto(`/#${route}`);
		await waitForApp(page);
		const hrefs = await page.evaluate(() => {
			const out: string[] = [];
			const walk = (scope: Document | ShadowRoot) =>
				scope.querySelectorAll('*').forEach((el) => {
					const href = el.getAttribute('href') ?? el.getAttribute('_href');
					if (href) out.push(href);
					if (el.shadowRoot) walk(el.shadowRoot);
				});
			walk(document);
			return out;
		});
		for (const href of hrefs) {
			if (!href.startsWith('#/')) continue;
			const path = href.slice(1).split('?')[0];
			if (!seen.has(path)) {
				seen.add(path);
				queue.push(path);
			}
		}
	}
	expect([...seen].filter((r) => !routes.includes(r)).sort()).toEqual([]);
});

/** Zwischenüberschriften und Tabellen der Report-Abschnitte kleben nicht aneinander. */
test('report sections keep space around headings and tables', async ({ page }) => {
	await page.goto('/#/reuse/headless');
	await waitForApp(page);
	const stuck = await page.evaluate(() =>
		[...document.querySelectorAll('section[aria-labelledby="verlauf-findings"] :is(h3, .doc-table-wrap)')].flatMap((el) => {
			const before = el.previousElementSibling ?? el.parentElement?.previousElementSibling;
			if (!before) return [];
			const gap = el.getBoundingClientRect().top - before.getBoundingClientRect().bottom;
			return el.localName === 'h3' && gap < 8 ? [el.textContent] : [];
		}),
	);
	expect(stuck).toEqual([]);
});
