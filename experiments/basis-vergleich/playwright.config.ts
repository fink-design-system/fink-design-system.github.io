import { defineConfig, devices } from '@playwright/test';

/** Prüfstand: dieselben Tests für alle drei Varianten. Vorher `pnpm spike:build` ausführen. */
export default defineConfig({
	testDir: './tests',
	fullyParallel: true,
	retries: 0,
	reporter: [['list'], ['json', { outputFile: 'results/playwright.json' }]],
	use: {
		baseURL: 'http://localhost:4317',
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
	webServer: [{ command: 'pnpm exec vite preview --port 4317 --strictPort', url: 'http://localhost:4317', reuseExistingServer: true }],
});
