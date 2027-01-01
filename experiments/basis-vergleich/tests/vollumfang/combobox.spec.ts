import { expect, test, type Page } from '@playwright/test';
import { ereignisse, fokusSichtbar, je, methode, namen, setze } from './helfer';

const feld = (page: Page) => page.getByRole('combobox', { name: 'Stadt' });
const optionen = (page: Page) => page.getByRole('option').locator('visible=true');
const texte = (page: Page) => optionen(page).allTextContents().then((t) => t.map((s) => s.trim()));
/** Name der hervorgehobenen Option, über aria-activedescendant oder echten Fokus. */
const aktiv = (page: Page) =>
	page.evaluate(() => {
		let a = document.activeElement as HTMLElement | null;
		while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement as HTMLElement;
		const id = a?.getAttribute('aria-activedescendant');
		const el = id ? (a!.getRootNode() as Document).getElementById(id) : a?.getAttribute('role') === 'option' ? a : null;
		return el?.textContent?.trim() ?? '';
	});
/** Pfeiltaste; hält die Basis beim Umlauf im Eingabefeld (nach dem ARIA-Muster zulässig), folgt ein zweiter Druck. */
const pfeil = async (page: Page, taste: string) => {
	await page.keyboard.press(taste);
	await page.waitForTimeout(150);
	if (!(await aktiv(page))) await page.keyboard.press(taste);
};
const oeffne = async (page: Page) => {
	await feld(page).focus();
	await page.keyboard.press('ArrowDown');
	await expect(optionen(page)).not.toHaveCount(0);
	await page.waitForTimeout(150);
	// Das ARIA-Muster erlaubt beides: der erste Pfeildruck öffnet nur oder hebt gleich den ersten Vorschlag hervor.
	if (!(await aktiv(page))) await page.keyboard.press('ArrowDown');
};
/** Fokus ganz aus dem Baustein: Wie beim nativen Feld ist change spätestens dann fällig, nicht schon beim Wechsel auf einen Knopf im Feld. */
const verlasse = async (page: Page) => {
	await page.evaluate(() => document.body.insertAdjacentHTML('beforeend', '<button id="danach">danach</button>'));
	await page.locator('#danach').focus();
};
const details = async (page: Page, name: string) => (await ereignisse(page)).filter((e) => e.name === name).map((e) => e.detail);

