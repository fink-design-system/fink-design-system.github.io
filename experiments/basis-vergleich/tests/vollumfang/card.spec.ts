import { expect, test } from '@playwright/test';
import { fokusSichtbar, je, methode, namen, setze } from './helfer';

const BILD = { uri: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='20'/%3E", alt: 'Haus' };
const ALLES = { hasCloser: true, href: '#ziel', image: BILD };

je(
	'card',
	() => {
		test('Artikel mit label als Überschrift und Inhalt', async ({ page }) => {
			await expect(page.getByRole('article', { name: 'Wohngeld' })).toHaveCount(1);
			await expect(page.getByRole('heading', { level: 2, name: 'Wohngeld' })).toHaveCount(1);
			await expect(page.getByText('Zuschuss zur Miete.')).toBeVisible();
		});

		test('level bestimmt die Ebene', async ({ page }) => {
			await setze(page, { level: 4 });
			await expect(page.getByRole('heading', { level: 4, name: 'Wohngeld' })).toHaveCount(1);
		});

		test('href und target machen die Überschrift zum Link', async ({ page }) => {
			await setze(page, { href: 'https://example.org/', target: '_blank' });
			const link = page.getByRole('link', { name: 'Wohngeld' });
			await expect(link).toHaveAttribute('href', 'https://example.org/');
			await expect(link).toHaveAttribute('target', '_blank');
		});

		test('image mit Alternativtext', async ({ page }) => {
			await setze(page, { image: BILD });
			await expect(page.getByRole('img', { name: 'Haus' })).toBeVisible();
		});

		test('hasCloser: Knopf meldet onClose', async ({ page }) => {
			await setze(page, { hasCloser: true });
			await page.getByRole('button', { name: 'Schließen' }).click();
			expect(await namen(page)).toContain('onClose');
		});

		test('focus und click wirken auf den Link, onFocus und onBlur', async ({ page }) => {
			await setze(page, { href: '#ziel' });
			await methode(page, 'focus');
			await expect(page.getByRole('link', { name: 'Wohngeld' })).toBeFocused();
			await page.locator('h1').click();
			expect(await namen(page)).toEqual(expect.arrayContaining(['onFocus', 'onBlur']));
			await methode(page, 'click');
			await expect.poll(() => page.url()).toContain('#ziel');
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await setze(page, ALLES);
			await fokusSichtbar(page, [
				['Link', page.getByRole('link', { name: 'Wohngeld' })],
				['Schließen', page.getByRole('button', { name: 'Schließen' })],
			]);
		});
	},
	ALLES,
);
