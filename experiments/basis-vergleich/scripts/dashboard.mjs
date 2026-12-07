/**
 * Führt alle Messergebnisse aus results/ grafisch zusammen: ein selbstständiges Dashboard
 * (results/dashboard.html, inline SVG, ohne externe Abhängigkeiten) mit dem Verlauf der
 * Integrationsseite, den geladenen Größen der Prüfseiten, der Herkunft der geladenen Bytes,
 * dem eigenen Code je Variante und der Laufzeitmessung. Liest nur JSON, misst nicht selbst.
 * Ausführen: `pnpm dashboard`.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const kb = (n) => Math.round(n / 1024).toLocaleString('de-DE');
const KB = (n) => Math.round(n / 1024);

/** Liest ein JSON oder liefert null. */
function json(rel) {
	const file = resolve(root, rel);
	if (!existsSync(file)) return null;
	try {
		return JSON.parse(readFileSync(file, 'utf8'));
	} catch {
		return null;
	}
}

const ergebnis = json('results/ergebnis.json');
const verlauf = json('results/verlauf.json');
const sourcemap = json('results/sourcemap.json');
const perf = json('results/perf.json');
const gegen = json('results/perf-gegenmessung.json');

const FARBE = { fink: '#0b57d0', 'react-aria': '#e37400', lion: '#188038' };
const GRAU = '#88929c';
const TEXT = '#1f2933';
const HELL = '#68727c';

