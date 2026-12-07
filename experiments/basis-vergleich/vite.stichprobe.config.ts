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
 *
 * EINSTIEG=<Seitenpfad> und AUSGABE=<Ordner> bauen genau eine Seite in einen Ordner, ohne ihn zu leeren
 * (scripts/je-seite-bauen.mjs). So bekommt jede Seite ihren eigenen Build: Was eine andere Seite aus einer
 * Sammeldatei braucht, landet nicht mit auf dieser.
 */
const nur = process.env.NUR ?? '';
const einstieg = process.env.EINSTIEG;
const seiten = SEITEN.filter((seite) => (einstieg ? seite.pfad === einstieg : !nur || seite.pfad.includes(nur)));

export default defineConfig({
	plugins: [react()],
	build: {
		outDir: process.env.AUSGABE ?? 'dist-stichprobe',
		emptyOutDir: !einstieg,
		sourcemap: process.env.SOURCEMAP === '1',
		chunkSizeWarningLimit: 20000,
		rollupOptions: {
			input: Object.fromEntries(seiten.map((seite) => [seite.pfad.replace(/\//g, '__'), resolve(import.meta.dirname, `${seite.pfad}.html`)])),
		},
	},
});
