/**
 * Kern-Vergleich: warum lädt die Integrationsseite auf KoliBri 5.0.0-beta.4 anders als auf 4.0.3?
 * Baut die minimale Integrationsseite (kolibri-core.html) für die älteste und die neueste gemessene Version
 * (Einzelseiten-Build über PAGES=kolibri-core, ohne die Messungs-dists anzutasten), ordnet jedes beim
 * Seitenaufruf geladene Skript-Byte seiner Quelle zu (scripts/quellen.mjs) und stellt die Gruppen und Einträge
 * gegenüber. Dazu: statische Analyse des theme-default je Version (Anzahl gestalteter Komponenten, GLOBAL,
 * Icon-CSS) und npm-Metadaten (Tarball-Größe, Dependencies).
 * Schreibt results/kern-diff.json und KERN-VERGLEICH.md. Ausführen: `pnpm spike:kern`
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';
import { bereit, startPreview } from './server.mjs';
import { attribute, classify, loadedScripts } from './quellen.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const gz = (text) => gzipSync(text).length;
const kb = (n) => (n / 1024).toLocaleString('de-DE', { maximumFractionDigits: n < 10240 ? 1 : 0 });

/** Die beiden Vergleichspartner: älteste gemessene Version und der neueste Stand der 5.x-Linie
 * (5.0.0-beta.4; 5.1.0-rc.0 trägt eine höhere Versionsnummer, ist aber ein früherer Schnitt — siehe VERLAUF.md). */
const SEITEN = [
	{ key: '4.0', version: '4.0.3', dist: 'dist-einzeln/kolibri-core-4.0', port: 4341 },
	{ key: '5.0-beta4', version: '5.0.0-beta.4', dist: 'dist-einzeln/kolibri-core-5.0-beta4', port: 4342 },
];

function bauen(seite) {
	if (existsSync(resolve(root, seite.dist)) && process.env.KERN_NEU_BAUEN !== '1') {
		console.log(`${seite.version}: ${seite.dist} vorhanden, übersprungen (KERN_NEU_BAUEN=1 erzwingt neu)`);
		return;
	}
	console.log(`Baue ${seite.version} (PAGES=kolibri-core, KOLIBRI_BUILD=${seite.key}, SOURCEMAP=1) …`);
	const env = { ...process.env, SOURCEMAP: '1', PAGES: 'kolibri-core', KOLIBRI_BUILD: seite.key };
	const build = spawnSync('pnpm', ['exec', 'vite', 'build'], { cwd: root, env, stdio: 'inherit' });
	if (build.status !== 0) throw new Error(`Build für ${seite.version} fehlgeschlagen`);
}

/** Ordnet alle beim Laden geladenen Skripte ihrer Herkunft zu. */
async function aufruf(browser, seite) {
	const gruppen = {};
	let skripteGzip = 0;
	for (const pfad of await loadedScripts(browser, `http://localhost:${seite.port}`, 'kolibri-core')) {
		const datei = join(root, seite.dist, pfad);
		const { code, result } = await attribute(datei);
		const total = Buffer.byteLength(code);
		const zipped = gz(code);
		skripteGzip += zipped;
		for (const [quelle, bytes] of result) {
			const [gruppe, eintrag] = classify(quelle);
			const g = (gruppen[gruppe] ??= { bytes: 0, gzip: 0, eintraege: {} });
			const anteil = (bytes / total) * zipped;
			g.bytes += bytes;
			g.gzip += anteil;
			const e = (g.eintraege[eintrag] ??= { bytes: 0, gzip: 0 });
			e.bytes += bytes;
			e.gzip += anteil;
		}
	}
	return { gruppen, skripteGzip };
}

const ICON_REGEL = /[^{}]*\{[^{}]*\}/g;
const IST_ICON = /(@font-face|@keyframes\s+(?:fa|codicon)|\.fa[\w-]*|\.codicon|\.kolicon)/;
const KOMMENTAR = /\/\*[\s\S]*?\*\//g;

