/**
 * Theme-Anteil der eigenen Fink-Komponenten. Seit Fink 0.9 liegen Farben, Typografie, Rahmen und die Regeln für
 * eingebettete Hosts nicht mehr in packages/components, sondern als Theme-Schlüssel FINK-<TAG> im Theme-Paket
 * (packages/theme-default/src/component-themes.ts und embedded-hosts.ts). Sie gehören zur Gestaltung der
 * Komponente und zählen deshalb mit. Liefert je Komponentenname (z. B. „calendar“) den CSS-Text am Tag.
 */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const gitShow = promisify(execFile);
const DATEIEN = ['packages/theme-default/src/component-themes.ts', 'packages/theme-default/src/embedded-hosts.ts'];

export async function finkThemeAnteil(finkRepo, tag) {
	const css = {};
	for (const datei of DATEIEN) {
		const text = (await gitShow('git', ['show', `${tag}:${datei}`], { cwd: finkRepo, maxBuffer: 1024 * 1024 * 10 })).stdout;
		for (const [, name, block] of text.matchAll(/'FINK-([A-Z0-9-]+)':\s*`([^`]*)`/g)) {
			const id = name.toLowerCase();
			css[id] = css[id] ? `${css[id]}\n${block}` : block;
		}
	}
	return css;
}
