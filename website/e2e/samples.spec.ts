import { expect, test } from '@playwright/test';
import { formatFindings, runAxe } from './helpers';

/**
 * Die acht Vorlagen von @fink-ui/create-app, angelegt und statisch gebaut nach dist/samples/<name>/ (pnpm build:pages):
 * Jede lädt unter ihrem Unterpfad, registriert die fink-*-Komponenten ohne Konsolenfehler und besteht axe mit denselben
 * Regeln wie die Website.
 */
const samples = ['html', 'react', 'vue', 'angular', 'nextjs', 'react-router', 'nuxt', 'astro'];

for (const name of samples) {
	test(`Starter ${name}`, async ({ page }) => {
		const errors: string[] = [];
		page.on('pageerror', (error) => errors.push(String(error)));
		page.on(
			'console',
			(message) => message.type() === 'error' && !/favicon/i.test(`${message.text()} ${message.location().url}`) && errors.push(message.text()),
		);
		await page.goto(`samples/${name}/`);
		const card = page.locator('fink-stat-card').first();
		await expect.poll(() => card.evaluate((el) => (el.shadowRoot?.childElementCount ?? 0) > 0), { timeout: 20_000 }).toBe(true);
		await expect(page.locator('fink-stat-card')).toHaveCount(4);
		await expect(page.locator('.sc-hero h1')).toHaveText(/^Fink ♥ /);
		// Die Tokens bringt das Theme auf :host jeder Komponente mit (ADR-15, nicht im Dokument); ein Bundler darf light-dark()
		// nicht umgeschrieben haben.
		const primary = await card.evaluate((el) => getComputedStyle(el).getPropertyValue('--fink-color-primary').replace(/\s/g, ''));
		expect(primary).toBe('light-dark(#3b2fc9,#b7b0ff)');
		const findings = await runAxe(page);
		expect(findings, formatFindings(findings)).toEqual([]);
		expect(errors).toEqual([]);
	});
}

// React Router rendert auf dem Server vor (hier zur Build-Zeit): Das HTML enthält die Komponenten schon mit Shadow DOM.
test('Starter react-router: vorgerendertes HTML mit Declarative Shadow DOM', async ({ request }) => {
	const html = await (await request.get('samples/react-router/')).text();
	expect(html).toMatch(/<fink-stat-card\b[^>]*>\s*<template shadowrootmode="open">/);
	expect(html).toContain('data-fink-ssr');
});
