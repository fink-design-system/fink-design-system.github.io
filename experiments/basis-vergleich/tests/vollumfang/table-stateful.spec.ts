import { expect, test, type Page } from '@playwright/test';
import { ereignisse, fokusSichtbar, je, methode, namen, setze } from './helfer';

/** Namen in der Reihenfolge der Zeilen. */
const reihe = (page: Page) =>
	page
		.locator('tbody tr:visible')
		.allTextContents()
		.then((t) => t.map((z) => ['Anna', 'Berta', 'Carl', 'Dora', 'Emil'].find((n) => z.includes(n)) ?? '').filter(Boolean).join(' '));
const erwarte = (page: Page, namen_: string) => expect.poll(() => reihe(page)).toBe(namen_);
const kopf = (page: Page, name: string) => page.getByRole('columnheader', { name: new RegExp(`^${name}`) }).first();
/** Sortierziel: der Knopf im Kopf oder, ohne Knopf, der Kopf selbst. */
const sortiere = async (page: Page, name: string) => {
	const knopf = kopf(page, name).getByRole('button');
	await ((await knopf.count()) ? knopf : kopf(page, name)).click();
};
// React Aria hängt den Zeilenkopf an den Namen an („Anna auswählen Anna“).
const feld = (page: Page, name: string) => page.getByRole('checkbox', { name: new RegExp(`^${name}( \\S+)?$`) });
/** Umschalten per Tastatur: die Felder sind je Basis verdeckt oder von Tooltips überlagert. */
const schalte = async (ziel: ReturnType<typeof feld>) => {
	await ziel.focus();
	await ziel.press(' ');
};
const WAHL = { keyPropertyName: 'id' };
const SEITEN = { _page: 1, _pageSize: 2, _pageSizeOptions: [2, 4] };
const dialog = (page: Page) => page.getByRole('dialog', { name: 'Tabellenkonfiguration' });
const einstellungen = async (page: Page) => {
	await page.getByRole('button', { name: 'Tabellenkonfiguration' }).click();
	await expect(dialog(page)).toBeVisible();
};
const uebernehmen = (page: Page) => dialog(page).getByRole('button', { name: 'Übernehmen' }).click();
const spalten = (page: Page) => page.getByRole('columnheader').allTextContents().then((t) => t.map((s) => ['Name', 'Ort', 'Betrag'].find((n) => s.includes(n)) ?? '').filter(Boolean).join(' '));

