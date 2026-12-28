import { expect, test, type Page } from '@playwright/test';
import { ereignisse, fokusSichtbar, je, methode, namen, setze } from './helfer';

const dialog = (page: Page) => page.getByRole('dialog', { name: 'Antrag löschen' });
const oeffne = async (page: Page, name = 'openModal') => {
	await methode(page, name);
	await expect(dialog(page)).toBeVisible();
	await page.waitForTimeout(200);
};
const zu = (page: Page) => expect(dialog(page)).toBeHidden();
/** Knopf der Anwendung als Ausgangspunkt für den Fokus, und eine Seite, die scrollen kann. */
const anwendung = (page: Page) =>
	page.evaluate(() => {
		const knopf = Object.assign(document.createElement('button'), { textContent: 'Löschen' });
		const platz = document.createElement('div');
		platz.style.height = '3000px';
		document.querySelector('h1')!.after(knopf);
		document.body.append(platz);
	});
const gescrollt = async (page: Page) => {
	await page.evaluate(() => window.scrollTo(0, 0));
	await page.mouse.move(5, 300);
	await page.mouse.wheel(0, 500);
	await page.waitForTimeout(300);
	return page.evaluate(() => window.scrollY);
};

je(
	'dialog',
	() => {
		test('openModal öffnet modal mit Namen, closeModal schließt', async ({ page }) => {
			await zu(page);
			await oeffne(page);
			await expect(dialog(page)).toHaveAttribute('aria-modal', 'true');
			await expect(page.getByText('unwiderruflich')).toBeVisible();
			await methode(page, 'closeModal');
			await zu(page);
		});

		test('showModal und show(true) öffnen modal, show() nicht modal', async ({ page }) => {
			await oeffne(page, 'showModal');
			await methode(page, 'close');
			await zu(page);
			await oeffne(page, 'show');
			await expect(dialog(page)).not.toHaveAttribute('aria-modal', 'true');
			await methode(page, 'close');
			await zu(page);
		});

		test('Escape schließt, meldet onCancel, onClose und onToggle', async ({ page }) => {
			await anwendung(page);
			await page.getByRole('button', { name: 'Löschen' }).focus();
			await oeffne(page);
			await page.keyboard.press('Escape');
			await zu(page);
			await expect.poll(() => namen(page)).toEqual(expect.arrayContaining(['onCancel', 'onClose', 'onToggle']));
			expect((await ereignisse(page)).filter((e) => e.name === 'onToggle').map((e) => e.detail)).toEqual([true, false]);
			await expect(page.getByRole('button', { name: 'Löschen' })).toBeFocused();
		});

		test('Klick daneben schließt nicht', async ({ page }) => {
			await setze(page, { width: '300px' });
			await oeffne(page);
			await page.mouse.click(5, 5);
			await page.waitForTimeout(300);
			await expect(dialog(page)).toBeVisible();
		});

		test('Fokus bleibt im modalen Dialog', async ({ page }) => {
			await anwendung(page);
			await setze(page, { variant: 'card' });
			await oeffne(page);
			for (let i = 0; i < 4; i++) await page.keyboard.press('Tab');
			await expect(page.getByRole('button', { name: 'Löschen', includeHidden: true })).not.toBeFocused();
		});

		test('Modal sperrt das Scrollen, nicht modal nicht', async ({ page }) => {
			await anwendung(page);
			await setze(page, { width: '300px' });
			await oeffne(page);
			expect(await gescrollt(page)).toBe(0);
			await methode(page, 'close');
			await zu(page);
			await expect.poll(() => gescrollt(page)).toBeGreaterThan(0);
			await oeffne(page, 'show');
			expect(await gescrollt(page)).toBeGreaterThan(0);
		});

		test('variant card: Überschrift nach level, Schließen-Knopf', async ({ page }) => {
			await setze(page, { variant: 'card', level: 2 });
			await oeffne(page);
			await expect(page.getByRole('heading', { level: 2, name: 'Antrag löschen' })).toBeVisible();
			await page.getByRole('button', { name: 'Schließen' }).click();
			await zu(page);
			await expect.poll(() => namen(page)).toContain('onClose');
		});

		test('variant blank hat keinen Schließen-Knopf', async ({ page }) => {
			await oeffne(page);
			await expect(page.getByRole('button', { name: 'Schließen' })).toHaveCount(0);
		});

		test('width bestimmt die Breite', async ({ page }) => {
			await setze(page, { width: '320px' });
			await oeffne(page);
			// Gemessen am Absatz: die Fläche abzüglich Innenabstand und Rand.
			const absatz = page.getByText('unwiderruflich');
			await expect.poll(async () => (await absatz.boundingBox())!.width).toBeLessThanOrEqual(322);
			expect((await absatz.boundingBox())!.width).toBeGreaterThan(230);
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await setze(page, { variant: 'card' });
			await oeffne(page);
			// Ein zweites Ziel im Dialog, damit der Fokus den Knopf verlassen kann.
			await dialog(page).evaluate((el) => el.append(Object.assign(document.createElement('button'), { textContent: 'Weiter' })));
			await fokusSichtbar(page, [['Schließen', page.getByRole('button', { name: 'Schließen' })]], { anker: false });
		});
	},
	{ variant: 'card', level: 2 },
	'openModal',
);
