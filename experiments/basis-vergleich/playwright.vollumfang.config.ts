import { defineConfig, devices } from '@playwright/test';

/** Prüfstand Vollumfang: vorher bauen (vite.vollumfang.config.ts). Ohne Retries; LAUF=1..3 nummeriert die Berichte. */
const lauf = process.env.LAUF;
export default defineConfig({
	testDir: './tests/vollumfang',
	fullyParallel: true,
	workers: 4,
	retries: 0,
	timeout: 20000,
	reporter: [['list'], ['json', { outputFile: `results/vollumfang-playwright${lauf ? `-${lauf}` : ''}.json` }]],
	use: { baseURL: 'http://localhost:4321', locale: 'de-DE' },
	// PW_CHROMIUM: eigener Chromium-Pfad, wenn die Browser-Fassung der gepinnten Playwright-Version fehlt.
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], ...(process.env.PW_CHROMIUM ? { launchOptions: { executablePath: process.env.PW_CHROMIUM } } : {}) } }],
	// Mehrere Läufe nebeneinander teilen sich einen selbst gestarteten Server (SERVER=1): Vite lässt je Projekt nur einen zu.
	webServer: process.env.SERVER
		? undefined
		: [
				{
					command: 'node node_modules/vite/bin/vite.js preview --config vite.vollumfang.config.ts --port 4321 --strictPort',
					url: 'http://localhost:4321/vollumfang/leer-fink.html',
					reuseExistingServer: false,
				},
			],
});
