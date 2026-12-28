import { expect, test, type Page } from '@playwright/test';
import { ereignisse, fokusSichtbar, je, setze } from './helfer';

const feld = (page: Page) => page.getByRole('combobox', { name: 'Städte' }).or(page.getByRole('textbox', { name: 'Städte' }));
const entfernen = (page: Page, v: string) => page.getByRole('button', { name: `${v} entfernen` });
const eingeben = async (page: Page, text: string, taste = 'Enter') => {
	await feld(page).fill(text);
	await feld(page).press(taste);
};
const status = (page: Page, text: string) => expect(page.getByRole('status').filter({ hasText: text })).toHaveCount(1);
const gemeldet = async (page: Page) => (await ereignisse(page)).filter((e) => e.name === 'finkChange').map((e) => e.detail);

je(
	'tag-input',
	() => {
		test('label, Standardhinweis und Vorschläge', async ({ page }) => {
			await expect(feld(page)).toHaveAccessibleDescription(/Mit Enter oder Komma übernehmen/);
			const vorschlaege = await feld(page).evaluate((el: HTMLInputElement) => [...(el.list?.options ?? [])].map((o) => o.value));
			expect(vorschlaege).toEqual(['Berlin', 'Bremen', 'Dresden']);
		});

		test('Enter übernimmt, meldet finkChange und sagt an', async ({ page }) => {
			await eingeben(page, 'Jena');
			await expect(entfernen(page, 'Jena')).toBeVisible();
			await expect(feld(page)).toHaveValue('');
			await expect(page.getByRole('list', { name: 'Ausgewählt für Städte' }).or(page.getByRole('grid', { name: 'Ausgewählt für Städte' }))).toHaveCount(1);
			await status(page, 'Jena hinzugefügt');
			expect(await gemeldet(page)).toEqual([['Jena']]);
		});

		test('Komma übernimmt, Schreibweise folgt dem Vorschlag', async ({ page }) => {
			await feld(page).pressSequentially('bremen,');
			await expect(entfernen(page, 'Bremen')).toBeVisible();
			await expect(feld(page)).toHaveValue('');
		});

		test('Auswahl aus der Vorschlagsliste übernimmt sofort', async ({ page }) => {
			// So meldet der Browser die Wahl aus der Datalist: ein input-Ereignis ohne Tastendruck.
			await feld(page).fill('');
			await feld(page).evaluate((el: HTMLInputElement) => {
				Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(el, 'Dresden');
				el.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
			});
			await expect(entfernen(page, 'Dresden')).toBeVisible();
		});

		test('Rücktaste im leeren Feld entfernt den letzten, Knopf entfernt einzeln', async ({ page }) => {
			await setze(page, { value: ['Berlin', 'Bremen', 'Dresden'] });
			await feld(page).focus();
			await page.keyboard.press('Backspace');
			await expect(entfernen(page, 'Dresden')).toHaveCount(0);
			await status(page, 'Dresden entfernt');
			await entfernen(page, 'Berlin').click();
			await expect(entfernen(page, 'Berlin')).toHaveCount(0);
			await expect(entfernen(page, 'Bremen')).toHaveCount(1);
			expect(await gemeldet(page)).toEqual([['Berlin', 'Bremen'], ['Bremen']]);
		});

		test('Doppelte werden abgelehnt, die Eingabe bleibt', async ({ page }) => {
			await eingeben(page, 'Jena');
			await eingeben(page, 'jena');
			await expect(page.getByText('jena ist bereits ausgewählt.')).toBeVisible();
			await expect(feld(page)).toHaveValue('jena');
			await expect(entfernen(page, 'Jena')).toHaveCount(1);
		});

		test('allowCustom false lehnt Unbekanntes ab', async ({ page }) => {
			await setze(page, { allowCustom: false });
			await eingeben(page, 'Jena');
			await expect(page.getByText('Jena steht nicht zur Auswahl.')).toBeVisible();
			await expect(feld(page)).toHaveAttribute('aria-invalid', 'true');
			await expect(entfernen(page, 'Jena')).toHaveCount(0);
		});

		test('max sperrt das Feld', async ({ page }) => {
			await setze(page, { max: 2 });
			await eingeben(page, 'Jena');
			await eingeben(page, 'Gera');
			await expect(feld(page)).toBeDisabled();
			await entfernen(page, 'Gera').click();
			await expect(feld(page)).toBeEnabled();
		});

		test('hint, placeholder, disabled', async ({ page }) => {
			await setze(page, { value: ['Berlin'], hint: 'Wohnorte', placeholder: 'Stadt', disabled: true });
			await expect(feld(page)).toBeDisabled();
			await expect(feld(page)).toHaveAccessibleDescription(/Wohnorte/);
			await expect(feld(page)).toHaveAttribute('placeholder', 'Stadt');
			await expect(entfernen(page, 'Berlin')).toBeDisabled();
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await setze(page, { value: ['Berlin'] });
			await fokusSichtbar(page, [
				['Feld', feld(page)],
				['Entfernen', entfernen(page, 'Berlin')],
			]);
		});
	},
	{ value: ['Berlin', 'Bremen'] },
);
