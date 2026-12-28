/*
 * Quellcode der Starter-Galerie: die Dateien der Vorlagen aus dem installierten Paket @fink-ui/create-app, aus dem auch die
 * Vorschauen gebaut werden (scripts/build-samples.mjs). Modul `virtual:starters`: Vorlage → Tabs für fink-code-block.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, extname, join, relative } from 'node:path';

const LANGUAGES = { '.ts': 'ts', '.js': 'ts', '.tsx': 'tsx', '.html': 'html', '.vue': 'html', '.astro': 'html' };

/** Ordner bzw. Dateien mit dem Anwendungscode, je Vorlage. */
const SOURCES = ['src', 'app', 'index.html', 'main.js', 'shared'];

const files = (path) => {
	try {
		return readdirSync(path, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? files(join(path, entry.name)) : [join(path, entry.name)]));
	} catch (error) {
		if (error.code === 'ENOTDIR') return [path];
		if (error.code === 'ENOENT') return [];
		throw error;
	}
};

/** Zuerst der Einstieg und die Seite, gemeinsame Daten zuletzt. */
const rank = (name) => (name.includes('shared/') ? 1 : 0);

export const starterSources = (root) => {
	const templates = join(dirname(createRequire(join(root, 'package.json')).resolve('@fink-ui/create-app/package.json')), 'templates');
	return Object.fromEntries(
		readdirSync(templates).map((template) => {
			const base = join(templates, template);
			const tabs = SOURCES.flatMap((source) => files(join(base, source)))
				.filter((file) => LANGUAGES[extname(file)] && !file.endsWith('.d.ts'))
				.map((file) => ({
					filename: relative(base, file),
					code: readFileSync(file, 'utf8').trimEnd().replaceAll('\t', '  '),
					language: LANGUAGES[extname(file)],
				}))
				.sort((a, b) => rank(a.filename) - rank(b.filename))
				.map((tab) => ({ label: tab.filename.replace(/^(src|app)\//, ''), ...tab }));
			return [template, tabs];
		}),
	);
};
