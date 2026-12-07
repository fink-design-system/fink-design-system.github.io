import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
// @ts-expect-error Skript ohne Typdeklaration
import { SEITEN } from './stichprobe.manifest.mjs';

/** Build für die Nachmessung „ein Theme“: alle Stichprobenseiten plus die Seiten von KoliBri pur mit einem Theme. */
const neu = ['ein-theme', 'ein-theme-wc'].flatMap((o) => ['leer', 'input-text', 'dialog', 'tabs', 'table-stateful', 'alle'].map((n) => `${o}/${n}`));
/** SE=1: Komponentenmodule von KoliBri/Fink als seiteneffektfrei behandeln (Gegenprobe zum Fix "sideEffects"). */
const se = process.env.SE === '1';
/** NUR_KOLIBRI=1: nur die Seiten von KoliBri pur, ohne die Stichprobenseiten (kein gemeinsames Chunking mit Fink). */
const nurKolibri = process.env.NUR_KOLIBRI === '1';
const seiteneffektfrei = { name: 'seiteneffektfrei', transform: (code: string, id: string) => (se && /@(public-ui|fink-ui)\/components\/dist\/components\//.test(id) ? { code, moduleSideEffects: false, map: null } : null) };
export default defineConfig({
	plugins: [react(), seiteneffektfrei],
	build: {
		outDir: nurKolibri ? 'dist-kolibri-pur' : se ? 'dist-ein-theme-se' : 'dist-ein-theme',
		emptyOutDir: true,
		chunkSizeWarningLimit: 20000,
		rollupOptions: {
			input: Object.fromEntries([...(nurKolibri ? [] : SEITEN.map((s: { pfad: string }) => s.pfad)), ...neu].map((p) => [p.replace(/\//g, '__'), resolve(import.meta.dirname, `${p}.html`)])),
		},
	},
});
