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
const kasten = (page: Page) => page.getByRole('checkbox', { name: /Zustimmung/ });
/** Umschalten per Tastatur: je Basis liegt anderes über dem nativen Feld. */
const schalte = async (page: Page) => {
	await kasten(page).focus();
	await page.keyboard.press(' ');
};
const letzter = async (page: Page, name: string) => (await ereignisse(page)).filter((e) => e.name === name).at(-1)?.detail;

je(
	'input-checkbox',
	(id) => {
		test('label ist Name, nicht angehakt, getValue null', async ({ page }) => {
			await expect(kasten(page)).toHaveAccessibleName('Zustimmung');
			await expect(kasten(page)).not.toBeChecked();
			expect(await methode(page, 'getValue')).toBeNull();
			// Als eigenes Element lässt sich der Lion-Nachbau aushängen, ändern und wieder einhängen.
			if (id !== 'lion') return;
			await page.evaluate(() => {
				const el = window.feld as unknown as HTMLElement;
				const eltern = el.parentElement!;
				el.remove();
				window.setze({ checked: true });
				eltern.append(el);
			});
			await expect(kasten(page)).toBeChecked();
		});

		test('Leertaste schaltet, onInput und onChange mit Wert', async ({ page }) => {
			await setze(page, { value: 'ja' });
			await schalte(page);
			await expect(kasten(page)).toBeChecked();
			expect(await letzter(page, 'onInput')).toBe('ja');
			expect(await letzter(page, 'onChange')).toBe('ja');
			expect(await methode(page, 'getValue')).toBe('ja');
			await page.keyboard.press(' ');
			await expect(kasten(page)).not.toBeChecked();
			expect(await methode(page, 'getValue')).toBeNull();
			expect(await namen(page)).toContain('onKeyDown');
		});

		test('onClick beim Klick', async ({ page }) => {
			await page.getByText('Zustimmung', { exact: true }).click();
			await expect(kasten(page)).toBeChecked();
			expect((await namen(page)).filter((n) => n === 'onClick')).toHaveLength(1);
			expect(await page.evaluate(() => (window.ziele?.onClick as HTMLInputElement | null)?.type)).toBe('checkbox');
		});

		test('Enter sendet das Formular', async ({ page }) => {
			await page.evaluate(() => {
				const f = document.createElement('form');
				const app = document.querySelector('#app')!;
				document.body.append(f);
				f.append(app);
				f.addEventListener('submit', (e) => {
					e.preventDefault();
					(window as any).gesendet = ((window as any).gesendet ?? 0) + 1;
				});
			});
			await setze(page, { neu: 1 });
			await kasten(page).focus();
			await page.keyboard.press('Enter');
			await expect.poll(() => page.evaluate(() => (window as any).gesendet)).toBe(1);
			await expect(kasten(page)).not.toBeChecked();
			// Fängt die Anwendung die Taste ab, bleibt das Formular stehen.
			await page.evaluate(() => document.addEventListener('keydown', (e) => e.preventDefault()));
			await page.keyboard.press('Enter');
			await page.waitForTimeout(200);
			expect(await page.evaluate(() => (window as any).gesendet)).toBe(1);
		});

		test('Klick auf die Beschriftung schaltet', async ({ page }) => {
			await page.getByText('Zustimmung', { exact: true }).click();
			await expect(kasten(page)).toBeChecked();
		});

		test('checked von außen', async ({ page }) => {
			await setze(page, { checked: true });
			await expect(kasten(page)).toBeChecked();
			expect(await methode(page, 'getValue')).toBe(true);
		});

		test('indeterminate wird beim Umschalten aufgehoben', async ({ page }) => {
			await setze(page, { indeterminate: true });
			await expect(kasten(page)).toBeChecked({ indeterminate: true });
			await schalte(page);
			await expect(kasten(page)).toBeChecked();
		});

		test('onFocus und onBlur, danach berührt mit Meldung', async ({ page }) => {
			await setze(page, { msg: 'Bitte zustimmen' });
			await expect(page.getByText('Bitte zustimmen')).toHaveCount(0);
			await kasten(page).focus();
			await kasten(page).blur();
			expect(await namen(page)).toEqual(expect.arrayContaining(['onFocus', 'onBlur']));
			await expect(page.getByRole('alert').filter({ hasText: 'Bitte zustimmen' })).toHaveCount(1);
			await expect(kasten(page)).toHaveAttribute('aria-invalid', 'true');
		});

		test('touched, hint, hideMsg', async ({ page }) => {
			await setze(page, { touched: true, msg: { _description: 'Fehlt', _type: 'error' }, hint: 'Pflichtangabe' });
			await expect(kasten(page)).toHaveAccessibleDescription(/Fehlt.*Pflichtangabe/);
			await setze(page, { hideMsg: true });
			await expect(page.getByRole('alert')).toHaveCount(0);
		});

		test('disabled und required', async ({ page }) => {
			await setze(page, { required: true });
			await expect(kasten(page)).toHaveAttribute('required', '');
			expect(((await methode(page, 'getValidity')) as any).valueMissing).toBe(true);
			await setze(page, { disabled: true });
			await expect(kasten(page)).toBeDisabled();
		});

		test('hideLabel: Name bleibt, Tooltip beim Fokus', async ({ page }) => {
			await setze(page, { hideLabel: true, neu: 1 });
			await expect(kasten(page)).toHaveAccessibleName('Zustimmung');
			await page.keyboard.press('Tab');
			await expect.poll(() => tooltip(page, 'Zustimmung'), { timeout: 3000 }).toBeGreaterThan(0);
		});

		test('hideLabel nachträglich gesetzt: Tooltip beim Fokus', async ({ page }) => {
			await setze(page, { hideLabel: true });
			await page.keyboard.press('Tab');
			await expect.poll(() => tooltip(page, 'Zustimmung'), { timeout: 3000 }).toBeGreaterThan(0);
		});

		test('name, accessKey, shortKey, aria-Angaben', async ({ page }) => {
			await page.evaluate(() => document.body.insertAdjacentHTML('beforeend', '<div id="x">Ziel</div>'));
			await setze(page, { name: 'agb', accessKey: 'z', shortKey: 'k', ariaControls: 'x', ariaExpanded: false });
			await expect(kasten(page)).toHaveAttribute('name', 'agb');
			await expect(kasten(page)).toHaveAttribute('accesskey', 'z');
			await expect(kasten(page)).toHaveAttribute('aria-keyshortcuts', 'k');
			await expect(kasten(page)).toHaveAttribute('aria-expanded', 'false');
			// KoliBri verweist über ariaControlsElements aus dem Shadow DOM hinaus, die Nachbauten über das Attribut.
			expect(await kasten(page).evaluate((el: any) => el.ariaControlsElements?.[0]?.id ?? el.getAttribute('aria-controls'))).toBe('x');
			await expect(kasten(page)).toHaveAccessibleName('Zustimmung');
		});

		test('infoPopover öffnet und schließt', async ({ page }) => {
			await setze(page, { infoPopover: { _label: 'Mehr Informationen', _content: 'Einzelheiten' } });
			await page.getByRole('button', { name: 'Mehr Informationen' }).click();
			await expect(page.getByText('Einzelheiten')).toBeVisible();
			await page.keyboard.press('Escape');
			await expect(page.getByText('Einzelheiten')).toBeHidden();
		});

		test('infoPopover: Name des Kästchens bleibt', async ({ page }) => {
			await setze(page, { infoPopover: { _label: 'Mehr Informationen', _content: 'Einzelheiten' } });
			await expect(page.getByRole('button', { name: 'Mehr Informationen' })).toBeVisible();
			await expect(kasten(page)).toHaveAccessibleName('Zustimmung');
		});

		test('variant, labelAlign, icons', async ({ page }) => {
			await setze(page, { variant: 'switch', labelAlign: 'left', icons: { checked: 'icon-an', unchecked: 'icon-aus' } });
			await expect(page.locator('.icon-aus')).toHaveCount(1);
			await expect(page.locator('[class*="switch"]').first()).toBeAttached();
			// Gemessen am gezeichneten Zeichen: Das native Feld liegt je Basis unsichtbar an anderer Stelle.
			const links = async () => (await page.getByText('Zustimmung', { exact: true }).boundingBox())!.x < (await page.locator('.icon-aus').boundingBox())!.x;
			expect(await links()).toBe(true);
			await setze(page, { labelAlign: 'right' });
			await expect.poll(links).toBe(false);
			await schalte(page);
			await expect(page.locator('.icon-an')).toHaveCount(1);
		});

		test('syncValueBySelector überträgt den Wert', async ({ page }) => {
			test.fail(istKolibri(id), '[abweichung] KoliBri überträgt nur im experimentellen Modus.');
			await page.evaluate(() => document.body.insertAdjacentHTML('beforeend', '<input id="ziel" aria-label="Ziel">'));
			await setze(page, { value: 'ja', syncValueBySelector: '#ziel' });
			await schalte(page);
			await expect(page.locator('#ziel')).toHaveValue('ja');
			await setze(page, { value: 'nein' });
			await expect(page.locator('#ziel')).toHaveValue('nein');
		});

		test('Methode focus', async ({ page }) => {
			await methode(page, 'focus');
			await expect(kasten(page)).toBeFocused();
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await fokusSichtbar(page, [['Kästchen', kasten(page)]]);
		});
	},
	{},
);
