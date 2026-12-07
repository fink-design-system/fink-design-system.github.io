import { expect, test, type Locator, type Page } from '@playwright/test';
import { axeSauber, ereignisse, fuer, fokusSichtbar, keinSeitlichesScrollen, keineKonsolenfehler, oeffnen, ruhigerFokus, sammleFehler, texteDeutsch, tiefFokus } from './helfer';

const TITEL = 'Antrag zurückziehen?';
const TEXT = 'Der Antrag wird archiviert und kann nicht weiter bearbeitet werden.';

const dialog = (page: Page) => page.getByRole('dialog');
const ausloeser = (page: Page) => page.getByRole('button', { name: 'Antrag zurückziehen', exact: true });
const abbrechen = (page: Page) => page.getByRole('button', { name: 'Abbrechen', exact: true });
const bestaetigen = (page: Page) => page.getByRole('button', { name: 'Zurückziehen', exact: true });

/**
 * Der Fokus liegt im Dialog oder im Browser selbst (body): Das ist das Verhalten eines modalen nativen
 * <dialog>, dessen letzter Tab-Stopp erreicht ist. Nie darf er im Seiteninhalt außerhalb landen. Der Weg zum
 * Dialog führt über den zusammengesetzten Baum, also auch durch Shadow DOM und Slots.
 */
async function fokusGehtNichtHinaus(page: Page, offen: Locator) {
	return offen.evaluate((element) => {
		let el = document.activeElement as (HTMLElement & { shadowRoot?: ShadowRoot; activeElement?: Element | null }) | null;
		while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement as HTMLElement;
		if (!el || el === document.body) return true;
		let knoten: Element | null = el;
		while (knoten && knoten !== element) {
			if (knoten.assignedSlot) knoten = knoten.assignedSlot;
			else if (knoten.parentElement) knoten = knoten.parentElement;
			else {
				const wurzel = knoten.getRootNode();
				knoten = wurzel instanceof ShadowRoot ? wurzel.host : null;
			}
		}
		return knoten === element;
	});
}

/** Modal angekündigt oder die Umgebung tatsächlich entschärft — die Bibliotheken lösen das unterschiedlich. */
async function istModal(offen: Locator) {
	return offen.evaluate((element) => {
		if (element.getAttribute('aria-modal') === 'true') return true;
		return [...document.body.children].filter((knoten) => !knoten.contains(element)).every((knoten) => knoten.hasAttribute('inert') || knoten.getAttribute('aria-hidden') === 'true');
	});
}

