/**
 * Baut jede Messseite in einem eigenen Vite-Build nach dist-je-seite: die Stichprobenseiten aller Varianten und
 * die Seiten von KoliBri pur (React-Adapter, React-Adapter ohne Lazy-Loader, Web Components).
 *
 * Warum einzeln: In einem gemeinsamen Build mehrerer Seiten bleibt aus einer Sammeldatei (etwa dem Index des
 * KoliBri-React-Adapters) alles erhalten, was irgendeine Seite braucht, und jede Seite lädt es mit. Ein eigener
 * Build je Seite misst, was eine Anwendung mit genau dieser Seite ausliefern würde.
 */
import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEITEN } from '../stichprobe.manifest.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const AUSGABE = 'dist-je-seite';
const KOLIBRI = ['ein-theme', 'ein-theme-ce', 'ein-theme-wc'].flatMap((o) => ['leer', 'input-text', 'dialog', 'tabs', 'table-stateful', 'alle'].map((n) => `${o}/${n}`));

rmSync(resolve(root, AUSGABE), { recursive: true, force: true });
const auftraege = [...SEITEN.map((s) => ['vite.stichprobe.config.ts', s.pfad]), ...KOLIBRI.map((p) => ['vite.ein-theme.config.ts', p])];
for (const [config, pfad] of auftraege) {
	execFileSync('node', ['node_modules/vite/bin/vite.js', 'build', '--config', config, '--logLevel', 'error'], {
		cwd: root,
		stdio: 'inherit',
		env: { ...process.env, EINSTIEG: pfad, AUSGABE },
	});
	console.log(`gebaut: ${pfad}`);
}
