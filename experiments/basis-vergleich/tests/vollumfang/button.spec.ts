import { expect, test, type Page } from '@playwright/test';
import { ereignisse, fokusSichtbar, istKolibri, je, methode, namen, setze } from './helfer';

/** Oberkanten sichtbarer Tooltips: der Beschriftungstext außerhalb der verborgenen Beschriftung. */
const tooltip = (page: Page, text: string) =>
	page
		.getByText(text, { exact: true })
		.evaluateAll(
			(els) =>
				els.filter(
					(e) =>
						e.getBoundingClientRect().width > 2 &&
						getComputedStyle(e).visibility !== 'hidden' &&
						!e.closest('[class*="nurlesen"], .bt--ohne-label .bt-text, .kol-span__label--hide-label'),
				).length,
		);
const knopf = (page: Page, name: string | RegExp = /Speichern/) => page.getByRole('button', { name });

je(
	'button',
	(id) => {
		test('label ist Name, Typ button', async ({ page }) => {
			await expect(knopf(page)).toHaveAccessibleName('Speichern');
			await expect(knopf(page)).toHaveAttribute('type', 'button');
		});

		test('onClick mit value, onMouseDown', async ({ page }) => {
			await setze(page, { value: 'wert' });
			await knopf(page).click();
			expect(await namen(page)).toEqual(expect.arrayContaining(['onClick', 'onMouseDown']));
			expect((await ereignisse(page)).find((e) => e.name === 'onClick')?.detail).toBe('wert');
			expect(await methode(page, 'getValue')).toBe('wert');
		});

		test('Enter und Leertaste lösen aus', async ({ page }) => {
			await knopf(page).focus();
			await page.keyboard.press('Enter');
			await page.keyboard.press(' ');
			await expect.poll(async () => (await namen(page)).filter((n) => n === 'onClick').length).toBe(2);
		});

		test('disabled nimmt keine Klicks an', async ({ page }) => {
			await setze(page, { disabled: true });
			await expect(knopf(page)).toBeDisabled();
			await knopf(page).click({ force: true });
			expect(await namen(page)).not.toContain('onClick');
		});

		test('hideLabel: Name bleibt, Tooltip beim Fokus', async ({ page }) => {
			await setze(page, { hideLabel: true, icons: 'icon-x', neu: 1 });
			await expect(knopf(page)).toHaveAccessibleName('Speichern');
			await page.keyboard.press('Tab');
			await expect.poll(() => tooltip(page, 'Speichern'), { timeout: 3000 }).toBeGreaterThan(0);
		});

		test('ariaLabel nur, wenn es das Label enthält', async ({ page }) => {
			await setze(page, { ariaLabel: 'Speichern unter' });
			await expect(knopf(page)).toHaveAccessibleName('Speichern unter');
			await setze(page, { ariaLabel: 'Aktion 4' });
			await expect(knopf(page)).toHaveAccessibleName('Speichern');
		});

		test('ariaDescription, ariaExpanded, ariaControls, ariaSelected, role', async ({ page }) => {
			await setze(page, { ariaDescription: 'Legt die Datei ab', ariaExpanded: true, ariaControls: 'x' });
			await expect(knopf(page)).toHaveAccessibleDescription('Legt die Datei ab');
			await expect(knopf(page)).toHaveAttribute('aria-expanded', 'true');
			await setze(page, { role: 'tab', ariaSelected: true });
			await expect(page.getByRole('tab', { name: 'Speichern' })).toHaveAttribute('aria-selected', 'true');
		});

		test('shortKey und accessKey', async ({ page }) => {
			await setze(page, { shortKey: 's', accessKey: 'p' });
			await expect(knopf(page, /Speichern/)).toHaveAttribute('aria-keyshortcuts', 's');
			await expect(knopf(page, /Speichern/)).toHaveAttribute('accesskey', 'p');
			await expect(knopf(page, /Speichern/)).toHaveAccessibleName('Speichern');
		});

		test('type submit sendet das Formular, name am Knopf, höchstens ein onClick', async ({ page }) => {
			await page.evaluate(() => {
				const f = document.createElement('form');
				const app = document.querySelector('#app')!;
				document.body.append(f);
				f.append(app);
				f.addEventListener('submit', (e) => {
					e.preventDefault();
					(window as any).gesendet = true;
				});
			});
			await setze(page, { type: 'submit', name: 'aktion', value: 'a', neu: 1 });
			await expect(knopf(page)).toHaveAttribute('name', 'aktion');
			await knopf(page).click();
			await expect.poll(() => page.evaluate(() => !!(window as any).gesendet)).toBe(true);
			// Ein nativer Absende-Knopf meldet genau einen Klick (KoliBri ab 5.1.0-rc.2, ADR-021). Bis 5.1.0-rc.1 war die Vorgabe
			// „kein onClick“; die danach gebauten Nachbauten bleiben gültig.
			const klicks = (await namen(page)).filter((n) => n === 'onClick').length;
			if (istKolibri(id)) expect(klicks).toBe(1);
			else expect(klicks).toBeLessThanOrEqual(1);
		});

		test('type submit überträgt name und value', async ({ page }) => {
			await page.evaluate(() => {
				const f = document.createElement('form');
				const app = document.querySelector('#app')!;
				document.body.append(f);
				f.append(app);
				f.addEventListener('submit', (e) => {
					e.preventDefault();
					(window as any).daten = Object.fromEntries(new FormData(f, e.submitter));
				});
			});
			await setze(page, { type: 'submit', name: 'aktion', value: 'a', neu: 1 });
			await knopf(page).click();
			await expect.poll(() => page.evaluate(() => (window as any).daten)).toEqual({ aktion: 'a' });
		});

		test('icons und variant', async ({ page }) => {
			await setze(page, { icons: { left: 'icon-a', right: { icon: 'icon-b', label: 'Extern' } }, variant: 'primary' });
			await expect(page.locator('.icon-a')).toHaveCount(1);
			await expect(page.getByRole('img', { name: 'Extern' })).toHaveCount(1);
			await expect(page.locator('[class*="primary"]').first()).toBeAttached();
		});

		test('inline hebt die Mindestgröße von 44 Pixeln auf', async ({ page }) => {
			const hoehe = async () => (await knopf(page).boundingBox())!.height;
			expect(await hoehe()).toBeGreaterThanOrEqual(44);
			await setze(page, { inline: true });
			await expect.poll(hoehe).toBeLessThan(44);
		});

		test('Methoden focus und click', async ({ page }) => {
			await methode(page, 'focus');
			await expect(knopf(page)).toBeFocused();
			await methode(page, 'click');
			await expect.poll(async () => await namen(page)).toContain('onClick');
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await fokusSichtbar(page, [['Knopf', knopf(page)]]);
		});
	},
	{},
);