for (const v of fuer('dialog')) {
	test.describe(v.name, () => {
		test('Öffnen: ein modaler, benannter Dialog mit dem Inhalt der Anwendung', async ({ page }) => {
			await oeffnen(page, v.url, ausloeser(page));
			await expect(dialog(page)).toHaveCount(0);
			await ausloeser(page).click();
			await expect(dialog(page)).toHaveCount(1);
			await expect(dialog(page)).toHaveAccessibleName(TITEL);
			expect(await istModal(dialog(page)), 'Dialog ist modal').toBe(true);
			await expect(page.getByText(TEXT)).toBeVisible();
			await expect(abbrechen(page)).toBeVisible();
			await expect(bestaetigen(page)).toBeVisible();
		});

		test('Der Fokus wandert beim Öffnen in den Dialog', async ({ page }) => {
			await oeffnen(page, v.url, ausloeser(page));
			await ausloeser(page).click();
			await expect(dialog(page)).toHaveCount(1);
			await ruhigerFokus(page);
			expect(await fokusGehtNichtHinaus(page, dialog(page)), 'Fokus nach dem Öffnen').toBe(true);
		});

		test('Die Tab-Taste führt nicht aus dem Dialog hinaus', async ({ page }) => {
			await oeffnen(page, v.url, ausloeser(page));
			await ausloeser(page).click();
			await expect(dialog(page)).toHaveCount(1);
			for (let i = 0; i < 4; i++) {
				await page.keyboard.press('Tab');
				await ruhigerFokus(page);
				expect(await fokusGehtNichtHinaus(page, dialog(page)), `Fokus nach Tab ${i + 1}`).toBe(true);
			}
		});

		test('Escape schließt den Dialog und gibt den Fokus zurück', async ({ page }) => {
			await oeffnen(page, v.url, ausloeser(page));
			await ausloeser(page).click();
			await expect(dialog(page)).toHaveCount(1);
			await page.keyboard.press('Escape');
			await expect(dialog(page)).toHaveCount(0);
			await expect.poll(() => tiefFokus(page)).toBe('Antrag zurückziehen');
			await expect.poll(() => ereignisse(page)).toEqual([{ name: 'dialog', detail: 'geschlossen' }]);
		});

		test('Ein Klick neben den Dialog schließt ihn nicht', async ({ page }) => {
			await oeffnen(page, v.url, ausloeser(page));
			await ausloeser(page).click();
			await expect(dialog(page)).toHaveCount(1);
			await page.mouse.click(5, 5);
			await page.waitForTimeout(300);
			await expect(dialog(page)).toHaveCount(1);
		});

		test('Abbrechen schließt den Dialog', async ({ page }) => {
			await oeffnen(page, v.url, ausloeser(page));
			await ausloeser(page).click();
			await abbrechen(page).click();
			await expect(dialog(page)).toHaveCount(0);
			await expect.poll(() => tiefFokus(page)).toBe('Antrag zurückziehen');
			await expect
				.poll(() => ereignisse(page).then((liste) => liste.map((ereignis) => ereignis.detail)))
				.toEqual(['geschlossen']);
		});

		test('Zurückziehen meldet die Auswahl und schließt den Dialog', async ({ page }) => {
			await oeffnen(page, v.url, ausloeser(page));
			await ausloeser(page).click();
			await bestaetigen(page).click();
			await expect(dialog(page)).toHaveCount(0);
			await expect.poll(() => ereignisse(page)).toEqual([
				{ name: 'dialog', detail: 'zurückgezogen' },
				{ name: 'dialog', detail: 'geschlossen' },
			]);
		});

		// Die Knöpfe gehören der Anwendung (bei Fink: kol-button, sonst der Prüfstand); geprüft wird hier die
		// Fläche des Dialogs im Hochkontrastmodus, nicht eigener Code einer Variante.
		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await oeffnen(page, v.url, ausloeser(page));
			await ausloeser(page).click();
			await expect(dialog(page)).toHaveCount(1);
			await fokusSichtbar(
				page,
				[
					['Abbrechen', abbrechen(page)],
					['Zurückziehen', bestaetigen(page)],
				],
				{ anker: false },
			);
		});

		test('Keine axe-Funde (geschlossen und offen)', async ({ page }) => {
			await oeffnen(page, v.url, ausloeser(page));
			await axeSauber(page, 'geschlossen');
			await ausloeser(page).click();
			await expect(dialog(page)).toHaveCount(1);
			await axeSauber(page, 'offen');
		});

		test('Alle Texte deutsch', async ({ page }) => {
			await oeffnen(page, v.url, ausloeser(page));
			await ausloeser(page).click();
			await expect(dialog(page)).toHaveCount(1);
			await texteDeutsch(page);
		});

		test('Kein seitliches Scrollen bei 320 Pixeln', async ({ page }) => {
			await oeffnen(page, v.url, ausloeser(page));
			await ausloeser(page).click();
			await expect(dialog(page)).toHaveCount(1);
			await keinSeitlichesScrollen(page);
		});

		test('Keine Konsolenfehler', async ({ page }) => {
			const konsolen = sammleFehler(page);
			await oeffnen(page, v.url, ausloeser(page));
			await ausloeser(page).click();
			await bestaetigen(page).click();
			await expect(dialog(page)).toHaveCount(0);
			keineKonsolenfehler(konsolen);
		});
	});
}
