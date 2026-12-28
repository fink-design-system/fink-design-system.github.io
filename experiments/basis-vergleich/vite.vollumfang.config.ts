import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/** Seiten des Vollumfang-Vergleichs. EINSTIEG=<Name> und AUSGABE=<Ordner> bauen genau eine Seite (für die Messung). */
const einstieg = process.env.EINSTIEG;
const seiten = readdirSync(resolve(import.meta.dirname, 'vollumfang'))
	.map((f) => f.replace(/\.html$/, ''))
	.filter((n) => !einstieg || n === einstieg);

export default defineConfig({
	plugins: [react()],
	build: {
		outDir: process.env.AUSGABE ?? 'dist-vollumfang',
		emptyOutDir: !einstieg,
		chunkSizeWarningLimit: 20000,
		rollupOptions: { input: Object.fromEntries(seiten.map((n) => [n, resolve(import.meta.dirname, `vollumfang/${n}.html`)])) },
	},
});
