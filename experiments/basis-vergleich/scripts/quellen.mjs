/**
 * Gemeinsame Herkunfts-Attribution für die Analyse-Skripte: ordnet eine Quelldatei aus einer Source Map einer
 * Gruppe und einem Eintrag zu (classify) und verteilt die Bytes eines gebauten Skripts anhand der Mappings
 * (attribute). Darüber lädt loadedScripts die im Seitenaufruf geladenen Skripte. Eingeführt für den
 * Kern-Vergleich (scripts/verlauf-diff.mjs), vorher inline in sourcemap.mjs.
 */
import { existsSync, readFileSync } from 'node:fs';
import { SourceMapConsumer } from 'source-map';

/** Ordnet eine Quelldatei einer Gruppe und einem Eintrag zu. */
export function classify(source) {
	const s = source.replace(/\\/g, '/');
	const last = s.lastIndexOf('node_modules/');
	const pkg = last < 0 ? null : s.slice(last + 13).match(/^((?:@[^/]+\/)?[^/]+)\/(.*)$/);
	const name = pkg?.[1] ?? '';
	const rest = pkg?.[2] ?? s;
	if (name === '@public-ui/theme-default') return ['KoliBri theme', 'theme-default'];
	// Die externen amtlichen Themes (seit 21.11.2026 Teil jeder Fink-Registrierung) gehören nicht zum KoliBri-Kern.
	if (name === '@public-ui/theme-bwst' || name === '@public-ui/theme-desy') return ['Externe KoliBri-Themes', name.replace('@public-ui/', '')];
	if (name === '@public-ui/components') {
		const comp = rest.match(/(?:components\/|\/)(kol-[a-z-]+|[a-z-]+)(?:\.entry)?\.js$/);
		const entry = rest.match(/(kol-[a-z-]+)\.entry/) ?? rest.match(/collection\/components\/([a-z-]+)\//);
		if (entry) return ['KoliBri components', entry[1].startsWith('kol-') ? entry[1] : `kol-${entry[1]}`];
		return ['KoliBri core', comp ? comp[1] : rest.split('/').pop()];
	}
	if (name.startsWith('@public-ui/') || name.startsWith('@stencil/')) return ['KoliBri core', name];
	// Das npm-Paket bündelt Fink-Komponenten und den KoliBri-Kern in einer Stencil-Distribution ohne Source Maps;
	// die Zuordnung läuft über die Chunk-Namen (dist/esm/fink-*.entry.js, dist/esm/kol-*.entry.js).
	if (name === '@fink-ui/components' || s.includes('@fink-ui/components/dist/')) {
		const finkEntry = s.match(/fink-([a-z-]+)\.entry/);
		if (finkEntry) return ['Fink components', `fink-${finkEntry[1]}`];
		const finkColl = s.match(/dist\/components\/fink-([a-z-]+)\./);
		if (finkColl) return ['Fink components', `fink-${finkColl[1]}`];
		const kolEntry = s.match(/(kol-[a-z-]+)\.entry/);
		if (kolEntry) return ['KoliBri components', kolEntry[1]];
		const kolColl = s.match(/dist\/components\/kol-([a-z-]+)\./);
		if (kolColl) return ['KoliBri components', `kol-${kolColl[1]}`];
		return ['Fink core', s.split('/').pop()];
	}
	if (name === '@fink-ui/react') return ['Fink React layer', s.split('/').pop()];
	if (name === '@fink-ui/theme' || name === '@fink-ui/theme-default') return ['Fink theme', s.split('/').pop()];
	if (['react', 'react-dom', 'scheduler'].includes(name)) return ['React', name];
	if (/^(react-aria|react-aria-components|react-stately|@react-aria\/|@react-stately\/|@react-types\/|@internationalized\/|@swc\/helpers|clsx|use-sync-external-store)/.test(name)) {
		return ['React Aria library', name];
	}
	if (name === '@lion/ui') {
		const comp = rest.match(/components\/([a-z-]+)\//);
		return ['Lion library', comp ? comp[1] : rest.split('/')[0]];
	}
	if (/^(lit|lit-html|lit-element|@lit\/)/.test(name)) return ['Lit', name];
	if (/^(@open-wc\/|@popperjs\/|singleton-manager|@bundled-es-modules\/|autosize|ibantools)/.test(name)) return ['Lion dependencies', name];
	if (/i18next/.test(name)) return ['i18next', name];
	if (s.includes('experiments/basis-vergleich/src/') || s.startsWith('../../src/') || /^\.?\.?\/?src\//.test(s)) return ['variant code', s.split('/').slice(-2).join('/')];
	if (s.includes('vite/') || s.includes('commonjsHelpers') || s.startsWith('\0') || s.includes('preload-helper')) return ['Vite runtime', s.split('/').pop()];
	return ['other', name || s.split('/').slice(-2).join('/')];
}

/** Bytes je Quelle eines gebauten Skripts, über alle Zuordnungen der Source Map. */
export async function attribute(file) {
	const code = readFileSync(file, 'utf8');
	const mapFile = `${file}.map`;
	const result = new Map();
	const add = (source, bytes) => result.set(source, (result.get(source) ?? 0) + bytes);
	if (!existsSync(mapFile)) {
		// Ohne Source Map ordnet der Dateipfad selbst zu — classify erkennt Paket- und Chunk-Namen am Pfad.
		add(file, Buffer.byteLength(code));
		return { code, result };
	}
	const lines = code.split('\n');
	const byLine = lines.map(() => []);
	await SourceMapConsumer.with(JSON.parse(readFileSync(mapFile, 'utf8')), null, (consumer) => {
		consumer.eachMapping((m) => byLine[m.generatedLine - 1]?.push([m.generatedColumn, m.source ?? '[unmapped]']));
	});
	// Zeilen ohne Mapping (und der Zeilenanfang vor dem ersten Mapping) setzen das zuletzt begonnene Token fort:
	// Vite 8 (Rolldown) lässt mehrzeilige Template-Strings mehrzeilig, z. B. das Theme-CSS — 4.0.3 hätte sonst
	// über 500 KB minifiziert als [unmapped] statt als theme-default gezählt.
	let zuletzt = '[unmapped]';
	lines.forEach((line, i) => {
		const segs = byLine[i].sort((a, b) => a[0] - b[0]);
		if (!segs.length) return add(zuletzt, Buffer.byteLength(line) + 1);
		if (segs[0][0] > 0) add(zuletzt, Buffer.byteLength(line.slice(0, segs[0][0])));
		segs.forEach(([col, source], j) => add(source, Buffer.byteLength(line.slice(col, j + 1 < segs.length ? segs[j + 1][0] : line.length)) + (j + 1 === segs.length ? 1 : 0)));
		zuletzt = segs[segs.length - 1][1];
	});
	return { code, result };
}

/** Lädt eine Seite und liefert die Pfade der dabei geladenen Skripte. */
export async function loadedScripts(browser, baseUrl, pageName) {
	const page = await browser.newPage();
	const urls = new Set();
	page.on('response', (r) => r.request().resourceType() === 'script' && urls.add(new URL(r.url()).pathname));
	await page.goto(`${baseUrl}/${pageName}.html`, { waitUntil: 'networkidle', timeout: 120000 });
	await page.evaluate(() => document.fonts.ready);
	await page.waitForTimeout(1500);
	await page.close();
	return [...urls];
}
