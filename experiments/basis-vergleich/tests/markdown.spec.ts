import { expect, test } from '@playwright/test';

/**
 * KoliBri rendert Badge-Beschriftungen als Markdown: bis 4.6 mit markdown-it, ab 4.7 mit einem eigenen kleinen
 * Inline-Renderer (public-ui/kolibri#11637). Die Prüfung stellt sicher, dass Markdown sichtbar ist und rohes
 * HTML maskiert bleibt — hier auf der Fink-npm-Fassung (KoliBri 5.0.0-beta.3 eingebündelt). Das Fink-Paket
 * registriert die KoliBri-Komponenten unter fink-*-Tags, deshalb hier fink-badge.
 */
test.describe('Fink 0.1.1 (KoliBri 5.0.0-beta.3)', () => {
	test('Markdown in Badge-Beschriftung wird gerendert', async ({ page }) => {
		await page.goto(`/kolibri-no-badge.html`);
		await expect(page.locator('input[type=file]')).toHaveCount(1);
		await page.evaluate(() => {
			const badge = document.createElement('fink-badge');
			badge.setAttribute('_label', 'Status **wichtig** & <ok>');
			document.querySelector('main')!.appendChild(badge);
		});
		const label = page.locator('fink-badge').locator('.kol-span__label');
		await expect(label.locator('strong')).toHaveText('wichtig');
		await expect(label).toHaveText('Status wichtig & <ok>');
	});
});
