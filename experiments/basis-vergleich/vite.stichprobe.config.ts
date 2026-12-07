import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
// @ts-expect-error Skript ohne Typdeklaration
import { SEITEN } from './stichprobe.manifest.mjs';

/**
 * Build der Stichprobe (sieben Komponenten, siehe stichprobe.manifest.mjs): je Variante eine leere Seite
 * für die Grundlast, je neuer Komponente eine Seite und die bisherige Prüfseite mit Tag-Eingabe und
 * Datei-Upload. Eigener Ausgabeordner, damit die Messungs-dists unangetastet bleiben.
 *
 * NUR=<Teil des Seitenpfads> baut nur die Seiten, deren Pfad den Teil enthält (zum schnellen Iterieren,
 * zum Beispiel NUR=-fink). Für die Messung immer vollständig bauen.
 */
const nur = process.env.NUR ?? '';
const seiten = SEITEN.filter((seite) => !nur || seite.pfad.includes(nur));

export default defineConfig({
	plugins: [react()],
	build: {
		outDir: 'dist-stichprobe',
		emptyOutDir: true,
		sourcemap: process.env.SOURCEMAP === '1',
		chunkSizeWarningLimit: 20000,
		rollupOptions: {
			input: Object.fromEntries(seiten.map((seite) => [seite.pfad.replace(/\//g, '__'), resolve(import.meta.dirname, `${seite.pfad}.html`)])),
		},
	},
});
