import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig } from 'vite';
// @ts-expect-error Skript ohne Typdeklaration
import { kolibriAnalyseSplit } from './scripts/kolibri-analyse-split.mjs';

/**
 * KOLIBRI_BUILD wählt die KoliBri-Fassung für die KoliBri-eigenen Seiten (kolibri-core, kolibri-perf):
 * - nicht gesetzt: die im package.json gepinnte Fassung (5.0.0-beta.3, wie sie im Fink-npm-Paket steckt)
 * - sonst: Schlüssel aus scripts/kolibri-versions.mjs, z. B. 4.0 bis 4.7-rc3 oder 5.0-beta3
 *   (Pakete liegen unter .kolibri/<Schlüssel>, vorbereitet mit `pnpm kolibri:versions`)
 * Die Fink-Seiten (kolibri, kolibri-no-badge) nutzen @fink-ui/* von npm; KoliBri steckt darin eingebündelt
 * und lässt sich nicht austauschen — deshalb keine Fink-Seite auf älteren Versionen mehr.
 * PAGES=<Seiten> (kommagetrennt) baut nur diese Seiten, nach dist-einzeln/<Seiten>-<KoliBri-Fassung> —
 * für die Verlaufs- und Perf-Matrix, ohne die Messungs-dists anzutasten.
 */
const flavor = process.env.KOLIBRI_BUILD ?? '';
const version = flavor && existsSync(resolve(import.meta.dirname, `.kolibri/${flavor}`)) ? flavor : '';
const versionDir = version ? resolve(import.meta.dirname, `.kolibri/${version}/node_modules/@public-ui`) : '';
/** Ältere Fassungen (5.0.0-alpha.0) kennen den Unterpfad `@public-ui/components/loader` noch nicht. */
const loaderAlias = versionDir && !existsSync(`${versionDir}/components/loader`) ? [{ find: /^@public-ui\/components\/loader$/, replacement: `${versionDir}/components/dist/loader/index.js` }] : [];
const seiten = (process.env.PAGES ?? '')
	.split(',')
	.map((s) => s.trim())
	.filter(Boolean);

/** Mit ANALYZE=<seite> wird nur diese Seite gebaut und eine Treemap nach analyse/ geschrieben. */
const analyze = process.env.ANALYZE;
const suffix = flavor ? `-${flavor}` : '';

export default defineConfig({
	plugins: [
		react(),
		...(analyze
			? [
					kolibriAnalyseSplit(),
					visualizer({
						filename: `analyse/${analyze}${suffix}.html`,
						title: `Basisvergleich: ${analyze}${suffix}`,
						template: 'treemap',
						gzipSize: true,
					}),
				]
			: []),
	],
	resolve: versionDir
		? {
				alias: [
					...loaderAlias,
					{ find: /^@public-ui\/components(?=\/|$)/, replacement: `${versionDir}/components` },
					{ find: /^@public-ui\/theme-default(?=\/|$)/, replacement: `${versionDir}/theme-default` },
				],
			}
		: undefined,
	build: {
		outDir: seiten.length ? `dist-einzeln/${seiten.join('-')}${suffix}` : analyze ? `dist-analyse/${analyze}${suffix}` : 'dist',
		sourcemap: process.env.SOURCEMAP === '1',
		chunkSizeWarningLimit: 20000,
		rollupOptions: {
			input: seiten.length
				? Object.fromEntries(seiten.map((p) => [p, resolve(import.meta.dirname, `${p}.html`)]))
				: analyze
				? { [analyze]: resolve(import.meta.dirname, `${analyze}.html`) }
				: {
						index: resolve(import.meta.dirname, 'index.html'),
						kolibri: resolve(import.meta.dirname, 'kolibri.html'),
						'kolibri-no-badge': resolve(import.meta.dirname, 'kolibri-no-badge.html'),
						'kolibri-core': resolve(import.meta.dirname, 'kolibri-core.html'),
						'kolibri-perf': resolve(import.meta.dirname, 'kolibri-perf.html'),
						'react-aria': resolve(import.meta.dirname, 'react-aria.html'),
						lion: resolve(import.meta.dirname, 'lion.html'),
					},
		},
	},
});
