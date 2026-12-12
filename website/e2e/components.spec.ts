import { expect, test } from './fixtures';
import { formatFindings, openRoute, runAxe } from './helpers';

/**
 * Komponenten-Übersicht: thematische Gruppen und die Umschalter für Sortierung (gruppiert/alphabetisch) und Darstellung
 * (Karten/Liste). Jede Komponente gehört zu genau einer Gruppe; die Sammelgruppe „Weitere“ bleibt leer.
 */
test('Komponenten: Gruppen, Sortierung und Darstellung', async ({ page }) => {
	await openRoute(page, '/components', { language: 'de', scheme: 'light' });
	const total = Number((await page.locator('p[aria-live]').textContent())?.match(/von (\d+)/)?.[1]);
	expect(total).toBeGreaterThan(90);

	const groups = page.locator('.catalog-group');
	await expect(groups.first().locator('h2')).toHaveText('Layout & Seitenaufbau');
	await expect(page.locator('.catalog-group h2', { hasText: 'Weitere' })).toHaveCount(0);
	await expect(page.locator('.catalog-group .catalog-card')).toHaveCount(total);
	await expect(page.locator('.catalog-card h3').first()).toHaveText('App Shell');
	// Der Gruppen-Chip jeder Karte nennt die Gruppe, in der sie steht.
	const mismatches = await page.$$eval('.catalog-group', (sections) =>
		sections.flatMap((section) => {
			const heading = section.querySelector('h2')?.textContent;
			return [...section.querySelectorAll('.catalog-card')]
				.map((card) => card.querySelectorAll('.layer-chip')[1]?.textContent)
				.filter((chip) => chip !== heading)
				.map((chip) => `${heading}: ${chip}`);
		}),
	);
	expect(mismatches).toEqual([]);

	// Liste: dieselben Einträge, als Zeilen
	await page.locator('fink-segmented').nth(1).getByRole('radio', { name: 'Liste' }).click();
	await expect(page.locator('.catalog-group .catalog-row')).toHaveCount(total);
	await expect(page.locator('.catalog-card')).toHaveCount(0);
	let findings = await runAxe(page);
	expect(findings, formatFindings(findings)).toEqual([]);

	// Alphabetisch: keine Gruppen, Namen sortiert
	await page.locator('fink-segmented').first().getByRole('radio', { name: 'Alphabetisch' }).click();
	await expect(groups).toHaveCount(0);
	const names = await page.locator('.catalog-row h2').allTextContents();
	expect(names).toHaveLength(total);
	expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'de-DE', { sensitivity: 'base' })));
	findings = await runAxe(page);
	expect(findings, formatFindings(findings)).toEqual([]);

	// Die Wahl bleibt nach dem Neuladen erhalten; die Suche filtert auch nach Gruppe.
	await page.reload();
	await expect(page.locator('.catalog-row')).toHaveCount(total);
	await expect(groups).toHaveCount(0);
	await page.getByRole('searchbox', { name: 'Komponenten durchsuchen' }).fill('Overlays');
	await expect(page.locator('.catalog-row h2')).toHaveText(['Consent Banner', 'Dialog', 'Drawer', 'Tour']);
});
