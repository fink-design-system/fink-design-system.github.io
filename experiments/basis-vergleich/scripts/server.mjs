/**
 * Startet `vite preview` für einen dist-Ordner und liefert den Kindprozess, den `kill()` wirklich
 * beendet: nicht über pnpm exec (tötet nur den Elterprozess, vite läuft weiter und belegt den Port),
 * sondern direkt über die vite-Einstiegsdatei aus node_modules.
 */
import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const vite = resolve(root, 'node_modules/vite/bin/vite.js');

export function startPreview(port, dist) {
	return spawn(
		process.execPath,
		[vite, 'preview', '--port', String(port), '--strictPort', ...(dist ? ['--outDir', dist] : [])],
		{ cwd: root, stdio: 'ignore' },
	);
}
