/**
 * Zählung des eigenen Codes, gemeinsam für den Basisvergleich (measure.mjs) und die Stichprobe
 * (stichprobe-messen.mjs): Zeilen ohne Leerzeilen und reine Kommentarzeilen, getrennt nach Logik und
 * Gestaltung (CSS, auch css`…` in TS).
 *
 * Gezählt wird erst, nachdem jede Datei dieselbe Formatierung bekommen hat (.prettierrc.json des
 * Experiments, für alle Varianten gleich, auch für die Quellen des privaten Monorepos). Sonst misst die
 * Zeilenzahl, wer wie formatiert hat: eine 257-Zeichen-Zeile zählt wie eine mit 20 Zeichen.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';

let format = null;

/** Formatierung, mit der gezählt wird (einmal aufgelöst). */
async function formatierung() {
	format ??= (await prettier.resolveConfig(fileURLToPath(new URL('../.prettierrc.json', import.meta.url)))) ?? {};
	return format;
}

/** Datei in der einheitlichen Fassung; bricht ab, wenn sie nicht parsebar ist, statt still Unformatiertes zu zählen. */
async function einheitstext(text, file) {
	try {
		return await prettier.format(text, { ...(await formatierung()), filepath: file });
	} catch (fehler) {
		throw new Error(`Zählung abgebrochen: ${file} ist nicht formatierbar.\n${fehler.message}`);
	}
}

export async function count(file, { roh = false } = {}) {
	return countText(roh ? readFileSync(file, 'utf8') : await einheitstext(readFileSync(file, 'utf8'), file), file);
}

/** Zählt einen bereits gelesenen Text (für Quellen aus git, die es im Arbeitsverzeichnis nicht gibt). */
export function countText(text, file) {
	let logic = 0;
	let style = 0;
	let inCss = file.endsWith('.css');
	let inComment = false;
	for (const raw of text.split('\n')) {
		const line = raw.trim();
		const opensCss = /css`\s*$/.test(line) || /static styles = css`/.test(line);
		if (inComment) {
			if (line.includes('*/')) inComment = false;
			continue;
		}
		if (line.startsWith('/*') && !line.includes('*/')) {
			inComment = true;
			continue;
		}
		if (!line || line.startsWith('//') || (line.startsWith('/*') && line.endsWith('*/')) || line.startsWith('*')) continue;
		if (inCss) style++;
		else logic++;
		if (!file.endsWith('.css')) {
			if (opensCss) inCss = true;
			else if (inCss && line.startsWith('`')) inCss = false;
		}
	}
	return { logic, style };
}

/**
 * Deutsche Fink-Texte der beteiligten Komponenten (nur die Ausgangssprache, wie bei den anderen Varianten).
 * Ein Schlüssel, der im Text nicht mehr zu finden ist, ist ein Fehler und kein stiller Nullzähler.
 */
export function countLocalesText(de, keys) {
	let lines = 0;
	for (const key of keys) {
		const start = de.indexOf(`\t${key}: {`);
		if (start < 0) throw new Error(`Textschlüssel „${key}“ fehlt im deutschen Textblock`);
		const firstLine = de.slice(start, de.indexOf('\n', start));
		if (firstLine.includes('}')) lines += 1;
		else lines += de.slice(start, de.indexOf('\n\t}', start) + 3).split('\n').filter((l) => l.trim()).length;
	}
	return lines;
}

/** Deutscher Textblock einer locales-Datei (der Teil von export const de bis export const en). */
export function deBlock(localesFile) {
	const text = readFileSync(localesFile, 'utf8');
	return text.slice(text.indexOf('export const de'), text.indexOf('export const en'));
}

export function countLocales(localesFile, keys) {
	return countLocalesText(deBlock(localesFile), keys);
}

/** Zeilen des gesamten deutschen Textblocks (der Teil von export const de bis export const en). */
export function countLocalesBlockText(de) {
	return de.split('\n').filter((l) => l.trim()).length;
}

/** Formatierten Text einer Datei zählen (gemeinsame Zählung für count und countFiles). */
export async function countFormatted(text, file) {
	return countText(await einheitstext(text, file), file);
}

/** Zählt eine Liste von Dateien und gibt Logik, Gestaltung und Summe zurück. */
export async function countFiles(files, optionen) {
	const totals = { logic: 0, style: 0, files: [] };
	for (const file of files) {
		const c = await count(file, optionen);
		totals.logic += c.logic;
		totals.style += c.style;
		totals.files.push({ file, ...c });
	}
	totals.total = totals.logic + totals.style;
	return totals;
}

/** Dateien der bisherigen Prüfseite (Tag-Eingabe und Datei-Upload) je Variante. */
export function paarDateien({ finkSrc, root }) {
	const fink = (p) => resolve(finkSrc, p);
	const own = (p) => resolve(root, 'src', p);
	return {
		kolibri: {
			name: 'Fink 0.1.1 (KoliBri 5.0.0-beta.3)',
			files: [
				fink('components/tag-input/tag-input.tsx'),
				fink('components/tag-input/tag-input.css'),
				fink('components/chip/chip.tsx'),
				fink('components/chip/chip.css'),
				fink('components/file-upload/file-upload.tsx'),
				fink('components/file-upload/file-upload.css'),
				fink('utils/resolve-color.ts'),
				fink('utils/shared.ts'),
			],
			locales: ['tagInput', 'fileUpload', 'chip'],
		},
		'react-aria': {
			name: 'React Aria',
			files: [own('react-aria/TagInput.tsx'), own('react-aria/FileUpload.tsx'), own('react-aria/styles.css'), own('shared/texts.ts')],
		},
		lion: {
			name: 'Lion',
			files: [own('lion/tag-input.ts'), own('lion/file-upload.ts'), own('lion/styles.css'), own('shared/texts.ts')],
		},
	};
}
