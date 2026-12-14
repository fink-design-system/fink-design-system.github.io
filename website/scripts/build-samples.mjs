/*
 * Baut die Starter-Galerie: Jede Vorlage von @fink-ui/create-app wird wie mit `npm create @fink-ui/app` angelegt, mit npm
 * installiert (Fink aus der Registry, Version des create-app-Pakets) und statisch unter einem Unterpfad der Website
 * gebaut (dist/samples/<name>/), damit die Galerie sie in iframes zeigen kann. Läuft nach dem Website-Build, z. B. in
 * pages.yml: `node website/scripts/build-samples.mjs [name …]`. Basis-Pfad der Website aus FINK_BASE (Standard „/“).
 * Die Apps entstehen außerhalb des Repositorys (FINK_SAMPLES_DIR, sonst im Temp-Ordner).
 */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const website = join(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(website, 'dist/samples');
const apps = process.env.FINK_SAMPLES_DIR ?? join(process.env.RUNNER_TEMP ?? tmpdir(), 'fink-samples');
const siteBase = (process.env.FINK_BASE ?? '/').replace(/\/?$/, '/');
const only = process.argv.slice(2);

const createApp = dirname(createRequire(join(website, 'package.json')).resolve('@fink-ui/create-app/package.json'));
const { scaffold, TEMPLATES } = await import(pathToFileURL(join(createApp, 'index.mjs')).href);

const run = (cwd, command, args, base = '/') =>
	execFileSync(command, args, {
		cwd,
		stdio: 'inherit',
		env: { ...process.env, SAMPLE_BASE: base, NUXT_APP_BASE_URL: base, NODE_ENV: 'production', NEXT_TELEMETRY_DISABLED: '1' },
	});
const exec = (dir, base, bin, ...args) => run(dir, join(dir, 'node_modules/.bin', bin), args, base);

/**
 * HTML ohne Bundler: Seite, Skripte und die nötigen Dateien von @fink-ui/components und @fink-ui/theme-default unter
 * fink/ (statt node_modules/, das die Galerie nicht ausliefert); alle Verweise und die Importmap umgeschrieben.
 */
const buildHtml = (dir, out) => {
	const modules = join(dir, 'node_modules/@fink-ui');
	mkdirSync(out, { recursive: true });
	for (const part of ['fink', 'themes.mjs', 'kolibri-locales.mjs', 'color-scheme.js']) {
		cpSync(join(modules, 'components/dist', part), join(out, 'fink/components/dist', part), { recursive: true });
	}
	for (const part of ['dist', 'assets', 'fink.css', 'inject-assets.css']) {
		cpSync(join(modules, 'theme-default', part), join(out, 'fink/theme-default', part), { recursive: true });
	}
	cpSync(join(dir, 'shared'), join(out, 'shared'), { recursive: true });
	cpSync(join(dir, 'main.js'), join(out, 'main.js'));
	for (const file of ['index.html', 'shared/showcase.js']) {
		const path = join(out, file);
		const source = file === 'index.html' ? join(dir, file) : path;
		writeFileSync(path, readFileSync(source, 'utf8').replaceAll('node_modules/@fink-ui/', 'fink/'));
	}
	return out;
};

/** Je Vorlage: statischer Build unter `base` und Ordner mit dem Ergebnis. */
const builds = {
	html: (dir, base, out) => buildHtml(dir, out),
	react: (dir, base) => (exec(dir, base, 'vite', 'build', '--base', base), join(dir, 'dist')),
	vue: (dir, base) => (exec(dir, base, 'vite', 'build', '--base', base), join(dir, 'dist')),
	angular: (dir, base) => (exec(dir, base, 'ng', 'build', '--base-href', base, '--output-path', 'dist/gallery'), join(dir, 'dist/gallery/browser')),
	nextjs: (dir, base) => (exec(dir, base, 'next', 'build'), join(dir, 'out')),
	// Mit SAMPLE_BASE rendert die Vorlage die Seite zur Build-Zeit auf dem Server vor (Declarative Shadow DOM, Theme).
	'react-router': (dir, base) => (exec(dir, base, 'react-router', 'build'), join(dir, 'build/client')),
	nuxt: (dir, base) => (exec(dir, base, 'nuxt', 'generate'), join(dir, '.output/public')),
	astro: (dir, base) => (exec(dir, base, 'astro', 'build'), join(dir, 'dist')),
};

const missing = Object.keys(TEMPLATES).filter((name) => !builds[name]);
if (missing.length) throw new Error(`Kein Galerie-Build für die Vorlagen: ${missing.join(', ')}`);

rmSync(target, { recursive: true, force: true });
mkdirSync(apps, { recursive: true });
for (const [name, build] of Object.entries(builds)) {
	if (only.length && !only.includes(name)) continue;
	const dir = join(apps, name);
	const base = `${siteBase}samples/${name}/`;
	const out = join(target, name);
	console.log(`\n▶ Starter ${name} → ${base}`);
	rmSync(dir, { recursive: true, force: true });
	scaffold({ template: name, target: dir });
	run(dir, 'npm', ['install', '--include=dev', '--no-audit', '--no-fund']);
	const result = build(dir, base, out);
	if (result !== out) cpSync(result, out, { recursive: true });
	if (!existsSync(join(out, 'index.html'))) throw new Error(`Starter ${name}: kein index.html in ${result}`);
}
console.log(`\nStarter gebaut nach ${target}`);
