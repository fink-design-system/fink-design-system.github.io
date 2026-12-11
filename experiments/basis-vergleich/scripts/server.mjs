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
		[vite, 'preview', '--port', String(port), '--strictPort', '--bypass-lock', ...(dist ? ['--outDir', dist] : [])],
		{ cwd: root, stdio: 'ignore' },
	);
}

/**
 * Wartet, bis alle Ports antworten, statt eine feste Zeit zu schlafen. Ein Server, der nicht hochkommt (etwa am
 * Command-Lock von Vite 8, der ohne `--bypass-lock` nur einen Preview-Prozess je Projekt zulässt), ließ die Messung
 * sonst gegen einen geschlossenen Port laufen (ERR_CONNECTION_REFUSED) und stillschweigend leere Zeilen schreiben. Bricht nach `timeoutMs` mit Fehler ab.
 */
export async function bereit(ports, timeoutMs = 60000) {
	const ende = Date.now() + timeoutMs;
	for (const port of ports) {
		for (;;) {
			try {
				await fetch(`http://localhost:${port}/`);
				break;
			} catch {
				if (Date.now() > ende) throw new Error(`vite preview auf Port ${port} nach ${timeoutMs / 1000} s nicht erreichbar`);
				await new Promise((r) => setTimeout(r, 250));
			}
		}
	}
}
