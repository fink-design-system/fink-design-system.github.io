import { expect, test, type Page } from '@playwright/test';
import { ereignisse, fokusSichtbar, je, setze } from './helfer';

const seite = (page: Page, n: number) => page.getByRole('button', { name: String(n), exact: true });
const zahlen = async (page: Page) => {
	const da: number[] = [];
	for (let n = 1; n <= 20; n++) if (await seite(page, n).count()) da.push(n);
	return da;
};
const RICHTUNGEN = ['Direkt zur ersten Seite', 'Eine Seite zurück', 'Eine Seite weiter', 'Direkt zur letzten Seite'];
const ALLES = { page: 10, pageSizeOptions: [10, 25], boundaryCount: 2 };

je(
	'pagination',
	() => {
		test('label benennt die Navigation, Bereich wird angesagt, Seite beschrieben', async ({ page }) => {
			await expect(page.getByRole('navigation', { name: 'Ergebnisseiten' })).toHaveCount(1);
			await expect(page.getByRole('status').filter({ hasText: 'Einträge 1 bis 10 von 200' })).toHaveCount(1);
			await expect(seite(page, 2)).toHaveAccessibleDescription('Seite 2');
		});

		// Eigene Prüfung, damit ein Fehler hier nicht die übrigen Aussagen verdeckt.
		test('aktuelle Seite trägt aria-current am Knopf', async ({ page }) => {
			await expect(seite(page, 1)).toHaveAttribute('aria-current', 'page');
		});

		test('boundaryCount und siblingCount bestimmen die Seitenzahlen', async ({ page }) => {
			await setze(page, { page: 10 });
			await expect.poll(() => zahlen(page)).toEqual([1, 9, 10, 11, 20]);
			await setze(page, { boundaryCount: 2, siblingCount: 2 });
			await expect.poll(() => zahlen(page)).toEqual([1, 2, 8, 9, 10, 11, 12, 19, 20]);
		});

		test('Klick meldet die Seite, die Anwendung setzt sie', async ({ page }) => {
			await seite(page, 2).click();
			await page.waitForTimeout(100);
			expect(await ereignisse(page)).toEqual(expect.arrayContaining([{ name: 'onClick', detail: 2 }, { name: 'onChangePage', detail: 2 }]));
			await setze(page, { page: 2 });
			await expect(page.getByRole('status').filter({ hasText: 'Einträge 11 bis 20 von 200' })).toHaveCount(1);
			await expect(seite(page, 2)).toBeFocused();
		});

		test('Vor, zurück, erste, letzte; an den Rändern gesperrt', async ({ page }) => {
			const [erste, zurueck, weiter, letzte] = RICHTUNGEN.map((name) => page.getByRole('button', { name }));
			await expect(erste).toBeDisabled();
			await expect(zurueck).toBeDisabled();
			await letzte.click();
			await page.waitForTimeout(100);
			await setze(page, { page: 20 });
			await expect(weiter).toBeDisabled();
			await zurueck.click();
			await page.waitForTimeout(100);
			expect((await ereignisse(page)).filter((e) => e.name === 'onClick').map((e) => e.detail)).toEqual([20, 19]);
		});

		test('hasButtons blendet Knöpfe aus', async ({ page }) => {
			await setze(page, { hasButtons: false });
			for (const name of RICHTUNGEN) await expect(page.getByRole('button', { name })).toHaveCount(0);
			await setze(page, { hasButtons: { first: false } });
			await expect(page.getByRole('button', { name: RICHTUNGEN[0] })).toHaveCount(0);
		});

		test('pageSizeOptions: Auswahl meldet die Größe und ändert den Bereich', async ({ page }) => {
			await setze(page, { pageSizeOptions: [10, 25] });
			await page.getByRole('combobox', { name: 'Einträge pro Seite' }).selectOption('25');
			await expect(page.getByRole('status').filter({ hasText: 'Einträge 1 bis 25 von 200' })).toHaveCount(1);
			await expect.poll(async () => (await ereignisse(page)).filter((e) => e.name === 'onChangePageSize').map((e) => e.detail)).toEqual([25]);
		});

		test('page außerhalb der Grenzen wird begrenzt und gemeldet', async ({ page }) => {
			await setze(page, { page: 99 });
			await expect(page.getByRole('status').filter({ hasText: 'Einträge 191 bis 200 von 200' })).toHaveCount(1);
			await expect.poll(async () => (await ereignisse(page)).filter((e) => e.name === 'onChangePage').map((e) => e.detail)).toContain(20);
		});

		test('tooltipAlign: Tooltip an den Pfeilknöpfen', async ({ page }) => {
			await setze(page, { page: 5, tooltipAlign: 'bottom', neu: 1 });
			const knopf = page.getByRole('button', { name: 'Eine Seite weiter' });
			await page.mouse.move(1, 1);
			await knopf.hover();
			const tipp = page.getByText('Eine Seite weiter', { exact: true }).locator('visible=true').last();
			await expect(tipp).toBeVisible();
			await page.waitForTimeout(600);
			expect((await tipp.boundingBox())!.y).toBeGreaterThan((await knopf.boundingBox())!.y + 30);
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await setze(page, ALLES);
			await fokusSichtbar(page, [
				['Seite 9', seite(page, 9)],
				['Weiter', page.getByRole('button', { name: 'Eine Seite weiter' })],
				['Größe', page.getByRole('combobox')],
			]);
		});
	},
	ALLES,
);
