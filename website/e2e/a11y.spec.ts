import { expect, test } from './fixtures';
import { attach, formatFindings, openRoute, runAxe, runFinkChecks } from './helpers';
import { notFoundRoutes, routes } from './routes';

/**
 * Barrierefreiheit aller Seiten und Kompositions-Ansichten: axe-core (WCAG 2.2 AA, EN 301 549 / BITV 2.0,
 * Best Practices), keine Ellipsis-Kürzung, keine rohen Übersetzungsschlüssel, Fokus nicht verdeckt (2.4.11)
 * und – im 320-px-Projekt – Reflow ohne horizontales Scrollen.
 */
for (const route of [...routes, ...notFoundRoutes]) {
	test(`a11y ${route}`, async ({ page, variant, checkReflow }, testInfo) => {
		await openRoute(page, route, variant);
		const findings = [...(await runAxe(page)), ...(await runFinkChecks(page, { reflow: checkReflow }))];
		await attach(testInfo, findings);
		expect(findings, formatFindings(findings)).toEqual([]);
	});
}

test.describe('Cookie-Banner', () => {
	test.use({ seedConsent: 'unset' });

	/**
	 * Das Banner ohne gespeicherte Wahl: axe prüft die Region (Seitenregeln aus, wie bei einem
	 * Overlay), die Fink-Zusatzprüfungen laufen ohne Fokusprüfung — das offene Banner überdeckt die
	 * Fußzeile naturgemäß (siehe helpers.ts), und jede Entscheidung räumt es sofort weg.
	 * „Ablehnen“ muss die Wahl speichern, ohne dass Matomo geladen wird.
	 */
	test('a11y Cookie-Banner', async ({ page, variant, checkReflow }, testInfo) => {
		await openRoute(page, '/', variant);
		const banner = page.locator('.cookie-banner');
		await expect(banner).toBeVisible();
		const findings = [...(await runAxe(page, '.cookie-banner', { modal: true })), ...(await runFinkChecks(page, { reflow: checkReflow, focus: false }))];
		await attach(testInfo, findings);
		expect(findings, formatFindings(findings)).toEqual([]);
		await page.getByRole('button', { name: variant.language === 'en' ? 'Decline' : 'Ablehnen' }).click();
		await expect(banner).toBeHidden();
		expect(await page.evaluate(() => localStorage.getItem('fink-consent'))).toBe('denied');
		expect(await page.evaluate(() => document.querySelectorAll('script[src*="matomo"]').length)).toBe(0);
	});
});
