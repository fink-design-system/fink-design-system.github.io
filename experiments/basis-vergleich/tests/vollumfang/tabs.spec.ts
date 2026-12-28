import { expect, test, type Page } from '@playwright/test';
import { ereignisse, fokusSichtbar, je, methode, namen, setze } from './helfer';

const reiter = (page: Page, name: string) => page.getByRole('tab', { name });
const gewaehlt = (page: Page, name: string) => expect(reiter(page, name)).toHaveAttribute('aria-selected', 'true');
const DREI = [{ _label: 'Angaben', _icons: 'kolicon-eye', _hideLabel: true }, { _label: 'Nachweise' }, { _label: 'Prüfen' }];
const ALLES = { hasCreateButton: true, align: 'left' };

je(
	'tabs',
	() => {
		test('label, Auswahl und Inhaltsfläche', async ({ page }) => {
			await expect(page.getByRole('tablist', { name: 'Antrag' })).toHaveCount(1);
			await expect(page.getByRole('tab')).toHaveCount(3);
			await gewaehlt(page, 'Angaben');
			await expect(page.getByText('Ihre Angaben')).toBeVisible();
			await expect(page.getByText('Zusammenfassung')).toBeHidden();
			await expect(page.getByRole('tabpanel', { name: 'Angaben' })).toHaveCount(1);
		});

		test('Pfeiltasten wählen, überspringen Gesperrtes und laufen um', async ({ page }) => {
			await reiter(page, 'Angaben').click();
			await page.keyboard.press('ArrowRight');
			await gewaehlt(page, 'Prüfen');
			await expect(reiter(page, 'Prüfen')).toBeFocused();
			await page.keyboard.press('ArrowRight');
			await gewaehlt(page, 'Angaben');
			await page.keyboard.press('ArrowLeft');
			await gewaehlt(page, 'Prüfen');
		});

		test('behavior select-manual: erst Enter wählt', async ({ page }) => {
			await setze(page, { behavior: 'select-manual' });
			await reiter(page, 'Angaben').click();
			await page.keyboard.press('ArrowRight');
			await expect(reiter(page, 'Prüfen')).toBeFocused();
			await gewaehlt(page, 'Angaben');
			await page.keyboard.press('Enter');
			await gewaehlt(page, 'Prüfen');
		});

		test('selected setzt die Auswahl', async ({ page }) => {
			await setze(page, { selected: 2 });
			await gewaehlt(page, 'Prüfen');
			await expect(page.getByText('Zusammenfassung')).toBeVisible();
		});

		test('gesperrter Reiter ist nicht wählbar', async ({ page }) => {
			await expect(reiter(page, 'Nachweise')).toBeDisabled();
			await reiter(page, 'Nachweise').click({ force: true });
			await gewaehlt(page, 'Angaben');
		});

		test('onSelect am Baustein und am Reiter', async ({ page }) => {
			await reiter(page, 'Prüfen').click();
			await page.waitForTimeout(100);
			expect(await ereignisse(page)).toEqual(expect.arrayContaining([{ name: 'onSelect', detail: 2 }, { name: 'reiterSelect', detail: 2 }]));
		});

		test('hasCreateButton und onCreate', async ({ page }) => {
			await setze(page, { hasCreateButton: true });
			await page.getByRole('button', { name: 'Neu' }).click();
			expect(await namen(page)).toContain('onCreate');
		});

		test('icons und hideLabel: Name bleibt, Tooltip bei Fokus', async ({ page }) => {
			await setze(page, { tabs: DREI, neu: 1 });
			await expect(reiter(page, 'Angaben')).toHaveCount(1);
			await page.keyboard.press('Tab');
			await expect(page.getByText('Angaben', { exact: true }).locator('visible=true')).toHaveCount(1, { timeout: 3000 });
		});

		test('hideLabel nachträglich gesetzt: Tooltip bei Fokus', async ({ page }) => {
			await setze(page, { tabs: DREI });
			await page.keyboard.press('Tab');
			await expect(page.getByText('Angaben', { exact: true }).locator('visible=true')).toHaveCount(1, { timeout: 3000 });
		});

		test('align legt die Liste an die gewählte Seite', async ({ page }) => {
			const lage = async () => {
				const liste = (await reiter(page, 'Prüfen').boundingBox())!;
				const flaeche = (await page.getByText('Ihre Angaben').boundingBox())!;
				return { ueber: liste.y < flaeche.y, links: liste.x < flaeche.x };
			};
			await expect.poll(async () => (await lage()).ueber).toBe(true);
			await setze(page, { align: 'bottom' });
			await expect.poll(async () => (await lage()).ueber).toBe(false);
			await setze(page, { align: 'left' });
			await expect.poll(async () => (await lage()).links).toBe(true);
			await setze(page, { align: 'right' });
			await expect.poll(async () => (await lage()).links).toBe(false);
		});

		test('variant wird als Klasse weitergegeben', async ({ page }) => {
			await setze(page, { variant: 'kompakt' });
			await expect(page.locator('[class*="kompakt"]').first()).toBeAttached();
		});

		test('focus und click wirken auf den gewählten Reiter', async ({ page }) => {
			await setze(page, { selected: 2 });
			await gewaehlt(page, 'Prüfen');
			await methode(page, 'focus');
			await expect(reiter(page, 'Prüfen')).toBeFocused();
			await methode(page, 'click');
			await gewaehlt(page, 'Prüfen');
		});

		test('neue Reiter erscheinen', async ({ page }) => {
			await setze(page, { tabs: [...DREI.map((t) => ({ _label: t._label })), { _label: 'Senden' }] });
			await expect(page.getByRole('tab')).toHaveCount(4);
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await setze(page, { hasCreateButton: true });
			await fokusSichtbar(page, [
				['Reiter', reiter(page, 'Angaben')],
				['Neu', page.getByRole('button', { name: 'Neu' })],
			]);
		});
	},
	ALLES,
);