je(
	'table-stateful',
	() => {
		test('label benennt die Tabelle, Daten in Reihenfolge', async ({ page }) => {
			await expect(page.getByRole('table', { name: 'Anträge' }).or(page.getByRole('grid', { name: 'Anträge' }))).toHaveCount(1);
			await erwarte(page, 'Dora Anna Carl Berta');
		});

		test('Sortierzyklus auf, ab, unsortiert mit aria-sort und onSortChange', async ({ page }) => {
			await sortiere(page, 'Name');
			await erwarte(page, 'Anna Berta Carl Dora');
			await expect(kopf(page, 'Name')).toHaveAttribute('aria-sort', 'ascending');
			await sortiere(page, 'Name');
			await erwarte(page, 'Dora Carl Berta Anna');
			await expect(kopf(page, 'Name')).toHaveAttribute('aria-sort', 'descending');
			await sortiere(page, 'Name');
			await erwarte(page, 'Dora Anna Carl Berta');
			expect(await namen(page)).toContain('onSortChange');
		});

		test('ohne allowMultiSort ersetzt eine neue Spalte, mit ihm gilt die Priorität', async ({ page }) => {
			await sortiere(page, 'Name');
			await sortiere(page, 'Betrag');
			await erwarte(page, 'Anna Berta Dora Carl');
			await expect(kopf(page, 'Name')).not.toHaveAttribute('aria-sort', 'ascending');
			await setze(page, { allowMultiSort: true, neu: 1 });
			await page.waitForTimeout(700);
			await sortiere(page, 'Name');
			await sortiere(page, 'Betrag');
			await erwarte(page, 'Anna Berta Carl Dora');
			await expect(kopf(page, 'Betrag')).toContainText('2');
		});

		test('Sortierung bleibt bei neuen headers und data erhalten; resetSort', async ({ page }) => {
			await sortiere(page, 'Name');
			await setze(page, { headers: { horizontal: [[{ key: 'name', label: 'Name' }, { key: 'ort', label: 'Ort' }, { key: 'betrag', label: 'Betrag' }]] } });
			await erwarte(page, 'Anna Berta Carl Dora');
			await setze(page, { data: [{ id: '5', name: 'Emil', ort: 'Jever', betrag: 1 }, { id: '2', name: 'Anna', ort: 'Leer', betrag: 100 }] });
			await erwarte(page, 'Anna Emil');
			await methode(page, 'resetSort');
			await erwarte(page, 'Emil Anna');
		});

		test('selection: Zeilen, alle, getSelection, onSelectionChange', async ({ page }) => {
			await setze(page, { selection: WAHL });
			await schalte(feld(page, 'Anna auswählen'));
			expect(((await methode(page, 'getSelection')) as any[]).map((z) => z.name)).toEqual(['Anna']);
			await expect(feld(page, 'Alle auswählen bei teilweiser Auswahl')).toHaveCount(1);
			await schalte(feld(page, 'Alle auswählen bei teilweiser Auswahl'));
			await expect(feld(page, 'Alle abwählen')).toBeChecked();
			expect(((await methode(page, 'getSelection')) as any[]).length).toBe(4);
			await schalte(feld(page, 'Alle abwählen'));
			await expect(feld(page, 'Alle auswählen')).toHaveCount(1);
			expect(await namen(page)).toContain('onSelectionChange');
		});

		test('selection: vorgewählt, gesperrt, Einfachauswahl', async ({ page }) => {
			await setze(page, { selection: { ...WAHL, selectedKeys: ['3'], disabledKeys: ['2'] } });
			await expect(feld(page, 'Carl auswählen')).toBeChecked();
			await expect(feld(page, 'Anna auswählen')).toBeDisabled();
			await setze(page, { selection: { ...WAHL, multiple: false }, neu: 1 });
			await schalte(page.getByRole('radio', { name: /^Anna auswählen/ }));
			await schalte(page.getByRole('radio', { name: /^Carl auswählen/ }));
			expect(((await methode(page, 'getSelection')) as any[]).map((z) => z.name)).toEqual(['Carl']);
		});

		test('Pfeiltasten wandern zwischen den Auswahlfeldern', async ({ page }) => {
			await setze(page, { selection: WAHL });
			await feld(page, 'Dora auswählen').focus();
			await page.keyboard.press('ArrowDown');
			await expect(feld(page, 'Anna auswählen')).toBeFocused();
		});

		test('pagination: Seiten, Seitengröße, Rückruf, Auswahl bleibt', async ({ page }) => {
			await setze(page, { pagination: SEITEN, selection: WAHL, neu: 1 });
			await erwarte(page, 'Dora Anna');
			await expect(page.getByRole('navigation', { name: 'Paginierung für die Tabelle Anträge (unten)' })).toHaveCount(1);
			await schalte(feld(page, 'Anna auswählen'));
			await page.getByRole('button', { name: 'Eine Seite weiter' }).click();
			await erwarte(page, 'Carl Berta');
			await expect.poll(async () => (await ereignisse(page)).filter((e) => e.name === 'seite').map((e) => e.detail)).toContain(2);
			expect(((await methode(page, 'getSelection')) as any[]).map((z) => z.name)).toEqual(['Anna']);
			await page.getByRole('combobox', { name: 'Einträge pro Seite' }).selectOption('4');
			await erwarte(page, 'Dora Anna Carl Berta');
		});

		test('paginationPosition', async ({ page }) => {
			await setze(page, { pagination: SEITEN, paginationPosition: 'both' });
			await expect(page.getByRole('navigation')).toHaveCount(2);
			await setze(page, { paginationPosition: 'top' });
			await expect(page.getByRole('navigation', { name: /\(oben\)/ })).toHaveCount(1);
			await expect(page.getByRole('navigation')).toHaveCount(1);
		});

		test('dataFoot als Fußzeile', async ({ page }) => {
			await setze(page, { dataFoot: [{ name: 'Summe', betrag: 1000 }] });
			await expect(page.locator('tfoot')).toContainText('1000');
		});

		test('loading: Ansage und aria-busy; leere Daten', async ({ page }) => {
			await setze(page, { loading: true });
			const ansage = (text: string) => page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: text });
			await expect(ansage('Daten für Tabelle Anträge werden geladen.')).toHaveCount(1);
			await expect(page.locator('[aria-busy="true"]')).not.toHaveCount(0);
			await setze(page, { loading: false, data: [] });
			await expect(ansage('wurden geladen.')).toHaveCount(1);
			await expect(page.getByText('Es sind keine Einträge vorhanden.')).toBeVisible();
		});

		test('ariaLabelledby übernimmt den Namen', async ({ page }) => {
			await page.evaluate(() => document.querySelector('h1')!.setAttribute('id', 'ueberschrift'));
			await setze(page, { ariaLabelledby: 'ueberschrift', neu: 1 });
			await expect(page.getByRole('table', { name: 'Baustein' }).or(page.getByRole('grid', { name: 'Baustein' }))).toHaveCount(1);
		});

		test('fixedCols hält die erste Spalte beim Rollen', async ({ page }) => {
			await page.setViewportSize({ width: 320, height: 700 });
			await setze(page, { fixedCols: [1, 0], headers: { horizontal: [[{ key: 'name', label: 'Name', width: 200 }, { key: 'ort', label: 'Ort', width: 300 }, { key: 'betrag', label: 'Betrag', width: 300 }]] }, neu: 1 });
			await expect.poll(() => kopf(page, 'Name').evaluate((el) => getComputedStyle(el).position)).toBe('sticky');
		});

		test('hasSettingsMenu: Spalte ausblenden, bleibt beim Sortieren', async ({ page }) => {
			await setze(page, { hasSettingsMenu: true });
			await einstellungen(page);
			await dialog(page).getByRole('checkbox', { name: 'Spalte "Ort" ausblenden.' }).click();
			await uebernehmen(page);
			await expect.poll(() => spalten(page)).toBe('Name Betrag');
			await sortiere(page, 'Name');
			await expect.poll(() => spalten(page)).toBe('Name Betrag');
		});

		test('Einstellungen: verschieben, Breite, abbrechen, alles ausblenden', async ({ page }) => {
			await setze(page, { hasSettingsMenu: true });
			await einstellungen(page);
			await dialog(page).getByRole('button', { name: 'Spalte "Ort" nach oben verschieben.' }).click();
			await dialog(page).getByRole('spinbutton', { name: 'Breite von Spalte "Ort" in Pixel.' }).fill('250');
			await uebernehmen(page);
			await expect.poll(() => spalten(page)).toBe('Ort Name Betrag');
			await expect.poll(async () => (await kopf(page, 'Ort').boundingBox())!.width).toBeGreaterThanOrEqual(250);
			await einstellungen(page);
			for (const s of ['Ort', 'Name', 'Betrag']) await dialog(page).getByRole('checkbox', { name: `Spalte "${s}" ausblenden.` }).click();
			await uebernehmen(page);
			await expect(page.getByText('Mindestens eine Spalte muss sichtbar sein.')).toBeVisible();
			await dialog(page).getByRole('button', { name: 'Abbrechen' }).click();
			await expect(dialog(page)).toBeHidden();
			await expect.poll(() => spalten(page)).toBe('Ort Name Betrag');
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await setze(page, { selection: WAHL, hasSettingsMenu: true });
			await fokusSichtbar(page, [
				['Auswahl', feld(page, 'Dora auswählen')],
				['Einstellungen', page.getByRole('button', { name: 'Tabellenkonfiguration' })],
			]);
		});
	},
	{ selection: WAHL, pagination: SEITEN, hasSettingsMenu: true },
);