/** Bytes eines CSS-Strings: gesamt, Icon-Regeln (wie kolibri-analyse-split, ohne Kommentare gezählt), Kommentare, Rest. */
function cssAnteile(css) {
	const bytes = Buffer.byteLength(css);
	const kommentar = (css.match(KOMMENTAR) ?? []).reduce((n, k) => n + Buffer.byteLength(k), 0);
	let icons = 0;
	for (const block of css.replace(KOMMENTAR, '').match(ICON_REGEL) ?? []) if (IST_ICON.test(block.slice(0, block.indexOf('{')))) icons += Buffer.byteLength(block);
	return { bytes, icons, kommentar, gestaltung: bytes - icons - kommentar };
}

/**
 * Statische theme-default-Analyse: Stile je Schlüssel (GLOBAL und je Komponente, Schlüssel in theme-default
 * ohne Anführungszeichen), Standort des Icon-CSS (der Schlüssel mit deutlich über 50 KB Icon-Regeln), Kommentare.
 */
function themeStatik(seite) {
	const datei = resolve(root, '.kolibri', seite.key, 'node_modules/@public-ui/theme-default/dist/index.mjs');
	if (!existsSync(datei)) return { fehler: `theme-default nicht gefunden: ${datei}` };
	const code = readFileSync(datei, 'utf8');
	const strings = new Map();
	const texte = [];
	for (const m of code.matchAll(/^var (css_248z\$?\w*) = (".*");$/gm)) {
		const css = JSON.parse(m[2]);
		texte.push(css);
		strings.set(m[1], cssAnteile(css));
	}
	const stile = {};
	for (const zeile of code.split('\n')) {
		const m = zeile.match(/^\s*'?([\w-]+)'?:\s*(css_248z\$?\w*)/);
		if (m && strings.has(m[2])) stile[m[1]] = strings.get(m[2]);
	}
	const summe = (key) => [...strings.values()].reduce((n, s) => n + s[key], 0);
	const text = texte.join('\n');
	const cssGzip = gz(text);
	const ohneKommentarGzip = gz(text.replace(KOMMENTAR, ''));
	return {
		datei,
		stile,
		komponenten: Object.keys(stile)
			.filter((k) => k.startsWith('KOL-'))
			.sort(),
		iconSchluessel: Object.entries(stile)
			.filter(([, s]) => s.icons >= 51200)
			.map(([k]) => k),
		cssGesamt: summe('bytes'),
		cssIcons: summe('icons'),
		cssKommentar: summe('kommentar'),
		cssGestaltung: summe('gestaltung'),
		cssGzip,
		cssOhneKommentarGzip: ohneKommentarGzip,
	};
}