je(
	'combobox',
	() => {
		test('Feld mit Name, Liste anfangs zu', async ({ page }) => {
			await expect(feld(page)).toHaveAttribute('aria-expanded', 'false');
			await expect(optionen(page)).toHaveCount(0);
		});

		test('Tippen filtert ohne Groß/klein, der einzige exakte Treffer schließt', async ({ page }) => {
			await feld(page).pressSequentially('re');
			await expect.poll(() => texte(page)).toEqual(['Bremen', 'Dresden']);
			await feld(page).fill('');
			await feld(page).pressSequentially('Berlin');
			await expect(optionen(page)).toHaveCount(0);
		});

		test('Pfeiltasten laufen um, Enter wählt und meldet', async ({ page }) => {
			await oeffne(page);
			await expect(feld(page)).toHaveAttribute('aria-expanded', 'true');
			await expect.poll(() => aktiv(page)).toBe('Berlin');
			await pfeil(page, 'ArrowUp');
			await expect.poll(() => aktiv(page)).toBe('Hamburg');
			await pfeil(page, 'ArrowDown');
			await expect.poll(() => aktiv(page)).toBe('Berlin');
			await pfeil(page, 'ArrowDown');
			await expect.poll(() => aktiv(page)).toBe('Bremen');
			await page.keyboard.press('Enter');
			await expect(feld(page)).toHaveValue('Bremen');
			await expect(optionen(page)).toHaveCount(0);
			await expect.poll(() => details(page, 'onChange')).toContain('Bremen');
			expect(await details(page, 'onInput')).toContain('Bremen');
		});

		test('Pos1 und Ende springen in der Liste', async ({ page }) => {
			await oeffne(page);
			await page.keyboard.press('End');
			await expect.poll(() => aktiv(page)).toBe('Hamburg');
			await page.keyboard.press('Home');
			await expect.poll(() => aktiv(page)).toBe('Berlin');
		});

		test('Escape schließt und lässt den Wert stehen', async ({ page }) => {
			await feld(page).pressSequentially('re');
			await expect(optionen(page)).toHaveCount(2);
			await page.keyboard.press('Escape');
			await expect(optionen(page)).toHaveCount(0);
			await expect(feld(page)).toHaveValue('re');
		});

		test('Knopf „Vorschläge anzeigen" öffnet, Klick wählt', async ({ page }) => {
			await page.getByRole('button', { name: 'Vorschläge anzeigen' }).click();
			await expect(optionen(page)).toHaveCount(4);
			await page.getByRole('option', { name: 'Dresden' }).click();
			await expect(feld(page)).toHaveValue('Dresden');
			await expect(optionen(page)).toHaveCount(0);
		});

		test('Freier Text bleibt stehen und ist der Wert', async ({ page }) => {
			await feld(page).pressSequentially('Jena');
			await verlasse(page);
			await page.waitForTimeout(200);
			await expect(feld(page)).toHaveValue('Jena');
			expect(await methode(page, 'getValue')).toBe('Jena');
			expect(await details(page, 'onChange')).toContain('Jena');
		});

		test('hasClearButton: „Auswahl entfernen" per Maus und Tastatur', async ({ page }) => {
			await setze(page, { value: 'Berlin' });
			await expect(feld(page)).toHaveValue('Berlin');
			const leeren = page.getByRole('button', { name: 'Auswahl entfernen' });
			await feld(page).focus();
			await page.keyboard.press('Tab');
			await expect(leeren).toBeFocused();
			await page.keyboard.press('Enter');
			await expect(feld(page)).toHaveValue('');
			await expect(feld(page)).toBeFocused();
			await verlasse(page);
			await expect.poll(() => details(page, 'onChange')).toContain('');
			await setze(page, { value: 'Bremen', hasClearButton: false });
			await expect(leeren).toHaveCount(0);
		});

		test('Nach Auswahl zeigt die Liste wieder alle Vorschläge', async ({ page }) => {
			await setze(page, { value: 'Berlin' });
			await oeffne(page);
			await expect(optionen(page)).toHaveCount(4);
		});

		test('disabled sperrt Feld und Knöpfe', async ({ page }) => {
			await setze(page, { value: 'Berlin', disabled: true });
			await expect(feld(page)).toBeDisabled();
			await expect(page.getByRole('button', { name: 'Auswahl entfernen' })).toHaveCount(0);
			await expect(page.getByRole('button', { name: 'Vorschläge anzeigen' })).toHaveCount(0);
		});

		test('hint, msg, required, name, placeholder', async ({ page }) => {
			await setze(page, { hint: 'Wohnort', msg: 'Pflichtangabe', touched: true, required: true, name: 'stadt', placeholder: 'z. B. Jena' });
			await expect(feld(page)).toHaveAccessibleDescription(/Pflichtangabe.*Wohnort/);
			await expect(feld(page)).toHaveAttribute('aria-invalid', 'true');
			await expect(feld(page)).toHaveAttribute('required', '');
			await expect(feld(page)).toHaveAttribute('name', 'stadt');
			await expect(feld(page)).toHaveAttribute('placeholder', 'z. B. Jena');
		});

		test('onFocus, onClick und onBlur nur am Rand des Bausteins', async ({ page }) => {
			await setze(page, { value: 'Berlin' });
			await feld(page).click();
			await page.keyboard.press('Tab');
			expect(await namen(page)).not.toContain('onBlur');
			await page.locator('h1').click();
			await expect.poll(async () => (await namen(page)).filter((n) => ['onFocus', 'onClick', 'onBlur'].includes(n))).toEqual(['onFocus', 'onClick', 'onBlur']);
		});

		test('hideLabel: Name bleibt', async ({ page }) => {
			await setze(page, { hideLabel: true, neu: 1 });
			await expect(feld(page)).toHaveCount(1);
		});

		test('focus und click als Methoden', async ({ page }) => {
			await methode(page, 'focus');
			await expect(feld(page)).toBeFocused();
			await methode(page, 'click');
			await expect.poll(() => namen(page)).toContain('onClick');
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await setze(page, { value: 'Berlin' });
			await fokusSichtbar(page, [
				['Feld', feld(page)],
				['Entfernen', page.getByRole('button', { name: 'Auswahl entfernen' })],
			]);
		});
	},
	{ value: 'Berlin', hint: 'Wohnort', required: true },
);
