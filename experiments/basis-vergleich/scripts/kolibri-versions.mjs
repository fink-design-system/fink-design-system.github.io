/**
 * Legt ältere KoliBri-Versionen für den Versionsvergleich unter .kolibri/<version> an (nicht eingecheckt):
 * @public-ui/components und @public-ui/theme-default von npm. vite.config.ts bindet sie über
 * KOLIBRI_BUILD=<Schlüssel> ein — für die KoliBri-eigenen Seiten (kolibri-core, kolibri-perf). Die Fink-Seiten
 * nutzen @fink-ui/* von npm, darin ist KoliBri eingebündelt und nicht austauschbar.
 *
 * Pro Minor steht die neueste Version, für die components und theme-default beide als Stable (bzw. bei rc.0
 * als Release Candidate) erschienen sind — die Theme-Pakete wurden nicht in jedem components-Patch veröffentlicht:
 * 4.0.4, 4.1.5 und 4.3.1 fehlen in theme-default, deshalb 4.0.3, 4.1.4 und 4.3.0. Dazu 4.7.0 und 4.8.0, die 5.0-Betas ab beta.2, 5.0.0-rc.0 und 5.0.0 (die Fassung in Fink 0.10.1) —
 * ab dort zieht der Icon-CSS-Fix #11623 in der 5.x-Linie und sie lädt wie 4.7. Die früheren 5.x-Schnappschüsse
 * (5.0.0-alpha.0, beta.0, beta.1 und 5.1.0-rc.0) wurden am 28.11.2026 einmal gemessen (Ergebnis in
 * [ERKENNTNISSE.md](../ERKENNTNISSE.md)) und sind bewusst nicht Teil der Matrix: Versionsnummer und
 * Veröffentlichungsdatum laufen bei ihnen auseinander (5.1.0-rc.0 erschien am 07.11.2026 vor 4.6.0, noch mit
 * markdown-it), sie bildeten die Kurve nicht ab, sondern den Zustand einzelner Zeitpunkte.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const VERSIONS = {
	'4.0': '4.0.3',
	'4.1': '4.1.4',
	'4.2': '4.2.1',
	'4.3': '4.3.0',
	'4.4': '4.4.0',
	'4.5': '4.5.0',
	'4.6': '4.6.0',
	'4.7-rc0': '4.7.0-rc.0',
	'4.7-rc1': '4.7.0-rc.1',
	'4.7-rc2': '4.7.0-rc.2',
	'4.7-rc3': '4.7.0-rc.3',
	'4.7': '4.7.0',
	'4.8': '4.8.0',
	'5.0-beta2': '5.0.0-beta.2',
	'5.0-beta3': '5.0.0-beta.3',
	'5.0-beta4': '5.0.0-beta.4',
	'5.0-beta5': '5.0.0-beta.5',
	'5.0-beta6': '5.0.0-beta.6',
	'5.0-beta7': '5.0.0-beta.7',
	'5.0-beta8': '5.0.0-beta.8',
	'5.0-rc0': '5.0.0-rc.0',
	'5.0': '5.0.0',
	'5.1-rc1': '5.1.0-rc.1',
	'5.1-rc2': '5.1.0-rc.2',
};
const only = process.argv.slice(2);

for (const [key, version] of Object.entries(VERSIONS)) {
	if (only.length && !only.includes(key)) continue;
	const dir = resolve(root, '.kolibri', key);
	rmSync(dir, { recursive: true, force: true });
	mkdirSync(dir, { recursive: true });
	const dependencies = { '@public-ui/components': version, '@public-ui/theme-default': version };
	writeFileSync(resolve(dir, 'package.json'), `${JSON.stringify({ name: `kolibri-${key}`, private: true, dependencies }, null, '\t')}\n`);
	execFileSync('npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--loglevel=error'], { cwd: dir, stdio: 'inherit' });
	console.log(`KoliBri ${version} in .kolibri/${key}`);
}
