import { expect, test, type Page } from '@playwright/test';
import { axeSauber, ereignisse, fuer, fokusSichtbar, keinSeitlichesScrollen, keineKonsolenfehler, oeffnen, sammleFehler, texteDeutsch } from './helfer';

const LABEL = 'Anträge';
const SPALTEN = ['Aktenzeichen', 'Antragsteller', 'Betrag'];
const NAMEN = ['Mühlenwerk GmbH', 'Stadtwerke Aurich', 'Bürgerhaus West e. V.', 'Grundschule Norderney', 'Hafenamt Emden'];
const ASC = ['Bürgerhaus West e. V.', 'Grundschule Norderney', 'Hafenamt Emden', 'Mühlenwerk GmbH', 'Stadtwerke Aurich'];
const KENNZEICHEN = ['FD-0142', 'FD-0058', 'FD-0201', 'FD-0117', 'FD-0189'];

const tabelle = (page: Page) => page.getByRole('table', { name: LABEL }).or(page.getByRole('grid', { name: LABEL }));
/** Sortierknopf je Variante: Fink und Lion setzen einen Knopf in die Kopfzelle, React Aria macht die Kopfzelle selbst zum Knopf. */
const knopf = (page: Page, spalte: string) =>
	tabelle(page)
		.getByRole('button', { name: spalte, exact: true })
		.or(tabelle(page).locator('th[data-allows-sorting]', { hasText: spalte }))
		.first();
/** Sortierklick mit Entlastungspause: Die Kopfzeile wird nach jeder Sortierung neu gerendert. */
async function sortiere(page: Page, spalte: string) {
	await knopf(page, spalte).click();
	await page.waitForTimeout(300);
}
const kopf = (page: Page, spalte: string) => tabelle(page).getByRole('columnheader', { name: new RegExp(spalte) });

/** Zelltexte je Datenzeile, unabhängig davon, ob eine Bibliothek td oder Rollen nutzt. Versteckte Zeilen (etwa KoliBris Ladezeile) sind keine Datenzeilen. */
const zellen = (page: Page) =>
	tabelle(page)
		.locator('tbody tr:not([aria-hidden="true"])')
		.evaluateAll((rows) => rows.map((row) => [...row.querySelectorAll('td, [role=cell], [role=gridcell]')].map((zelle) => zelle.textContent.trim())));

const spalte = (zeilen: string[][], index: number) => zeilen.map((zeile) => zeile[index]);

for (const v of fuer('table-stateful')) {
	test.describe(v.name, () => {
		test('Aufbau: Tabelle mit Beschriftung und Sortierknopf je Spalte', async ({ page }) => {
			await oeffnen(page, v.url, knopf(page, SPALTEN[0]));
			await expect(tabelle(page)).toHaveCount(1);
			for (const name of SPALTEN) {
				await expect(knopf(page, name)).toHaveCount(1);
				await expect(kopf(page, name)).toHaveAttribute('aria-sort', 'none');
			}
			expect(spalte(await zellen(page), 1)).toEqual(NAMEN);
		});

		test('Drei Klicks: aufsteigend, absteigend, unsortiert', async ({ page }) => {
			await oeffnen(page, v.url, knopf(page, SPALTEN[0]));
			await sortiere(page, 'Antragsteller');
			await expect(kopf(page, 'Antragsteller')).toHaveAttribute('aria-sort', 'ascending');
			expect(spalte(await zellen(page), 1)).toEqual(ASC);
			expect((await ereignisse(page)).at(-1)?.name).toBe('sort');

			await sortiere(page, 'Antragsteller');
			await expect(kopf(page, 'Antragsteller')).toHaveAttribute('aria-sort', 'descending');
			expect(spalte(await zellen(page), 1)).toEqual([...ASC].reverse());

			await sortiere(page, 'Antragsteller');
			await expect(kopf(page, 'Antragsteller')).toHaveAttribute('aria-sort', 'none');
			expect(spalte(await zellen(page), 1)).toEqual(NAMEN);
		});

		test('Eine andere Spalte setzt die vorige Sortierung zurück', async ({ page }) => {
			await oeffnen(page, v.url, knopf(page, SPALTEN[0]));
			await sortiere(page, 'Antragsteller');
			await sortiere(page, 'Betrag');
			await expect(kopf(page, 'Betrag')).toHaveAttribute('aria-sort', 'ascending');
			await expect(kopf(page, 'Antragsteller')).toHaveAttribute('aria-sort', 'none');
			expect(spalte(await zellen(page), 2).map(Number)).toEqual([7200, 12500, 23600, 48000, 91000]);
		});

		test('Tastatur: Enter und Leertaste am Sortierknopf', async ({ page }) => {
			await oeffnen(page, v.url, knopf(page, SPALTEN[0]));
			await knopf(page, 'Aktenzeichen').focus();
			await page.keyboard.press('Enter');
			await page.waitForTimeout(300);
			await expect(kopf(page, 'Aktenzeichen')).toHaveAttribute('aria-sort', 'ascending');
			expect(spalte(await zellen(page), 0)).toEqual([...KENNZEICHEN].sort());
			await page.keyboard.press('Space');
			await page.waitForTimeout(300);
			await expect(kopf(page, 'Aktenzeichen')).toHaveAttribute('aria-sort', 'descending');
			expect(spalte(await zellen(page), 0)).toEqual([...KENNZEICHEN].sort().reverse());
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await oeffnen(page, v.url, knopf(page, SPALTEN[0]));
			await fokusSichtbar(page, [['Sortierknopf', knopf(page, 'Antragsteller')]]);
		});

		test('Keine axe-Funde (nach zwei Sortierungen)', async ({ page }) => {
			await oeffnen(page, v.url, knopf(page, SPALTEN[0]));
			await axeSauber(page, 'geladen');
			await sortiere(page, 'Antragsteller');
			await sortiere(page, 'Betrag');
			await axeSauber(page, 'nach zwei Sortierungen');
		});

		test('Alle Texte deutsch', async ({ page }) => {
			await oeffnen(page, v.url, knopf(page, SPALTEN[0]));
			await sortiere(page, 'Antragsteller');
			await texteDeutsch(page);
		});

		test('Kein seitliches Scrollen bei 320 Pixeln', async ({ page }) => {
			await oeffnen(page, v.url, knopf(page, SPALTEN[0]));
			await sortiere(page, 'Antragsteller');
			await keinSeitlichesScrollen(page);
		});

		test('Keine Konsolenfehler', async ({ page }) => {
			const konsolen = sammleFehler(page);
			await oeffnen(page, v.url, knopf(page, SPALTEN[0]));
			await sortiere(page, 'Antragsteller');
			await sortiere(page, 'Betrag');
			keineKonsolenfehler(konsolen);
		});
	});
}
