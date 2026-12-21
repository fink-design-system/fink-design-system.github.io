import { defineConfig, devices } from '@playwright/test';

/**
 * Prüfstand der Stichprobe: je Komponente dieselben Tests für alle fünf Varianten. Vorher
 * `pnpm stichprobe:build` ausführen. Ohne Retries: ein Prüffehler ist ein Messwert, kein Zufall, den
 * man wegspült. LAUF=1..3 nummeriert den JSON-Bericht für die drei Messläufe.
 */
const lauf = process.env.LAUF;
export default defineConfig({
	testDir: './tests/stichprobe',
	fullyParallel: true,
	workers: 4,
	retries: 0,
	reporter: [['list'], ['json', { outputFile: lauf ? `results/stichprobe-playwright-${lauf}.json` : 'results/stichprobe-playwright.json' }]],
	use: {
		baseURL: 'http://localhost:4319',
		trace: 'off',
		locale: 'de-DE',
	},
	projects: [
		{
			name: 'chromium',
			// PW_CHROMIUM: eigener Chromium-Pfad, wenn die Browser-Fassung der gepinnten Playwright-Version fehlt.
			use: { ...devices['Desktop Chrome'], ...(process.env.PW_CHROMIUM ? { launchOptions: { executablePath: process.env.PW_CHROMIUM } } : {}) },
		},
	],
	webServer: [
		{
			command: 'node node_modules/vite/bin/vite.js preview --config vite.stichprobe.config.ts --port 4319 --strictPort',
			url: 'http://localhost:4319/stichprobe/leer-fink.html',
			reuseExistingServer: true,
		},
	],
});
