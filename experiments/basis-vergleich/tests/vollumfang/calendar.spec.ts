import { expect, test, type Page } from '@playwright/test';
import { ereignisse, fokusSichtbar, je, setze } from './helfer';

const tag = (page: Page, datum: string) => page.getByRole('button', { name: new RegExp(`(^|\\D)${datum}(\\D|$)`) }).first();
/** Monat und Jahr stehen in einer oder zwei Überschriften (lion-calendar trennt sie). */
const titel = (page: Page, text: string) =>
	expect
		.poll(async () => {
			const da = (await page.getByRole('heading').filter({ visible: true }).allTextContents()).join(' ');
			return text.split(' ').every((teil) => da.includes(teil));
		})
		.toBe(true);
/** Name des Tages mit Fokus. */
const fokus = (page: Page) =>
	page.evaluate(() => {
		let a = document.activeElement as HTMLElement | null;
		while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement as HTMLElement;
		return a?.getAttribute('aria-label') ?? '';
	});
const erwarte = (page: Page, datum: string) => expect.poll(() => fokus(page)).toMatch(new RegExp(`(^|\\D)${datum}(\\D|$)`));
const taste = async (page: Page, key: string, datum: string) => {
	await page.keyboard.press(key);
	await erwarte(page, datum);
};
const gemeldet = async (page: Page) => (await ereignisse(page)).filter((e) => e.name === 'finkChange').map((e) => e.detail);
const starte = async (page: Page) => {
	await tag(page, '15\\. September 2026').focus();
	await erwarte(page, '15\\. September 2026');
};
const ALLES = { min: '2026-09-07', max: '2026-09-25', disableWeekends: true, markers: ['2026-09-17'], markerLabel: 'freie Termine' };

je(
	'calendar',
	() => {
		test('label, Monatsüberschrift, Raster mit Montag zuerst, Auswahl', async ({ page }) => {
			await expect(page.getByRole('group', { name: /Termin/ }).or(page.getByRole('application', { name: /Termin/ })).first()).toBeVisible();
			await titel(page, 'September 2026');
			await expect(page.getByRole('grid')).toHaveCount(1);
			await expect(page.locator('th').first()).toContainText('Mo');
			await expect(page.locator('[aria-selected="true"]')).toHaveCount(1);
		});

		test('Pfeiltasten: Tag und Woche', async ({ page }) => {
			await starte(page);
			await taste(page, 'ArrowRight', '16\\. September 2026');
			await taste(page, 'ArrowDown', '23\\. September 2026');
			await taste(page, 'ArrowLeft', '22\\. September 2026');
			await taste(page, 'ArrowUp', '15\\. September 2026');
		});

		test('Pos1 und Ende: Wochenanfang und -ende', async ({ page }) => {
			await starte(page);
			await taste(page, 'Home', '14\\. September 2026');
			await taste(page, 'End', '20\\. September 2026');
		});

		test('Bild auf/ab: Monat, mit Umschalt Jahr', async ({ page }) => {
			await starte(page);
			await taste(page, 'PageDown', '15\\. Oktober 2026');
			await titel(page, 'Oktober 2026');
			await taste(page, 'PageUp', '15\\. September 2026');
			await taste(page, 'Shift+PageDown', '15\\. September 2027');
			await taste(page, 'Shift+PageUp', '15\\. September 2026');
		});

		for (const key of ['Enter', ' ']) {
			test(`${key === ' ' ? 'Leertaste' : 'Enter'} wählt und meldet finkChange`, async ({ page }) => {
				await starte(page);
				await taste(page, 'ArrowRight', '16\\. September 2026');
				await page.keyboard.press(key);
				await expect.poll(() => gemeldet(page)).toEqual(['2026-09-16']);
			});
		}

		test('Klick wählt', async ({ page }) => {
			await tag(page, '18\\. September 2026').click();
			await expect.poll(() => gemeldet(page)).toEqual(['2026-09-18']);
		});

		test('Knöpfe wechseln den Monat', async ({ page }) => {
			await page.getByRole('button', { name: 'Nächster Monat' }).click();
			await titel(page, 'Oktober 2026');
			await page.getByRole('button', { name: 'Vorheriger Monat' }).click();
			await page.getByRole('button', { name: 'Vorheriger Monat' }).click();
			await titel(page, 'August 2026');
		});

		test('value von außen; ohne value der laufende Monat', async ({ page }) => {
			await setze(page, { value: '2027-03-02' });
			await titel(page, 'März 2027');
			await setze(page, { value: undefined, neu: 1 });
			await titel(page, new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric' }).format(new Date()));
		});

		test('min und max sperren', async ({ page }) => {
			await setze(page, { min: '2026-09-10', max: '2026-09-20' });
			await tag(page, '8\\. September 2026').click({ force: true });
			await tag(page, '22\\. September 2026').click({ force: true });
			await page.waitForTimeout(200);
			expect(await gemeldet(page)).toEqual([]);
		});

		test('disableWeekends sperrt Samstag und Sonntag', async ({ page }) => {
			await setze(page, { disableWeekends: true });
			await tag(page, '19\\. September 2026').click({ force: true });
			await page.waitForTimeout(200);
			expect(await gemeldet(page)).toEqual([]);
		});

		test('markers und markerLabel: am Tag benannt, mit Legende', async ({ page }) => {
			await setze(page, { markers: ['2026-09-17'], markerLabel: 'freie Termine' });
			const t = tag(page, '17\\. September 2026');
			await expect.poll(async () => `${await t.getAttribute('aria-label')} ${await t.evaluate((el) => el.getAttribute('aria-describedby')?.split(' ').map((id) => (el.getRootNode() as Document).getElementById(id)?.textContent).join(' ') ?? '')}`).toContain('freie Termine');
			await expect(page.getByText('freie Termine', { exact: true }).locator('visible=true').first()).toBeVisible();
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await fokusSichtbar(page, [
				['Tag', tag(page, '15\\. September 2026')],
				['Weiter', page.getByRole('button', { name: 'Nächster Monat' })],
			]);
		});
	},
	ALLES,
);