/** Horizontales Balkendiagramm: {label, wert, farbe, anteil?}, Werte in Bytes oder ms. */
function balken(reihen, { einheit = 'KB', skala = 1024, titel, hinweis }) {
	const W = 940;
	const zeileH = 34;
	const pl = 260;
	const pr = 120;
	const H = reihen.length * zeileH + 46;
	const max = Math.max(...reihen.map((r) => r.max ?? r.wert)) * 1.08;
	const x = (v) => pl + (v / max) * (W - pl - pr);
	const sw = zeileH - 14;
	const parts = [];
	reihen.forEach((r, i) => {
		const y = 20 + i * zeileH + 6;
		const b = r.stapel ? r.stapel : [{ wert: r.wert, farbe: r.farbe ?? GRAU }];
		let acc = 0;
		for (const seg of b) {
			const x0 = x(acc);
			const x1 = x(acc + seg.wert);
			parts.push(`<rect x="${x0.toFixed(1)}" y="${y}" width="${Math.max(x1 - x0, 1).toFixed(1)}" height="${sw}" rx="3" fill="${seg.farbe}"><title>${r.label}${seg.name ? ` — ${seg.name}` : ''}: ${fmt(seg.wert, einheit, skala)}</title></rect>`);
			acc += seg.wert;
		}
		parts.push(
			`<text x="${pl - 10}" y="${y + sw / 2 + 4}" text-anchor="end" font-size="13" fill="${TEXT}">${r.label}</text>`,
			`<text x="${(x(acc) + 8).toFixed(1)}" y="${y + sw / 2 + 4}" font-size="12.5" font-weight="600" fill="${TEXT}">${fmt(r.wert, einheit, skala)}</text>`,
		);
		if (r.streuung) {
			const x0 = x(r.streuung.min);
			const x1 = x(r.streuung.max);
			parts.push(`<line x1="${x0.toFixed(1)}" y1="${y + sw / 2}" x2="${x1.toFixed(1)}" y2="${y + sw / 2}" stroke="${TEXT}" stroke-width="1.6" />`, `<line x1="${x0.toFixed(1)}" y1="${y + sw / 2 - 5}" x2="${x0.toFixed(1)}" y2="${y + sw / 2 + 5}" stroke="${TEXT}" stroke-width="1.6" />`, `<line x1="${x1.toFixed(1)}" y1="${y + sw / 2 - 5}" x2="${x1.toFixed(1)}" y2="${y + sw / 2 + 5}" stroke="${TEXT}" stroke-width="1.6" />`);
		}
	});
	// Gitter
	const schritt = einheit === 'ms' ? niceSchritt(max / skala) : niceSchritt(max / skala / 2);
	const gitter = [];
	for (let v = schritt * skala; v < max; v += schritt * skala) {
		gitter.push(`<line x1="${x(v).toFixed(1)}" y1="14" x2="${x(v).toFixed(1)}" y2="${H - 24}" stroke="#e4e9ee" />`, `<text x="${x(v).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11.5" fill="${HELL}">${Math.round(v / skala).toLocaleString('de-DE')}</text>`);
	}
	gitter.push(`<text x="${W - pr + 6}" y="${H - 8}" font-size="11.5" fill="${HELL}">${einheit}</text>`);
	return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${titel}">
		${gitter.join('')}
		${parts.join('')}
	</svg>
	${hinweis ? `<p class="hinweis">${hinweis}</p>` : ''}`;
}

function fmt(v, einheit, skala) {
	const w = v / skala;
	return `${w.toLocaleString('de-DE', { maximumFractionDigits: w < 10 ? 1 : 0 })} ${einheit}`;
}

function niceSchritt(range) {
	const roh = range / 5;
	const potenz = Math.pow(10, Math.floor(Math.log10(roh)));
	const mult = [1, 2, 2.5, 5, 10].find((m) => roh <= m * potenz) ?? 10;
	return mult * potenz;
}

/** Linien-Diagramm über die Versionen (Verlauf). */
function linien(punkte, refs) {
	const W = 980;
	const H = 560;
	const pl = 70;
	const pr = 30;
	const pt = 30;
	const pb = 96;
	const max = Math.max(...punkte.map((p) => p.gzip), ...refs.map((r) => r.wert)) * 1.1;
	const x = (i) => pl + (i / (punkte.length - 1)) * (W - pl - pr);
	const y = (v) => pt + (1 - v / max) * (H - pt - pb);
	const schrittKB = niceSchritt(max / 1024);
	const gitter = [];
	for (let vkb = schrittKB; vkb * 1024 < max; vkb += schrittKB) {
		gitter.push(`<line x1="${pl}" y1="${y(vkb * 1024).toFixed(1)}" x2="${W - pr}" y2="${y(vkb * 1024).toFixed(1)}" stroke="#e4e9ee" />`, `<text x="${pl - 8}" y="${(y(vkb * 1024) + 4).toFixed(1)}" text-anchor="end" font-size="11.5" fill="${HELL}">${vkb.toLocaleString('de-DE')}</text>`);
	}
	const pfad = punkte.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.gzip).toFixed(1)}`).join(' ');
	const punkteSvg = punkte
		.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.gzip).toFixed(1)}" r="4.2" fill="#0b57d0"><title>${p.version}: ${KB(p.gzip)} KB</title></circle>`)
		.join('');
	const achse = punkte
		.map(
			(p, i) =>
				`<text x="${x(i).toFixed(1)}" y="${H - pb + 22}" text-anchor="middle" font-size="11.5" fill="#4a5560" transform="rotate(-38 ${x(i).toFixed(1)} ${H - pb + 22})">${p.version.replace(/-rc\./, ' rc').replace(/-beta\./, ' beta')}</text>`,
		)
		.join('');
	// Referenz-Labels über ihrer Linie; wenn zwei Linien nah beieinander liegen, rücken die Labels gestaffelt darüber.
	const labelYs = [];
	const refLinien = refs
		.map((r) => {
			let ly = y(r.wert) - 7;
			while (labelYs.some((v) => Math.abs(v - ly) < 14)) ly -= 15;
			labelYs.push(ly);
			return `<line x1="${pl}" y1="${y(r.wert).toFixed(1)}" x2="${W - pr}" y2="${y(r.wert).toFixed(1)}" stroke="${r.farbe ?? GRAU}" stroke-width="1.4" stroke-dasharray="7 5" />` + `<text x="${W - pr - 6}" y="${ly.toFixed(1)}" text-anchor="end" font-size="11.5" fill="${HELL}">${r.name}: ${KB(r.wert)} KB</text>`;
		})
		.join('');
	return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Liniendiagramm: geladene Größe der Integrationsseite je KoliBri-Version">
		${gitter.join('')}<text x="${pl - 8}" y="${pt - 10}" text-anchor="end" font-size="11.5" fill="${HELL}">KB</text>
		${refLinien}
		<path d="${pfad}" fill="none" stroke="#0b57d0" stroke-width="2.6" />
		${punkteSvg}${achse}
	</svg>`;
}

const abschnitt = (nr, titel, quelle, inhalt) =>
	`<section>
		<h2>${nr} ${titel}</h2>
		<p class="quelle">${quelle}</p>
		${inhalt}
	</section>`;

const teile = [`<h1>Basisvergleich: alle Ergebnisse</h1>`];
const stand = [ergebnis?.stand, verlauf?.stand, sourcemap?.stand, perf?.stand].filter(Boolean).sort().at(-1);
teile.push(`<p class="quelle">Stand ${stand ?? '—'}. Erzeugt mit <code>pnpm dashboard</code> aus den JSON-Ergebnissen; Details und Zahlen in den Berichten
<a href="../ERGEBNIS.md">ERGEBNIS.md</a>, <a href="../VERLAUF.md">VERLAUF.md</a>, <a href="../SOURCEMAP.md">SOURCEMAP.md</a>, <a href="../PERF.md">PERF.md</a> und
<a href="../KERN-VERGLEICH.md">KERN-VERGLEICH.md</a>.</p>`);

// 1. Verlauf der Integrationsseite
if (verlauf?.versionen?.length) {
	const punkte = verlauf.versionen
		.filter((r) => r.integration?.gzip)
		.map((r) => ({ version: r.version, gzip: r.integration.gzip }));
	const refs = Object.values(verlauf.referenz ?? {})
		.filter((r) => r)
		.map((r) => ({ name: r.name, wert: r.gesamtGzip }));
	teile.push(
		abschnitt(
			'1',
			'KoliBri im Verlauf: Einbindungsgröße (Integrationsseite)',
			'Aus <a href="../VERLAUF.md">VERLAUF.md</a>: KoliBri-Kern, Default-Theme und ein Badge, ohne Fink und React, real aufgerufen im Chromium, gzip je Antwort.',
			linien(punkte, refs) +
				`<p class="hinweis">Höchststand ${punkte.reduce((a, b) => (b.gzip > a.gzip ? b : a)).version} (${KB(Math.max(...punkte.map((p) => p.gzip)))} KB), neueste gemessene Version ${punkte.at(-1).version} (${KB(punkte.at(-1).gzip)} KB). Die gestrichelten Linien sind ganze Prüfseiten mit zwei Komponenten — eine andere Messgröße.</p>`,
		),
	);
}

// 2. Prüfseiten im Vergleich
if (ergebnis?.loaded) {
	const reihen = Object.entries(ergebnis.loaded)
		.filter(([id]) => ergebnis.code?.[id])
		.map(([id, v]) => {
			const farbe = FARBE[id] ?? GRAU;
			const reihe = {
				label: ergebnis.code[id].name ?? id,
				wert: v.totalGzip,
				farbe,
				stapel: [
					{ name: 'Skripte', wert: v.scriptGzip, farbe },
					{ name: 'Gestaltung und Schriften', wert: v.totalGzip - v.scriptGzip, farbe: 'color-mix(in srgb, ' + farbe + ' 45%, white)' },
				],
			};
			if (v.noBadge) reihe.max = Math.max(v.totalGzip, v.noBadge.totalGzip);
			return reihe;
		});
	teile.push(
		abschnitt(
			'2',
			'Ganze Prüfseiten: geladene Größe (gzip)',
			'Aus <a href="../ERGEBNIS.md">ERGEBNIS.md</a>: dieselbe Vorgabe (Tag-Eingabe und Datei-Upload) auf drei Basen, Skripte und Gestaltung/Schriften gestapelt.',
			balken(reihen, { titel: 'Geladene Größe der Prüfseiten', einheit: 'KB' }) +
				`<p class="hinweis">Fink ist die veröffentlichte npm-Fassung (@fink-ui/react und @fink-ui/components, KoliBri 5.0.0-beta.3 eingebündelt); die alte Messung des gleichen Fink-Codes auf KoliBri 4.7.0-rc.1 lag bei 563 KB (Git-Stand vom 24.11.2026).</p>`,
		),
	);
}

// 3. Herkunft der geladenen Bytes
if (sourcemap?.loaded) {
	const varianten = Object.entries(sourcemap.loaded).filter(([, v]) => Object.keys(v.groups).length);
	const alleGruppen = [
		...new Set(varianten.flatMap(([, v]) => Object.keys(v.groups))),
	].sort((a, b) => Math.max(...varianten.map(([, v]) => v.groups[b]?.gzip ?? 0)) - Math.max(...varianten.map(([, v]) => v.groups[a]?.gzip ?? 0)));
	const top = alleGruppen.slice(0, 6);
	const rest = alleGruppen.slice(6);
	const stapelfarben = ['#0b57d0', '#e37400', '#188038', '#a142f4', '#c5221f', '#00796b', '#b0bec5'];
	const reihen = varianten.map(([id, v], i) => {
		const summe = Object.values(v.groups).reduce((n, g) => n + g.gzip, 0);
		const stapel = top.map((g, gi) => ({ name: g, wert: v.groups[g]?.gzip ?? 0, farbe: stapelfarben[gi] }));
		const restSum = rest.reduce((n, g) => n + (v.groups[g]?.gzip ?? 0), 0);
		if (restSum > 0) stapel.push({ name: 'übrige Gruppen', wert: restSum, farbe: '#cfd8dc' });
		return { label: v.name ?? id, wert: summe, stapel, max: summe };
	});
	const legende = top
		.map((g, gi) => `<span class="legende"><span class="chip" style="background:${stapelfarben[gi]}"></span>${g}</span>`)
		.join('') + `<span class="legende"><span class="chip" style="background:#cfd8dc"></span>übrige Gruppen</span>`;
	teile.push(
		abschnitt(
			'3',
			'Woher die Größe kommt: Herkunft der geladenen Bytes',
			'Aus <a href="../SOURCEMAP.md">SOURCEMAP.md</a>: geladene Skripte nach Herkunft, gzip, je Variante. Das Fink-npm-Paket liefert keine Source Maps — seine Anteile sind über die Chunk-Namen zugeordnet.',
			`<div class="legende-zeile">${legende}</div>` + balken(reihen, { titel: 'Herkunft der geladenen Bytes', einheit: 'KB' }),
		),
	);
}

// 4. Eigener Code
if (ergebnis?.code) {
	const reihen = Object.entries(ergebnis.code).map(([id, v]) => ({
		label: v.name ?? id,
		wert: v.total,
		farbe: FARBE[id] ?? GRAU,
		stapel: [
			{ name: 'Logik und Texte', wert: v.logic, farbe: FARBE[id] ?? GRAU },
			{ name: 'Gestaltung (CSS)', wert: v.style, farbe: 'color-mix(in srgb, ' + (FARBE[id] ?? GRAU) + ' 45%, white)' },
		],
	}));
	teile.push(
		abschnitt(
			'4',
			'Eigener Code je Variante (Zeilen)',
			'Aus <a href="../ERGEBNIS.md">ERGEBNIS.md</a>: Zeilen ohne Leerzeilen und Kommentare, Logik und Gestaltung getrennt.',
			balken(reihen, { titel: 'Eigener Code je Variante', einheit: 'Zeilen', skala: 1 }),
		),
	);
}

// 5. Laufzeit
if (perf?.results) {
	const szenarien = Object.entries(perf.results);
	const farben = ['#0b57d0', '#e37400', '#188038', '#a142f4', '#c5221f'];
	const blöcke = szenarien
		.map(([sid, nachVariante], si) => {
			const reihen = Object.entries(nachVariante).map(([key, w], i) => {
				const streu = gegen?.summary?.[sid]?.[key]?.ms;
				return {
					label: key.replace(/^(\d)\./, '$1.').replace('-rc', ' rc').replace('-beta', ' beta'),
					wert: w.ms,
					farbe: farben[i % farben.length],
					streuung: streu ? { min: streu.min, max: streu.max } : undefined,
					max: streu ? streu.max : w.ms,
				};
			});
			const name = sid === 'ohne' ? 'Nur Komponenten ohne Icons' : 'Gemischt, mit und ohne Icons';
			return `<h3>${name} (Rendern, Median aus ${perf.runs} Läufen${gegen ? `, Streuspanne aus der Gegenmessung` : ''})</h3>` + balken(reihen, { titel: `Renderzeit ${name}`, einheit: 'ms', skala: 1 });
		})
		.join('');
	const heap = szenarien.map(([sid, nachVariante]) => ({ sid, reihen: Object.entries(nachVariante).map(([key, w]) => ({ key, mb: w.heapMb })) }));
	const heapZeilen = heap
		.map(
			(h) =>
				`<h3>JS-Speicher nach dem Rendern (${h.sid === 'ohne' ? 'ohne Icons' : 'gemischt'})</h3>` +
				balken(
					h.reihen.map((r, i) => ({ label: r.key.replace('-rc', ' rc').replace('-beta', ' beta'), wert: r.mb * 1048576, farbe: farben[i % farben.length], max: r.mb * 1048576 })),
					{ titel: 'JS-Speicher', einheit: 'MB', skala: 1048576 },
				),
		)
		.join('');
	teile.push(
		abschnitt(
			'5',
			'Laufzeit mit vielen Komponenten (KoliBri pur)',
			'Aus <a href="../PERF.md">PERF.md</a>: je Komponententyp 150 Elemente, KoliBri-Kern und Default-Theme ohne Fink, Chromium ohne Drosselung.',
			blöcke + heapZeilen,
		),
	);
}

const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Basisvergleich: alle Ergebnisse</title>
<style>
	body { font-family: system-ui, sans-serif; margin: 2rem auto; max-width: 1020px; color: #1f2933; padding: 0 1rem; line-height: 1.5; }
	h1 { font-size: 1.5rem; } h2 { font-size: 1.15rem; margin-top: 2.4rem; } h3 { font-size: 1rem; margin-bottom: 0.4rem; }
	p { font-size: 0.92rem; } a { color: #0b57d0; }
	section { margin-bottom: 3rem; }
	.quelle { color: #68727c; font-size: 0.88rem; }
	.hinweis { color: #4a5560; font-size: 0.9rem; }
	svg { width: 100%; height: auto; }
	.legende-zeile { display: flex; flex-wrap: wrap; gap: 0.4rem 1.1rem; margin: 0.4rem 0 0.8rem; }
	.legende { font-size: 0.85rem; color: #1f2933; display: inline-flex; align-items: center; gap: 0.4rem; }
	.chip { width: 0.85rem; height: 0.85rem; border-radius: 3px; display: inline-block; }
	code { background: #f1f3f4; padding: 0.1rem 0.3rem; border-radius: 3px; font-size: 0.85rem; }
</style>
</head>
<body>
${teile.join('\n')}
</body>
</html>
`;
writeFileSync(resolve(root, 'results/dashboard.html'), html);
console.log(`results/dashboard.html geschrieben (${teile.length - 1} Diagrammblöcke, Stand ${stand ?? 'unbekannt'}).`);
