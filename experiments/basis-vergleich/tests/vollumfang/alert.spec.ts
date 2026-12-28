import { expect, test } from '@playwright/test';
import { fokusSichtbar, je, namen, setze } from './helfer';

const ALLES = { hasCloser: true, level: 2, type: 'error', variant: 'card', alert: true };

je(
	'alert',
	() => {
		test('label und Inhalt, ohne Ebene keine Überschrift', async ({ page }) => {
			await expect(page.getByText('Gespeichert', { exact: true })).toBeVisible();
			await expect(page.getByText('Ihre Angaben sind gespeichert.')).toBeVisible();
			await expect(page.getByRole('heading', { name: 'Gespeichert' })).toHaveCount(0);
			await expect(page.getByRole('alert')).toHaveCount(0);
		});

		test('level macht die Beschriftung zur Überschrift', async ({ page }) => {
			await setze(page, { level: 3 });
			await expect(page.getByRole('heading', { level: 3, name: 'Gespeichert' })).toHaveCount(1);
		});

		test('type wird als Art vorgelesen', async ({ page }) => {
			for (const [type, wort] of [['error', 'Fehler'], ['info', 'Hinweis'], ['success', 'Erfolg'], ['warning', 'Warnung'], ['default', 'Nachricht']]) {
				await setze(page, { type });
				await expect(page.getByText(wort, { exact: true })).toHaveCount(1);
			}
		});

		test('variant card bekommt einen Rahmen', async ({ page }) => {
			const rahmen = () => page.getByText('Gespeichert', { exact: true }).evaluate((el) => {
				for (let e: any = el; e; e = e.parentElement ?? e.getRootNode().host) if (getComputedStyle(e).borderTopStyle === 'solid' && parseFloat(getComputedStyle(e).borderTopWidth) > 0) return true;
				return false;
			});
			expect(await rahmen()).toBe(false);
			await setze(page, { variant: 'card' });
			await expect.poll(rahmen).toBe(true);
		});

		test('alert: Alarmrolle für zehn Sekunden', async ({ page }) => {
			await page.clock.install();
			await setze(page, { alert: true });
			await expect(page.getByRole('alert')).toHaveCount(1);
			await page.clock.fastForward(10500);
			await expect(page.getByRole('alert')).toHaveCount(0);
		});

		test('hasCloser: Knopf meldet onClose, Meldung bleibt', async ({ page }) => {
			await setze(page, { hasCloser: true });
			await page.getByRole('button', { name: 'Benachrichtigung schließen' }).click();
			expect(await namen(page)).toContain('onClose');
			await expect(page.getByText('Ihre Angaben sind gespeichert.')).toBeVisible();
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await setze(page, ALLES);
			await fokusSichtbar(page, [['Schließen', page.getByRole('button', { name: 'Benachrichtigung schließen' })]]);
		});
	},
	ALLES,
);
