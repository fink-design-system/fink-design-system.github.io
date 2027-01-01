import { expect, test, type Page } from '@playwright/test';
import { axeSauber, ereignisse, fokusSichtbar, keinSeitlichesScrollen, keineKonsolenfehler, sammleFehler, texteDeutsch } from '../stichprobe/helfer';

/** Voller Umfang von kol-input-text 5.0.0: je Eigenschaft und Methode eine Prüfung, für alle Basen dieselbe. */
const VARIANTEN = [
	['fink', 'Fink'],
	['kolibri', 'KoliBri'],
	['react-aria', 'React Aria'],
	['lion', 'Lion'],
	['ark', 'Ark UI'],
	['base-ui', 'Base UI'],
] as const;

const setze = (page: Page, p: Record<string, unknown>) => page.evaluate((werte) => window.setze(werte), p);
const methode = (page: Page, name: string, ...args: unknown[]) => page.evaluate(async ([n, a]) => (window.feld as any)[n as string](...(a as unknown[])), [name, args] as const);
const feld = (page: Page) => page.locator('input:not([type="hidden"])').first();
const namen = async (page: Page) => (await ereignisse(page)).map((e) => e.name);
/** Oberkanten der sichtbaren Tooltips: der Beschriftungstext außerhalb der (verborgenen) Beschriftung. */
const tooltips = (page: Page) =>
	page
		.getByText('Vorname', { exact: true })
		.evaluateAll((els) =>
			els
				.filter((e) => e.getBoundingClientRect().width > 2 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[class*="nurlesen"], [class*="ohne-label"] label, [class*="ohne-label"] [slot="label"], label[hidden]'))
				.map((e) => e.getBoundingClientRect().y),
		);
const alarm = (page: Page, text: string) => page.getByRole('alert').filter({ hasText: text });

for (const [id, name] of VARIANTEN) {
	test.describe(name, () => {
		let konsole: string[];
		test.beforeEach(async ({ page }) => {
			konsole = sammleFehler(page);
			await page.goto(`/vollumfang/input-text-${id}.html`);
			await feld(page).waitFor();
			await page.waitForTimeout(300);
		});

		test('label und hint benennen und beschreiben das Feld', async ({ page }) => {
			await setze(page, { hint: 'Ohne Abkürzungen.' });
			await expect(feld(page)).toHaveAccessibleName('Vorname');
			await expect(feld(page)).toHaveAccessibleDescription('Ohne Abkürzungen.');
		});

		test('label mit Sprachabschnitten', async ({ page }) => {
			await setze(page, { label: [{ text: 'Ihr ' }, { text: 'Nickname', lang: 'en' }] });
			await expect(feld(page)).toHaveAccessibleName(/Ihr\s+Nickname/);
			await expect(page.locator('[lang="en"]').filter({ hasText: 'Nickname' })).toBeVisible();
		});

		test('leeres label übernimmt den freien Inhalt', async ({ page }) => {
			await setze(page, { label: '', expert: 'Eigene Beschriftung' });
			await expect(feld(page)).toHaveAccessibleName('Eigene Beschriftung');
		});

		test('type, name, placeholder, pattern, autoComplete, spellCheck landen am Feld', async ({ page }) => {
			await expect(feld(page)).toHaveAttribute('autocomplete', 'off');
			await setze(page, { type: 'tel', name: 'telefon', placeholder: 'z. B. 030', pattern: '[0-9]+', autoComplete: 'tel', spellCheck: false });
			for (const [a, w] of Object.entries({ type: 'tel', name: 'telefon', placeholder: 'z. B. 030', pattern: '[0-9]+', autocomplete: 'tel', spellcheck: 'false' })) await expect(feld(page)).toHaveAttribute(a, w);
		});

		test('disabled, readOnly, required', async ({ page }) => {
			await setze(page, { disabled: true });
			await expect(feld(page)).toBeDisabled();
			await setze(page, { disabled: false, readOnly: true, required: true });
			await expect(feld(page)).toBeEnabled();
			await expect(feld(page)).not.toBeEditable();
			await expect(page.getByText('(schreibgeschützt)')).toBeVisible();
			expect(await feld(page).evaluate((el: HTMLInputElement) => el.required)).toBe(true);
		});

		test('accessKey und shortKey', async ({ page }) => {
			await setze(page, { accessKey: 'V' });
			await expect(feld(page)).toHaveAttribute('accesskey', 'V');
			await setze(page, { accessKey: undefined, shortKey: 'r' });
			await expect(feld(page)).toHaveAttribute('aria-keyshortcuts', 'r');
			await expect(page.locator('u, kbd').filter({ hasText: /^r$/i }).first()).toBeVisible();
		});

		test('ariaDetails verweist auf vorhandene Elemente', async ({ page }) => {
			await setze(page, { ariaDetails: 'einzelheiten fehlt' });
			const verweise = () => feld(page).evaluate((el: any) => el.ariaDetailsElements?.map((e: Element) => e.textContent) ?? el.getAttribute('aria-details')?.split(' ').map((i: string) => document.getElementById(i)?.textContent) ?? []);
			await expect.poll(verweise).toEqual(['Einzelheiten zum Feld']);
		});

		test('hideLabel: Name bleibt, Tooltip bei Fokus, Escape schließt', async ({ page }) => {
			await setze(page, { hideLabel: true, neu: 1 });
			await expect(feld(page)).toHaveAccessibleName('Vorname');
			const sichtbar = async () => (await tooltips(page)).length;
			expect(await sichtbar()).toBe(0);
			await page.keyboard.press('Tab');
			await expect.poll(sichtbar, { timeout: 3000 }).toBe(1);
			await page.keyboard.press('Escape');
			await expect.poll(sichtbar, { timeout: 3000 }).toBe(0);
		});

		test('hideLabel nachträglich gesetzt: Tooltip bei Fokus', async ({ page }) => {
			await setze(page, { hideLabel: true });
			await page.keyboard.press('Tab');
			await expect.poll(async () => (await tooltips(page)).length, { timeout: 3000 }).toBe(1);
		});

		test('tooltipAlign setzt den Tooltip auf die gewählte Seite', async ({ page }) => {
			await setze(page, { hideLabel: true, tooltipAlign: 'bottom', neu: 1 });
			await page.keyboard.press('Tab');
			await expect.poll(async () => (await tooltips(page)).length, { timeout: 3000 }).toBe(1);
			await page.waitForTimeout(500);
			expect((await tooltips(page))[0]).toBeGreaterThan((await feld(page).boundingBox())!.y + 30);
		});

		test('msg erscheint erst nach „touched“, als Alarm außerhalb des Fokus', async ({ page }) => {
			await setze(page, { msg: { _type: 'error', _description: 'Bitte prüfen.' } });
			await expect(page.getByText('Bitte prüfen.')).toHaveCount(0);
			await feld(page).click();
			await page.locator('h1').click();
			await expect(alarm(page, 'Bitte prüfen.')).toHaveCount(1);
			await expect(alarm(page, 'in Feld Vorname')).toHaveCount(1);
			await expect(feld(page)).toHaveAttribute('aria-invalid', 'true');
			await expect(feld(page)).toHaveAccessibleDescription(/Bitte prüfen/);
			await feld(page).focus();
			await expect(page.getByRole('alert').filter({ hasText: 'Bitte prüfen.' })).toHaveCount(0);
		});

		test('msg-Arten ohne aria-invalid, _alert erzwingt den Alarm', async ({ page }) => {
			await setze(page, { touched: true, msg: { _type: 'success', _description: 'Passt.', _alert: true } });
			await expect(alarm(page, 'Passt.')).toHaveCount(1);
			await expect(feld(page)).not.toHaveAttribute('aria-invalid', 'true');
		});

		test('hideMsg: unsichtbar, ohne Alarm, weiter in der Beschreibung', async ({ page }) => {
			await setze(page, { touched: true, hideMsg: true, msg: 'Nur für Vorleseprogramme.' });
			await expect(feld(page)).toHaveAccessibleDescription(/Nur für Vorleseprogramme/);
			await expect(page.getByRole('alert')).toHaveCount(0);
			expect((await page.getByText('Nur für Vorleseprogramme.').boundingBox())?.width ?? 0).toBeLessThanOrEqual(400);
			expect(await page.getByText('Nur für Vorleseprogramme.').evaluate((el) => !!el.closest('.visually-hidden, .tf-nurlesen'))).toBe(true);
		});

		test('value, onInput, onChange, getValue', async ({ page }) => {
			await setze(page, { value: 'Anna' });
			await expect(feld(page)).toHaveValue('Anna');
			await feld(page).fill('Berta');
			await page.locator('h1').click();
			expect((await ereignisse(page)).filter((e) => ['input', 'change'].includes(e.name))).toEqual([
				{ name: 'input', detail: 'Berta' },
				{ name: 'change', detail: 'Berta' },
			]);
			expect(await methode(page, 'getValue')).toBe('Berta');
		});

		test('onFocus, onClick, onKeyDown, onBlur; Verlassen setzt „touched“', async ({ page }) => {
			await setze(page, { msg: 'Pflicht.' });
			await feld(page).click();
			await page.keyboard.press('a');
			await page.locator('h1').click();
			const n = await namen(page);
			for (const erwartet of ['focus', 'click', 'keydown', 'blur']) expect(n.filter((x) => x === erwartet)).toHaveLength(1);
			await expect(page.getByText('Pflicht.')).toBeVisible();
		});

		test('Enter sendet das Formular', async ({ page }) => {
			await feld(page).fill('Anna');
			await feld(page).press('Enter');
			await expect.poll(() => namen(page)).toContain('submit');
		});

		test('maxLength hart: begrenzt und kündigt die Grenze an', async ({ page }) => {
			await setze(page, { maxLength: 5 });
			await expect(feld(page)).toHaveAccessibleDescription('Es können bis zu 5 Zeichen eingegeben werden.');
			await feld(page).pressSequentially('abcdefg');
			await expect(feld(page)).toHaveValue('abcde');
		});

		test('hasCounter: sichtbare Zahl und verzögerte Ansage', async ({ page }) => {
			await setze(page, { hasCounter: true, maxLength: 5 });
			await feld(page).fill('abcde');
			await expect(page.getByText('5/5 Zeichen')).toBeVisible();
			await expect(page.locator('[aria-live="polite"]').filter({ hasText: '5 von 5 Zeichen Zeichenlimit erreicht!' })).toHaveCount(1, { timeout: 3000 });
		});

		test('maxLengthBehavior soft: begrenzt nicht, meldet zu viel', async ({ page }) => {
			await setze(page, { hasCounter: true, maxLength: 3, maxLengthBehavior: 'soft' });
			await feld(page).fill('abcde');
			await expect(feld(page)).toHaveValue('abcde');
			await expect(page.getByText('Es sind 2 Zeichen zu viel.').first()).toBeVisible();
		});

		test('type search: Löschknopf leert, meldet und hält den Fokus', async ({ page }) => {
			await setze(page, { type: 'search' });
			const knopf = page.getByRole('button', { name: 'Suche löschen' });
			await expect(knopf).toHaveCount(0);
			await feld(page).fill('abc');
			await knopf.click();
			await expect(feld(page)).toHaveValue('');
			await expect(feld(page)).toBeFocused();
			// Wie beim nativen Suchfeld: Das Leeren kommt als input. Ein change ist nicht nötig, weil der Wert wieder der zuletzt
			// übernommene ist; meldet eine Basis trotzdem eines, muss es den leeren Wert tragen.
			const alle = await ereignisse(page);
			expect(alle.filter((e) => e.name === 'input').at(-1)).toEqual({ name: 'input', detail: '' });
			expect(alle.filter((e) => e.name === 'change').at(-1)?.detail ?? '').toBe('');
		});

		test('icons links und rechts mit Beschriftung', async ({ page }) => {
			await setze(page, { icons: { left: { icon: 'kolicon-eye', label: 'Links' }, right: { icon: 'kolicon-cross', label: 'Rechts' } } });
			await expect(page.getByRole('img', { name: 'Links' })).toHaveCount(1);
			await expect(page.getByRole('img', { name: 'Rechts' })).toHaveCount(1);
		});

		test('onBlur auch beim Verlassen von einem Knopf des Bausteins aus', async ({ page }) => {
			await setze(page, { smartButton: { _label: 'Nachschlagen', _icons: 'kolicon-eye' } });
			await page.evaluate(() => document.body.insertAdjacentHTML('beforeend', '<button id="danach">danach</button>'));
			await page.getByRole('textbox').focus();
			// Erst auf den Knopf im Feld, dann aus dem Feld hinaus zum nächsten Ziel (public-ui/kolibri#12068).
			await page.keyboard.press('Tab');
			await page.keyboard.press('Tab');
			await expect.poll(async () => (await ereignisse(page)).filter((e) => e.name === 'blur').length).toBe(1);
		});

		test('smartButton im Feld löst aus', async ({ page }) => {
			await setze(page, { smartButton: { _label: 'Nachschlagen', _icons: 'kolicon-eye' } });
			await page.getByRole('button', { name: 'Nachschlagen' }).click();
			expect(await namen(page)).toContain('zusatz');
		});

		test('infoPopover öffnet und schließt', async ({ page }) => {
			await setze(page, { infoPopover: { _label: 'Info', _content: 'Ich bin ein Hinweis.' } });
			const knopf = page.getByRole('button', { name: 'Info' });
			await knopf.click();
			await expect(page.getByText('Ich bin ein Hinweis.')).toBeVisible();
			await page.keyboard.press('Escape');
			await expect(page.getByText('Ich bin ein Hinweis.')).toBeHidden();
		});

		test('infoPopover: Name des Felds bleibt', async ({ page }) => {
			await setze(page, { infoPopover: { _label: 'Info', _content: 'Ich bin ein Hinweis.' } });
			await expect(page.getByRole('button', { name: 'Info' })).toBeVisible();
			await expect(feld(page)).toHaveAccessibleName('Vorname');
		});

		test('suggestions als Vorschlagsliste des Browsers', async ({ page }) => {
			await setze(page, { suggestions: ['Anna', 'Berta'] });
			await expect.poll(() => feld(page).evaluate((el: HTMLInputElement) => [...(el.list?.options ?? [])].map((o) => o.value))).toEqual(['Anna', 'Berta']);
		});

		test('variant wird als Klasse weitergegeben', async ({ page }) => {
			await setze(page, { variant: 'kompakt' });
			await expect(page.locator('[class*="kompakt"]').first()).toBeAttached();
		});

		test('getValidity', async ({ page }) => {
			await setze(page, { pattern: '[0-9]{5}', value: 'abc' });
			expect(await methode(page, 'getValidity')).toMatchObject({ patternMismatch: true, valid: false });
		});

		test('focus und click', async ({ page }) => {
			await methode(page, 'focus');
			await expect(feld(page)).toBeFocused();
			await methode(page, 'click');
			await expect.poll(() => namen(page)).toContain('click');
		});

		test('Auswahl und Textersetzung', async ({ page }) => {
			await setze(page, { value: 'Hallo Welt' });
			await methode(page, 'setSelectionRange', 2, 5);
			expect([await methode(page, 'selectionStart'), await methode(page, 'selectionEnd')]).toEqual([2, 5]);
			await methode(page, 'setSelectionStart', 4);
			expect([await methode(page, 'selectionStart'), await methode(page, 'selectionEnd')]).toEqual([4, 4]);
			await methode(page, 'setRangeText', 'Moin', 0, 5);
			expect(await methode(page, 'getValue')).toBe('Moin Welt');
		});

		const ALLES = { label: 'Vorname', hint: 'Ohne Abkürzungen.', required: true, touched: true, msg: 'Bitte prüfen.', hasCounter: true, maxLength: 20, type: 'search', value: 'Anna', smartButton: { _label: 'Nachschlagen' }, infoPopover: { _label: 'Info', _content: 'Ein Hinweis.' } };

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await setze(page, ALLES);
			await fokusSichtbar(page, [
				['Eingabefeld', feld(page)],
				['Zusatzknopf', page.getByRole('button', { name: 'Nachschlagen' })],
				['Infoknopf', page.getByRole('button', { name: 'Info' })],
			]);
		});

		test('Keine axe-Funde, deutsche Texte, kein Scrollen bei 320 Pixeln, keine Konsolenfehler', async ({ page }) => {
			await setze(page, ALLES);
			await axeSauber(page, 'alles gesetzt');
			await texteDeutsch(page);
			await keinSeitlichesScrollen(page);
			await setze(page, { hideLabel: true, disabled: true });
			await axeSauber(page, 'ohne Beschriftung, gesperrt');
			keineKonsolenfehler(konsole);
		});
	});
}
