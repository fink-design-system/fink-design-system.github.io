/**
 * Bindet einen lokal gebauten KoliBri-Checkout in den Prüfstand ein (analog scripts/kolibri-versions.mjs,
 * das npm-Versionen anlegt). Voraussetzung: im Checkout sind `packages/components` (Stencil-Build, vorher
 * `pnpm --filter @public-ui/icons build`) und `packages/themes/default` (Rollup-Build) gebaut.
 *
 * Ablage: `.kolibri/<key>/` mit file:-Dependencies auf die gebauten Pakete; der Vite-Alias
 * (KOLIBRI_BUILD=<key>) löst sie wie die npm-Versionen auf. Nicht eingecheckt (.gitignore .kolibri).
 *
 * Ausführen: `node scripts/kolibri-lokal.mjs <key> <checkout>` — z. B.
 * `node scripts/kolibri-lokal.mjs dev-baseline /Users/moppitz/Workspace/kolibri-perf`
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [key, checkout] = process.argv.slice(2);
if (!key || !checkout) throw new Error('Aufruf: node scripts/kolibri-lokal.mjs <key> <checkout>');

const components = resolve(checkout, 'packages/components');
const themeDefault = resolve(checkout, 'packages/themes/default');
for (const [name, pfad] of [['components', components], ['theme-default', themeDefault]]) {
	if (!existsSync(resolve(pfad, 'dist'))) throw new Error(`${name} nicht gebaut: ${pfad}/dist fehlt`);
}

const dir = resolve(root, '.kolibri', key);
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const dependencies = {
	'@public-ui/components': `file:${components}`,
	'@public-ui/theme-default': `file:${themeDefault}`,
};
writeFileSync(resolve(dir, 'package.json'), `${JSON.stringify({ name: `kolibri-${key}`, private: true, dependencies }, null, '\t')}\n`);
execFileSync('npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--loglevel=error'], { cwd: dir, stdio: 'inherit' });
console.log(`Lokaler KoliBri-Build von ${checkout} in .kolibri/${key} — Build mit PAGES=... KOLIBRI_BUILD=${key}`);
