import { test as base } from '@playwright/test';
import type { Variant } from './helpers';

export interface A11yOptions {
	variant: Variant;
	/** Zusätzlich WCAG 1.4.10 (Reflow) prüfen – nur im 320-px-Projekt. */
	checkReflow: boolean;
	/** Vorgespeicherte Cookie-Wahl: „granted“ blendet das Cookie-Banner aus (Standard), „unset“ zeigt es. */
	seedConsent: 'granted' | 'unset';
}

export const test = base.extend<A11yOptions>({
	variant: [{ language: 'de', scheme: 'light' }, { option: true }],
	checkReflow: [false, { option: true }],
	seedConsent: ['granted', { option: true }],
	page: async ({ page, seedConsent }, use) => {
		// Gespeicherte Zustimmung vor allen Seitenaufrufen: die Tests laufen ohne Banner,
		// der Banner-Test selbst optiert mit „unset“ aus.
		if (seedConsent === 'granted') {
			await page.addInitScript(() => {
				try {
					localStorage.setItem('fink-consent', 'granted');
				} catch {
					// ignorieren
				}
			});
		}
		await use(page);
	},
});

export { expect } from '@playwright/test';
