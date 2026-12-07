import { expect, test, type Page } from '@playwright/test';
import { axeSauber, ereignisse, fuer, fokusSichtbar, keinSeitlichesScrollen, keineKonsolenfehler, oeffnen, sammleFehler, texteDeutsch } from './helfer';

const LABEL = 'Vorname';
const HINWEIS = 'Bitte ohne Abkürzungen.';
const PFLICHT = 'Bitte füllen Sie das Pflichtfeld aus.';

const feld = (page: Page) => page.getByRole('textbox', { name: LABEL });
const fehler = (page: Page) => page.getByRole('alert').filter({ hasText: PFLICHT });

/** Zustand „Fehler“: das Feld wurde verlassen, ohne dass etwas drinstand. */
async function fehlerzustand(page: Page) {
	await feld(page).click();
	await page.locator('h1').click();
}

for (const v of fuer('input-text')) {
	test.describe(v.name, () => {
		test('Beschriftung, Hinweis und Pflicht sind verknüpft', async ({ page }) => {
			await oeffnen(page, v.url, feld(page));
			await expect(feld(page)).toHaveCount(1);
			await expect(feld(page)).toHaveAccessibleDescription(HINWEIS);
			expect(await feld(page).evaluate((el) => (el as HTMLInputElement).required || el.getAttribute('aria-required') === 'true'), 'Pflicht ist signalisiert').toBe(true);
			await expect(fehler(page)).toHaveCount(0);
		});

		test('Ein leeres Feld meldet nach dem Verlassen den Fehler', async ({ page }) => {
			await oeffnen(page, v.url, feld(page));
			await fehlerzustand(page);
			await expect(fehler(page)).toHaveCount(1);
			await expect(fehler(page)).toContainText(PFLICHT);
			await expect(feld(page)).toHaveAttribute('aria-invalid', 'true');
			await expect(feld(page)).toHaveAccessibleDescription(new RegExp(PFLICHT.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
		});

		test('Die Eingabe hebt den Fehler auf und meldet den Wert', async ({ page }) => {
			await oeffnen(page, v.url, feld(page));
			await fehlerzustand(page);
			await expect(fehler(page)).toHaveCount(1);
			await feld(page).fill('Anna');
			await expect(fehler(page)).toHaveCount(0);
			await expect(feld(page)).not.toHaveAttribute('aria-invalid', 'true');
			await expect(feld(page)).toHaveValue('Anna');
			expect(await ereignisse(page)).toEqual([{ name: 'wert', detail: 'Anna' }]);
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await oeffnen(page, v.url, feld(page));
			await fokusSichtbar(page, [
				['Eingabefeld', feld(page)],
				['Eingabefeld im Fehler', feld(page)],
			]);
		});

		test('Keine axe-Funde (geladen, Fehler, nach der Eingabe)', async ({ page }) => {
			await oeffnen(page, v.url, feld(page));
			await axeSauber(page, 'geladen');
			await fehlerzustand(page);
			await axeSauber(page, 'Fehler');
			await feld(page).fill('Anna');
			await axeSauber(page, 'nach der Eingabe');
		});

		test('Alle Texte deutsch', async ({ page }) => {
			await oeffnen(page, v.url, feld(page));
			await fehlerzustand(page);
			await texteDeutsch(page);
		});

		test('Kein seitliches Scrollen bei 320 Pixeln', async ({ page }) => {
			await oeffnen(page, v.url, feld(page));
			await fehlerzustand(page);
			await keinSeitlichesScrollen(page);
		});

		test('Keine Konsolenfehler', async ({ page }) => {
			const konsolen = sammleFehler(page);
			await oeffnen(page, v.url, feld(page));
			await fehlerzustand(page);
			await feld(page).fill('Anna');
			await page.waitForTimeout(300);
			keineKonsolenfehler(konsolen);
		});
	});
}