/** npm-Metadaten: Tarball-Größe und Dependencies, Felder getrennt abgefragt (fehlende Felder liefern nackte Werte). */
function npmFeld(paket, version, feld) {
	const view = spawnSync('npm', ['view', `${paket}@${version}`, feld, '--json'], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
	if (view.status !== 0 || !view.stdout.trim()) return undefined;
	let antwort = JSON.parse(view.stdout);
	if (Array.isArray(antwort)) antwort = antwort[0];
	return antwort;
}
function npmDaten(paket, version) {
	const groesse = npmFeld(paket, version, 'dist.unpackedSize');
	const deps = npmFeld(paket, version, 'dependencies');
	return {
		unpackedSize: typeof groesse === 'number' ? groesse : undefined,
		dependencies: deps && typeof deps === 'object' ? Object.keys(deps).sort() : undefined,
		fehler: groesse === undefined ? 'keine npm-Daten' : undefined,
	};
}

/** Gesamt-gzip je Version aus results/verlauf.json, für den Hinweis auf die Gesamtsummen. */
function verlaufGzip(version) {
	const file = resolve(root, 'results/verlauf.json');
	if (!existsSync(file)) return null;
	const zeilen = JSON.parse(readFileSync(file, 'utf8')).versionen ?? [];
	const zeile = zeilen.find((r) => r.version === version);
	return zeile?.integration?.gzip ?? zeile?.integration?.gesamtGzip ?? null;
}

const ergebnis = { stand: new Date().toISOString().slice(0, 10), frage: 'Warum lädt die Integrationsseite auf 5.0.0-beta.4 anders als auf 4.0.3?', versionen: {} };
for (const seite of SEITEN) bauen(seite);
mkdirSync(resolve(root, 'results'), { recursive: true });

const servers = SEITEN.map((s) => startPreview(s.port, s.dist));
await bereit(SEITEN.map((s) => s.port));
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
try {
	for (const seite of SEITEN) {
		console.log(`Messe ${seite.version} …`);
		ergebnis.versionen[seite.version] = { ...(await aufruf(browser, seite)), theme: themeStatik(seite) };
	}
} finally {
	await browser.close();
	servers.forEach((s) => s.kill());
}
ergebnis.npm = {
	'@public-ui/components': { '4.0.3': npmDaten('@public-ui/components', '4.0.3'), '5.0.0-beta.4': npmDaten('@public-ui/components', '5.0.0-beta.4') },
	'@public-ui/theme-default': { '4.0.3': npmDaten('@public-ui/theme-default', '4.0.3'), '5.0.0-beta.4': npmDaten('@public-ui/theme-default', '5.0.0-beta.4') },
};
writeFileSync(resolve(root, 'results/kern-diff.json'), `${JSON.stringify(ergebnis, null, '\t')}\n`);

const [alt, neu] = SEITEN.map((s) => s.version);
const datenAlt = ergebnis.versionen[alt];
const datenNeu = ergebnis.versionen[neu];
const gruppen = [...new Set([...Object.keys(datenAlt.gruppen), ...Object.keys(datenNeu.gruppen)])];
const richtung = (gzipAlt, gzipNeu) => (gzipNeu === gzipAlt ? 'genau gleich viel' : gzipNeu > gzipAlt ? `${kb(gzipNeu - gzipAlt)} KB gzip mehr` : `${kb(gzipAlt - gzipNeu)} KB gzip weniger`);
const gesamtAlt = verlaufGzip(alt);
const gesamtNeu = verlaufGzip(neu);
const md = [
	`# Kern-Vergleich: KoliBri ${alt} gegen ${neu}`,
	'',
	`Stand ${ergebnis.stand}. Erzeugt mit \`pnpm spike:kern\`, nicht von Hand bearbeiten.`,
	'',
	`Frage: Die Integrationsseite lädt auf ${neu} ${richtung(datenAlt.skripteGzip, datenNeu.skripteGzip)} als auf ${alt} (nur Skripte) — woher kommt das?`,
	`Beide Seiten (kolibri-core.html: Kern, Default-Theme, ein Badge) mit Source Maps gebaut, jedes geladene`,
	'Skript-Byte seiner Quelle zugeordnet. Stylesheets und Schriften sind nicht attribuiert (auf dieser Seite',
	gesamtAlt && gesamtNeu ? `klein); die Gesamtsummen aus dem Verlauf: ${alt} ${kb(gesamtAlt)} KB, ${neu} ${kb(gesamtNeu)} KB gzip.` : 'klein).',
	'',
	'## Herkunftsgruppen',
	'',
	'| Herkunft | ' + alt + ' (gzip) | ' + neu + ' (gzip) | Differenz |',
	'| --- | ---: | ---: | ---: |',
];
const summe = (d) => Object.values(d.gruppen).reduce((n, g) => n + g.gzip, 0);
for (const g of gruppen.sort((a, b) => Math.abs((datenNeu.gruppen[b]?.gzip ?? 0) - (datenAlt.gruppen[a]?.gzip ?? 0)) - Math.abs((datenNeu.gruppen[a]?.gzip ?? 0) - (datenAlt.gruppen[b]?.gzip ?? 0)))) {
	const a = datenAlt.gruppen[g]?.gzip ?? 0;
	const b = datenNeu.gruppen[g]?.gzip ?? 0;
	md.push(`| ${g} | ${a ? kb(a) + ' KB' : '–'} | ${b ? kb(b) + ' KB' : '–'} | ${b - a >= 0 ? '+' : '−'}${kb(Math.abs(b - a))} KB |`);
}
md.push(`| **Summe Skripte** | **${kb(datenAlt.skripteGzip)} KB** | **${kb(datenNeu.skripteGzip)} KB** | **${datenNeu.skripteGzip - datenAlt.skripteGzip >= 0 ? '+' : '−'}${kb(Math.abs(datenNeu.skripteGzip - datenAlt.skripteGzip))} KB** |`);
md.push(
	'',
	'Die gzip-Werte dieser Tabelle sind **Schätzungen**: Je Chunk wird seine gzip-Größe nach dem Anteil an den',
	'minifizierten Bytes auf die Quellen verteilt. Ein Theme, das im selben Chunk neben Code liegt, komprimiert',
	'schlechter als allein — das Theme erscheint deshalb hier größer als in der Tabelle unten, der Kern kleiner.',
	'Belastbar sind die Differenzen zwischen den Versionen, nicht die Absolutwerte der Gruppen.',
	'Die Summen je Version sind gemessen. Unter Brotli sieht der Vergleich anders aus, siehe',
	'[VERLAUF.md](VERLAUF.md).',
);

md.push('', '## Größte Unterschiede je Quelle', '', 'Chunk-Namen und -grenzen unterscheiden sich zwischen den Versionen; je Version ist die Zuordnung korrekt,',
	'aber die Einträge sind nicht paarweise identisch — die Gruppentabelle oben ist die verlässliche Sicht.', '');
const eintraege = new Map();
for (const [gruppe, g] of Object.entries(datenAlt.gruppen)) for (const [name, e] of Object.entries(g.eintraege)) eintraege.set(name, { gruppe, alt: e, neu: { bytes: 0, gzip: 0 } });
for (const [gruppe, g] of Object.entries(datenNeu.gruppen)) {
	for (const [name, e] of Object.entries(g.eintraege)) {
		const vorhanden = eintraege.get(name) ?? { gruppe, alt: { bytes: 0, gzip: 0 }, neu: { bytes: 0, gzip: 0 } };
		vorhanden.neu = e;
		vorhanden.gruppe = gruppe;
		eintraege.set(name, vorhanden);
	}
}
const diffs = [...eintraege.entries()].map(([name, d]) => ({ name, gruppe: d.gruppe, delta: d.neu.gzip - d.alt.gzip, ...d })).sort((x, y) => Math.abs(y.delta) - Math.abs(x.delta));
md.push('| Quelle | Herkunft | ' + alt + ' (gzip) | ' + neu + ' (gzip) | Differenz |', '| --- | --- | ---: | ---: | ---: |');
for (const d of diffs.filter((d) => Math.abs(d.delta) > 512).slice(0, 25)) {
	const a = d.alt.gzip ? kb(d.alt.gzip) + ' KB' : '–';
	const b = d.neu.gzip ? kb(d.neu.gzip) + ' KB' : '–';
	md.push(`| ${d.name} | ${d.gruppe} | ${a} | ${b} | ${d.delta >= 0 ? '+' : '−'}${kb(Math.abs(d.delta))} KB |`);
}

md.push('', '## theme-default je Version (statisch, aus dem Paket)', '', `| | ${alt} | ${neu} |`, '| --- | ---: | ---: |');
const tA = datenAlt.theme;
const tN = datenNeu.theme;
for (const t of [tA, tN]) if (t.fehler) md.push(`> Hinweis: ${t.fehler}`);
const paar = (name, a, b) => `| ${name} | ${a} | ${b} |`;
md.push(
	paar('Stile (Schlüssel GLOBAL und je Komponente)', tA.stile && Object.keys(tA.stile).length, tN.stile && Object.keys(tN.stile).length),
	paar('Icon-CSS liegt einmal im Stil von', tA.iconSchluessel?.join(', ') || '–', tN.iconSchluessel?.join(', ') || '–'),
	paar('CSS gesamt', kb(tA.cssGesamt) + ' KB', kb(tN.cssGesamt) + ' KB'),
	paar('davon Icon-CSS', `${kb(tA.cssIcons)} KB (${Math.round((100 * tA.cssIcons) / tA.cssGesamt)} %)`, `${kb(tN.cssIcons)} KB (${Math.round((100 * tN.cssIcons) / tN.cssGesamt)} %)`),
	paar('davon Kommentare', `${kb(tA.cssKommentar)} KB (${Math.round((100 * tA.cssKommentar) / tA.cssGesamt)} %)`, `${kb(tN.cssKommentar)} KB (${Math.round((100 * tN.cssKommentar) / tN.cssGesamt)} %)`),
	paar('Gestaltung ohne Icons und Kommentare', `${kb(tA.cssGestaltung)} KB (${Math.round((100 * tA.cssGestaltung) / tA.cssGesamt)} %)`, `${kb(tN.cssGestaltung)} KB (${Math.round((100 * tN.cssGestaltung) / tN.cssGesamt)} %)`),
	paar('Theme-CSS, gzip (ganzer Paket-Text)', `${kb(tA.cssGzip)} KB`, `${kb(tN.cssGzip)} KB`),
	paar('davon Kommentare, gzip', `${kb(tA.cssGzip - tA.cssOhneKommentarGzip)} KB (${Math.round((100 * (tA.cssGzip - tA.cssOhneKommentarGzip)) / tA.cssGzip)} %)`, `${kb(tN.cssGzip - tN.cssOhneKommentarGzip)} KB (${Math.round((100 * (tN.cssGzip - tN.cssOhneKommentarGzip)) / tN.cssGzip)} %)`),
);
if (tA.komponenten && tN.komponenten) {
	const neuDazu = tN.komponenten.filter((k) => !tA.komponenten.includes(k));
	const raus = tA.komponenten.filter((k) => !tN.komponenten.includes(k));
	md.push('', `In ${neu} zusätzlich gestaltet: ${neuDazu.join(', ') || '–'}${raus.length ? `. In ${alt}, aber nicht mehr in ${neu}: ${raus.join(', ')}` : ''}.`);
}
if (tA.stile && tN.stile) {
	// Zuwachs je gemeinsamem Schlüssel, nur Gestaltung ohne Icons und Kommentare, nach Differenz
	const gemeinsam = Object.keys(tA.stile).filter((k) => k in tN.stile);
	const reihe = (k) => {
		const a = tA.stile[k].gestaltung;
		const b = tN.stile[k].gestaltung;
		return { k, a, b, d: b - a, f: a ? b / a : Infinity };
	};
	const zeilen = gemeinsam.map(reihe);
	const top = [...zeilen].sort((x, y) => y.d - x.d).slice(0, 12);
	const rest = zeilen.filter((r) => !top.includes(r));
	const summe = (liste, key) => liste.reduce((n, r) => n + r[key], 0);
	const sumA = summe(zeilen, 'a');
	const sumB = summe(zeilen, 'b');
	md.push(
		'',
		`**Gestaltung ohne Icons und Kommentare, nur die ${gemeinsam.length} gemeinsamen Stile:** ${kb(sumA)} KB → ${kb(sumB)} KB`,
		`(Faktor ${(sumB / sumA).toFixed(1)}). Die größten Zuwächse:`,
		'',
		'| Stil | ' + alt + ' | ' + neu + ' | Differenz | Faktor |',
		'| --- | ---: | ---: | ---: | ---: |',
	);
	for (const r of top) md.push(`| ${r.k} | ${kb(r.a)} KB | ${kb(r.b)} KB | ${r.d >= 0 ? '+' : '−'}${kb(Math.abs(r.d))} KB | ${r.f.toFixed(1)} |`);
	md.push('', `Die übrigen ${rest.length} gemeinsamen Stile zusammen: ${kb(summe(rest, 'a'))} KB → ${kb(summe(rest, 'b'))} KB.`);
}

md.push('', '## npm-Metadaten', '', '| Paket | Version | Tarball entpackt | Dependencies |', '| --- | --- | ---: | --- |');
for (const [paket, versionen] of Object.entries(ergebnis.npm)) {
	for (const [version, daten] of Object.entries(versionen)) {
		const groesse = daten.fehler ? daten.fehler : `${kb(daten.unpackedSize)} KB`;
		const deps = daten.dependencies?.length ? daten.dependencies.join(', ') : '–';
		md.push(`| ${paket} | ${version} | ${groesse} | ${deps} |`);
	}
}
md.push('');
writeFileSync(resolve(root, 'KERN-VERGLEICH.md'), md.join('\n'));
console.log(md.join('\n'));
