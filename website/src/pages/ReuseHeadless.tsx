import type { ReactNode } from 'react';
import { FinkGrid, FinkPageHeader, FinkStatCard } from '@fink-ui/react';
import { t } from '../i18n';
import { Vollumfang } from './Vollumfang';
import { headlessErgebnis } from '../site/headless-ergebnis';

/**
 * Report „Headless-Vergleich“ — Leitfrage: Welche Basis trägt ein Design System wie Fink? KoliBri gegen vier
 * Headless-Bibliotheken, alle in der neuesten Fassung und in einem Messlauf erhoben. Alle Zahlen kommen aus
 * headless-ergebnis.ts, das das Experiment experiments/basis-vergleich erzeugt.
 */

const e = headlessErgebnis;
/** Fink- und KoliBri-Fassung des Messstands, aus den erzeugten Daten (z. B. „0.10.1“ und „5.0.0“). */
const finkVersion = e.finkTag.replace(/^v/, '');
const kolibriVersion = e.versionen.fink.match(/KoliBri ([^)]+)\)/)?.[1] ?? '';
/** Default-Theme allein, gzip: Probe probe/h-theme-default.ts mit probe/statisch.cjs (Vite 7.3.8), KoliBri 5.0.0, 28.12.2026. */
const THEME_KB = 61;

const VARIANTEN = [
	// Die Spalte „KoliBri“ ist die Realität: Fink auf KoliBri (npm-Fassung aus e.versionen), die Referenz und Vorgabe.
	{ id: 'fink', name: 'KoliBri', pruefName: 'Fink' },
	{ id: 'react-aria', name: 'React Aria', pruefName: 'React Aria' },
	{ id: 'lion', name: 'Lion', pruefName: 'Lion' },
	{ id: 'ark', name: 'Ark UI', pruefName: 'Ark UI' },
	{ id: 'base-ui', name: 'Base UI', pruefName: 'Base UI' },
] as const;
const HEADLESS = ['react-aria', 'lion', 'ark', 'base-ui'] as const;
const nameVon = (id: string) => VARIANTEN.find((v) => v.id === id)?.name ?? id;

const KOMPONENTEN = [
	{ id: 'input-text', titel: 'Pflichtfeld' },
	{ id: 'dialog', titel: 'Modaler Dialog' },
	{ id: 'tabs', titel: 'Tabs' },
	{ id: 'table-stateful', titel: 'Sortierbare Tabelle' },
	{ id: 'calendar', titel: 'Monatskalender' },
] as const;

const SEITEN = ['leer', 'input-text', 'dialog', 'tabs', 'table-stateful', 'calendar', 'alle'] as const;
type Seite = (typeof SEITEN)[number];

const zahl = (n: number | null | undefined) => (typeof n === 'number' ? n.toLocaleString('de-DE') : '–');
const kb = (n: number | null | undefined) => (typeof n === 'number' ? `${n.toLocaleString('de-DE')} KB` : '–');

/** Prüfkategorien einer Variante (die Rohdaten sind nach dem Anzeigenamen der Variante geschlüsselt). */
const LEER = { bestanden: 0, abweichung: 0, schwankend: 0, fehlgeschlagen: 0, 'baustein-fehlt': 0, 'pruefstand-grenze': 0 };
const pruef = (pruefName: string) => ({ ...LEER, ...e.pruefungen[pruefName] });
const gesamt = Object.fromEntries(VARIANTEN.map((v) => [v.id, pruef(v.pruefName)]));
const stabilGesamt = VARIANTEN.reduce((n, v) => n + gesamt[v.id].bestanden, 0);
const laeufeGesamt = VARIANTEN.reduce(
	(n, v) => n + gesamt[v.id].bestanden + gesamt[v.id].abweichung + gesamt[v.id].schwankend + gesamt[v.id].fehlgeschlagen,
	0,
);
const offenGesamt = VARIANTEN.reduce((n, v) => n + gesamt[v.id]['baustein-fehlt'] + gesamt[v.id]['pruefstand-grenze'], 0);

/** Summen der Hochrechnung mit offenen Posten. */
const summeMitOffen = (v: string) => ({ summe: e.hochrechnung.summen[v], offen: e.hochrechnung.offen[v] ?? [] });

/** Fairer Vergleich: nur die Arten, die eine Basis selbst belegt hat, gegen den KoliBri-Weg auf denselben Arten. */
const gleichVergleich = HEADLESS.map((v) => {
	const arten = e.hochrechnung.arten.filter((r) => typeof r[v] === 'number');
	return {
		id: v,
		n: arten.reduce((n, r) => n + r.n, 0),
		summe: arten.reduce((n, r) => n + (r[v] ?? 0), 0),
		kolibri: arten.reduce((n, r) => n + r.fink, 0),
	};
});

/** Der Kalender als einziger direkt gemessener Fall mit weniger Code auf einer alternativen Basis. */
const kalenderFink = e.code.calendar?.fink ?? 0;
const kalenderWerte = ['react-aria', 'lion', 'ark'].map((v) => e.code.calendar?.[v] ?? 0);
const kalenderMin = Math.min(...kalenderWerte);
const kalenderMax = Math.max(...kalenderWerte);
const andereBausteine = KOMPONENTEN.filter((k) => k.id !== 'calendar').flatMap((k) => HEADLESS.map((v) => e.code[k.id]?.[v] ?? 0));
const andereMin = Math.min(...andereBausteine);
const andereMax = Math.max(...andereBausteine);

/** Bestand: alle Bausteine, davon 1:1 von KoliBri übernommen und eigene Fink-Bausteine. */
const alleBausteine = e.hochrechnung.arten.reduce((n, r) => n + r.n, 0);
const uebernommen = e.hochrechnung.arten.reduce((n, r) => n + r.adoptiert, 0);
const eigeneBausteine = e.hochrechnung.arten.reduce((n, r) => n + r.eigen, 0);

/** Gesamtgröße je Basis nach Modell A (Modell des Berichts): Verhaltensarten plus Anzeige-Schicht. */
const m = e.modelle;
const ruheZeile = e.hochrechnung.arten.find((r) => r.art === 'ruhe')!;
const anzeigeKolibri = ruheZeile.fink;
const anzeigeHeadless = anzeigeKolibri + m.anzeigeAdoptiertA;
const gesamtZeilen = [
	{ id: 'fink', verhalten: m.kolibri - anzeigeKolibri, anzeige: anzeigeKolibri, gesamt: m.kolibri },
	...HEADLESS.map((v) => ({ id: v, verhalten: m.A[v] - anzeigeHeadless, anzeige: anzeigeHeadless, gesamt: m.A[v] })),
];

/** Spanne des Mehraufwands über alle drei Modelle; die Untergrenze rechnet die Fink-Overrides der KoliBri-Seite zu. */
const alleModellWerte = (['A', 'B', 'C'] as const).flatMap((k) => HEADLESS.map((v) => m[k][v]));
const mehrMin = Math.min(...HEADLESS.map((v) => m.C[v])) - m.kolibriMitOverrides;
const mehrMax = Math.max(...alleModellWerte) - m.kolibri;
const rundeHundert = (n: number) => Math.round(n / 100) * 100;
const eigenMin = Math.min(...alleModellWerte);
const eigenMax = Math.max(...alleModellWerte);
const modellASpanne = [Math.min(...HEADLESS.map((v) => m.A[v])) - m.kolibri, Math.max(...HEADLESS.map((v) => m.A[v])) - m.kolibri];

/**
 * Auslieferung: jede Seite ist ein eigener Build (Fink, Headless und KoliBri pur ohne Fink). Base UI hat keinen
 * Kalender; seine Kalender-Seite zeigt nur den Hinweis und zählt deshalb nicht.
 */
const geladen = (s: Seite, v: string) => (s === 'calendar' && v === 'base-ui' ? undefined : e.geladen[`stichprobe/${s}-${v}`]?.ohneSchriften);
const LADE_SPALTEN: { id: string; name: string; wert: (s: Seite) => number | undefined }[] = [
	{ id: 'fink', name: `Fink ${finkVersion} (React-Adapter)`, wert: (s) => geladen(s, 'fink') },
	{ id: 'kolibri-react', name: 'KoliBri pur, React-Adapter', wert: (s) => e.kolibriPur.react[s] },
	{ id: 'kolibri-ce', name: 'KoliBri pur, React-Adapter ohne Lazy-Loader', wert: (s) => e.kolibriPur.reactOhneLoader[s] },
	{ id: 'kolibri-wc', name: 'KoliBri pur, Web Components', wert: (s) => e.kolibriPur.wc[s] },
	...HEADLESS.map((v) => ({ id: v, name: nameVon(v), wert: (s: Seite) => geladen(s, v) })),
];
/** Zuwachs gegenüber der leeren Seite: was die Bausteine selbst kosten, ohne Grundlast. */
const EINZELSEITEN = ['input-text', 'dialog', 'tabs', 'table-stateful'] as const;
const zuwachsZeilen = LADE_SPALTEN.map((sp) => {
	const leer = sp.wert('leer') ?? 0;
	const einzeln = EINZELSEITEN.map((s) => (sp.wert(s) ?? leer) - leer);
	return { id: sp.id, name: sp.name, leer, einzelnMin: Math.min(...einzeln), einzelnMax: Math.max(...einzeln), alle: (sp.wert('alle') ?? leer) - leer };
});
const SEITEN_TITEL: Record<Seite, string> = {
	leer: 'Leere Seite (Grundlast)',
	'input-text': 'Pflichtfeld',
	dialog: 'Modaler Dialog',
	tabs: 'Tabs',
	'table-stateful': 'Sortierbare Tabelle',
	calendar: 'Monatskalender',
	alle: 'Volle Seite (die vier gemeinsamen Bausteine)',
};
const alleHeadless = HEADLESS.map((v) => geladen('alle', v) ?? 0);
const headlessAlleMin = Math.min(...alleHeadless);
const headlessAlleMax = Math.max(...alleHeadless);
const kolibriWcAlle = e.kolibriPur.wc.alle;
const kolibriReactAlle = e.kolibriPur.react.alle;
const kolibriCeAlle = e.kolibriPur.reactOhneLoader.alle;
/** Der React-Weg lädt KoliBri zweimal: Lazy-Loader und den Custom-Elements-Build, den der Adapter importiert. */
const doppelterBuild = kolibriReactAlle - kolibriCeAlle;
const finkAlle = geladen('alle', 'fink') ?? 0;
const finkLeer = geladen('leer', 'fink') ?? 0;
const abstandMin = kolibriWcAlle - headlessAlleMax;
const abstandMax = kolibriWcAlle - headlessAlleMin;
/** Fink lädt KoliBri nur einmal (native Wrapper statt Adapter-Re-Exporte); Referenz ist deshalb KoliBri pur mit
 * einmal geladenem KoliBri, also der React-Adapter ohne Lazy-Loader. */
const finkSchichtLeer = finkLeer - e.kolibriPur.reactOhneLoader.leer;
const finkSchichtAlle = finkAlle - kolibriCeAlle;
const adapterAufschlag = kolibriReactAlle - kolibriWcAlle;
const finkSchriften = Math.max(...SEITEN.map((s) => e.geladen[`stichprobe/${s}-fink`]?.schriften ?? 0));
const sterne = e.sterne;
const einzelImport = e.adapterProbe.find((p) => p.import.includes('@fink-ui/react'));
const einzelImportKolibri = e.adapterProbe.find((p) => p.import.includes('@public-ui/react'));
const paar = e.paarUmfang;
const mehrumfang = (teil: string) => paar.mehrumfang.find((x) => x.was.startsWith(teil))?.zeilen;
/** Prüfungen der KoliBri-Spalte (Fink-Seiten): bestanden und alle laufenden. */
const kolibriBestanden = gesamt.fink.bestanden;
const kolibriLaufend = gesamt.fink.bestanden + gesamt.fink.abweichung + gesamt.fink.schwankend + gesamt.fink.fehlgeschlagen;

/** Was jede Basis für ein Design System mitbringt, bevor der erste Baustein gebaut wird. */
const basisRows = [
	{
		merkmal: 'Verhalten und Logik',
		zellen: {
			fink: 'Semantik und Verhalten in 50 von 97 Bausteinen, darunter die sortierbare Tabelle',
			'react-aria': 'tief, zum Beispiel Datum mit Zeitzonen, Tabelle, Drag & Drop, Virtualisierung',
			lion: 'Formulare, Kalender und Datumswahl, Overlays, Combobox, Datei-Upload',
			ark: 'breit, zum Beispiel Datum, Tag-Eingabe, Datei-Upload, Tour, Splitter, PIN-Eingabe, Karussell',
			'base-ui': 'Grundbausteine samt Combobox und Einmalcode-Feld, keine Datumswahl, keine Tabelle',
		},
	},
	{
		merkmal: 'Gestaltung, Layout, Hochkontrastmodus',
		zellen: {
			fink: 'Theme mit komplettem Layout, Hochkontrastmodus in jeder Komponente',
			'react-aria': 'nichts — das Design System baut und prüft es selbst',
			lion: 'nichts — das Design System baut und prüft es selbst',
			ark: 'nichts — das Design System baut und prüft es selbst',
			'base-ui': 'nichts — das Design System baut und prüft es selbst',
		},
	},
	{
		merkmal: 'Anzeige-Bausteine (Alert, Badge, Card und 12 weitere)',
		zellen: {
			fink: '15 von 15, gestaltet',
			'react-aria': 'Verhalten für Meter, Fortschritt, Toolbar, Überschrift; ungestaltet',
			lion: 'Icon und Fortschritt; ungestaltet',
			ark: 'Avatar und Fortschritt; ungestaltet',
			'base-ui': 'Avatar, Meter, Fortschritt, Toolbar; ungestaltet',
		},
	},
	{
		merkmal: 'Übersetzungen',
		zellen: {
			fink: 'integriert, erweiterbar',
			'react-aria': 'über 30 Sprachen',
			lion: '16 Sprachen, vom Träger gepflegt',
			ark: 'englische Standardtexte, je Komponente überschreibbar',
			'base-ui': 'nicht enthalten, Texte über Eigenschaften',
		},
	},
	{
		merkmal: 'Frameworks',
		zellen: {
			fink: 'Angular, Vue, React, reines HTML (Web Components)',
			'react-aria': 'React',
			lion: 'Angular, Vue, React, reines HTML (Web Components, Lit)',
			ark: 'React, Vue, Solid, Svelte',
			'base-ui': 'React',
		},
	},
	{
		merkmal: 'Gemeinde (GitHub-Sterne)',
		zellen: {
			fink: `${zahl(sterne.fink)} (ITZBund)`,
			'react-aria': `${zahl(sterne['react-aria'])} (Adobe)`,
			lion: `${zahl(sterne.lion)} (ING)`,
			ark: `${zahl(sterne.ark)} (Chakra-Team)`,
			'base-ui': `${zahl(sterne['base-ui'])} (MUI-Umfeld)`,
		},
	},
] as const;

/** Optimierungsplan, nach gemessener Wirkung sortiert; nur offene Hebel. */
const PLAN = [
	{
		prio: 'F1',
		issues: [],
		an: 'Fink',
		hebel:
			'Die Fink-Schicht über KoliBri verschlanken: die Theme-Verwaltung nur laden, wenn eine Seite Themes wechselt, und die kleinen Zusatzmodule der Registrierung prüfen.',
		wirkung: t(
			'Fink lädt {{leer}} KB mehr als KoliBri pur mit einmal geladenem KoliBri (volle Seite: {{alle}} KB). Größter Posten der leeren Seite ist die Theme-Verwaltung (theme-store, 23 KB); der Rest verteilt sich auf kleine Module wie i18n, bem-registry, prop.validators und devtools, keines über 5 KB. Das Stylesheet der Seite wiegt 2 KB.',
			{ leer: zahl(finkSchichtLeer), alle: zahl(finkSchichtAlle) },
		),
		status: 'gemessen',
	},
	{
		prio: 'K1',
		issues: [11956],
		an: 'KoliBri',
		hebel: 'Theme-Stile je Komponente nachladen statt das ganze Theme beim Registrieren.',
		wirkung: t(
			'Das Default-Theme wiegt allein {{theme}} KB gzip und lädt vollständig mit der leeren Seite — {{anteil}} % der {{leer}} KB von KoliBri pur. Nachladen beschränkt das auf die genutzten Bausteine.',
			{ theme: zahl(THEME_KB), anteil: zahl(Math.round((THEME_KB / e.kolibriPur.wc.leer) * 100)), leer: zahl(e.kolibriPur.wc.leer) },
		),
		status: 'gemessen (Theme), Wirkung geschätzt',
	},
	{
		prio: 'K2',
		issues: [11957],
		an: 'KoliBri',
		hebel: 'Datumswahl als Kernbaustein: Kalender-Raster mit Markierungen, Sperrtagen und Grenzen in kol-input-date.',
		wirkung: t('Größter Eigenbaustein von Fink ({{fink}} Zeilen); React Aria, Lion und Ark UI liefern die Logik ({{min}} bis {{max}} Zeilen Nachbau).', {
			fink: zahl(kalenderFink),
			min: zahl(kalenderMin),
			max: zahl(kalenderMax),
		}),
		status: 'gemessen',
	},
	{
		prio: 'K3',
		issues: [11658, 11659, 11661, 11662],
		an: 'KoliBri',
		hebel: 'Bedien-Bausteine aufnehmen, die Ark UI fertig mitbringt: Tag-Eingabe, Einmalcode, Segment-Auswahl, Splitter, Stepper, Tour, Bewertung, Karussell.',
		wirkung: t(
			'Finks zusammengesetzte Eingaben kosten {{zeilen}} eigene Zeilen in sechs Komponenten. Für Einmalcode, Segment-Auswahl, Bewertung und Splitter gibt es Issues; Tag-Eingabe, Stepper, Tour und Karussell haben keins.',
			{
				zeilen: zahl(e.hochrechnung.arten.find((r) => r.art === 'eingabe')?.fink),
			},
		),
		status: 'gemessen (Zeilen)',
	},
	{
		prio: 'K4',
		issues: [11958],
		an: 'KoliBri',
		hebel: 'kol-input-file um eine Dateiliste mit Entfernen je Datei und eine Größenbegrenzung ergänzen; Drag & Drop hat KoliBri schon.',
		wirkung:
			'Finks Datei-Upload legt 156 Zeilen Logik und 165 Zeilen CSS (Komponente und Theme) um fink-input-file; React Aria (DropZone, FileTrigger) und Lion (lion-input-file) bringen Drop-Zone und Dateiliste mit.',
		status: 'gemessen',
	},
	{
		prio: 'K5',
		issues: [11959],
		an: 'KoliBri',
		hebel:
			'Farbübergänge im Default-Theme entschärfen: color aus transition-property nehmen; Zustände, die Vorder- und Hintergrund tauschen, ohne oder mit höchstens 100 ms Übergang; bei prefers-reduced-motion: reduce überall transition: none.',
		wirkung:
			'62 Regeln im Default-Theme setzen transition-property: background-color, color, border-color mit 0,5 s; prefers-reduced-motion greift im Theme an 2 Stellen (gemessen). Tauscht ein Zustand Vorder- und Hintergrundfarbe, laufen beide Farben gleichzeitig ineinander und können in der Mitte fast gleich hell sein (gefolgert); eingeschwungen ist der Kontrast einwandfrei.',
		status: 'gemessen (Regeln), Wirkung gefolgert',
	},
	{
		prio: 'K6',
		issues: [11960],
		an: 'KoliBri',
		hebel: 'Prüfnachweise veröffentlichen: Screenreader-Matrix je Komponente und Abschluss des BITV-orientierten Verfahrens.',
		wirkung: 'Heute ist „geprüft“ ein laufendes Verfahren, kein Nachweis je Komponente; React Aria dokumentiert Tests mit Screenreadern.',
		status: 'Prozess',
	},
	{
		prio: 'K7',
		issues: [],
		an: 'KoliBri',
		hebel: 'Ökosystem stärken: Beispiele, Starter, Rezepte, Sichtbarkeit.',
		wirkung: t('{{kolibri}} Sterne gegen {{min}} bis {{max}}.', { kolibri: zahl(sterne.fink), min: zahl(sterne.lion), max: zahl(sterne['react-aria']) }),
		status: 'Prozess',
	},
	{
		prio: 'K8',
		issues: [11961],
		an: 'KoliBri',
		hebel: 'Idee: Fokus- und Tastaturmuster (Fokusfalle, Roving Tabindex) als exportierte Helfer.',
		wirkung: 'Nicht gemessen.',
		status: 'Idee',
	},
	{
		prio: 'K9',
		issues: [10915],
		an: 'KoliBri',
		hebel: 'Badge-Farben aus dem Theme: kol-badge feste Farbkombinationen je Theme geben, wie es das Issue zur Trennung von Badge und Chip vorsieht.',
		wirkung: t(
			'kol-badge nimmt nur Hex-Werte oder Farbpaare an und setzt sie als Inline-Style; Theme-Farben und CSS-Variablen kommen nicht an. Fink löst seine Token-Farben deshalb zur Laufzeit auf (utils/resolve-color.ts, 56 Zeilen, genutzt von Chip, Avatar-Gruppe und Status), allein im Chip {{zeilen}} Zeilen. Mit Varianten fällt das weg.',
			{ zeilen: zahl(paar.kolibriUmgehung) },
		),
		status: 'gemessen (Zeilen)',
	},
	{
		prio: 'K10',
		issues: [11953],
		an: 'KoliBri',
		hebel:
			'Fokus im Hochkontrastmodus vom gewählten Reiter unterscheidbar machen (kol-tabs): Der gewählte Reiter trägt dort schon ohne Fokus einen Rahmen, der wie die Fokusanzeige aussieht.',
		wirkung:
			'Die Fokus-Prüfung der Tabs scheitert auf KoliBri in allen drei Läufen: Mit erzwungenen Farben sind die Bildausschnitte des gewählten Reiters vor und nach dem Fokus gleich. KoliBri pur mit dem Default-Theme zeigt dasselbe; Fink erbt es. Alle vier Headless-Nachbauten bestehen die Prüfung.',
		status: 'gemessen',
	},
] as const;

/** Links auf KoliBri-Issues eines Hebels; ohne Issue ein Strich. */
function IssueLinks({ nummern }: { nummern: readonly number[] }) {
	if (nummern.length === 0) return <>–</>;
	return (
		<>
			{nummern.map((n, i) => (
				<span key={n}>
					{i > 0 && ', '}
					<a href={`https://github.com/public-ui/kolibri/issues/${n}`}>#{n}</a>
				</span>
			))}
		</>
	);
}

/** Tabelle mit Rollbereich und Kopfzeile; die erste Zelle jeder Zeile ist Zeilenkopf. */
function Tabelle({ id, kopf, zeilen }: { id: string; kopf: string[]; zeilen: ReactNode[][] }) {
	return (
		<div className="doc-table-wrap" tabIndex={0} role="region" aria-labelledby={`${id} ${id}-tabelle`}>
			<span id={`${id}-tabelle`} className="visually-hidden">
				{t('(Tabelle)')}
			</span>
			<table className="doc-table">
				<thead>
					<tr>
						{kopf.map((k) => (
							<th scope="col" key={k}>
								{k}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{zeilen.map((zeile, i) => (
						<tr key={i}>
							{zeile.map((zelle, j) =>
								j === 0 ? (
									<th scope="row" key={j}>
										{zelle}
									</th>
								) : (
									<td key={j}>{zelle}</td>
								),
							)}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

/** Report „Headless-Vergleich“: KoliBri gegen vier Headless-Basen für den Bau eines Design Systems. */
export function ReuseHeadless() {
	return (
		<div style={{ overflowX: 'clip' }}>
			<p className="report-back">
				<a href="#/reuse">{t('← Zurück zur Übersicht')}</a>
			</p>
			<FinkPageHeader
				_heading={t('Headless-Vergleich')}
				_description={t('Welche Basis trägt ein Design System wie Fink? KoliBri wird gegen React Aria, Lion, Ark UI und Base UI gestellt.')}
			/>
			<Vollumfang Tabelle={Tabelle} />
			<details className="section">
				<summary>{t('Frühere Stichprobe mit Teilumfang (Code- und Aufwandszahlen überholt)')}</summary>
				<FinkGrid _min="9.5rem">
					<FinkStatCard _level={2} _label={t('Stichprobe')} _value={t('5 Komponenten × 5 Basen')} _icons="codicon codicon-beaker" _tone="brand" />
					<FinkStatCard
						_level={2}
						_label={t('Stabil bestanden')}
						_value={`${stabilGesamt.toLocaleString('de-DE')} ${t('von')} ${laeufeGesamt.toLocaleString('de-DE')}`}
						_icons="codicon codicon-pass-filled"
						_tone="success"
					/>
					<FinkStatCard
						_level={2}
						_label={t('Mehraufwand Headless (Zeilen)')}
						_value={`${rundeHundert(mehrMin).toLocaleString('de-DE')} – ${rundeHundert(mehrMax).toLocaleString('de-DE')}`}
						_icons="codicon codicon-code"
						_tone="neutral"
					/>
					<FinkStatCard
						_level={2}
						_label={t('Mehr geladen, KoliBri mit einem Theme')}
						_value={`+${abstandMin.toLocaleString('de-DE')} – ${abstandMax.toLocaleString('de-DE')} KB`}
						_icons="codicon codicon-package"
						_tone="neutral"
					/>
					<FinkStatCard _level={2} _label={t('Messstand')} _value={e.stand} _icons="codicon codicon-clock" _tone="neutral" />
				</FinkGrid>

				<div className="section" aria-labelledby="wichtig">
					<h2 id="wichtig" className="visually-hidden">
						{t('Das Wichtigste zuerst')}
					</h2>
					<ul className="prose">
						<li>
							{t(
								'Verhalten: fast Gleichstand — {{stabil}} von {{laufend}} Prüfungen bestehen stabil, dazu 14 Kalender-Prüfungen ohne Baustein bei Base UI. Die einzige stabil gescheiterte Prüfung trifft KoliBri: Im Hochkontrastmodus ist der Fokus auf dem gewählten Reiter nicht zu sehen (K10). Weil die Vorgabe KoliBris eigenes Verhalten ist, ist das Bestehen der übrigen Prüfungen kein Vorsprung für KoliBri.',
								{ stabil: stabilGesamt.toLocaleString('de-DE'), laufend: laeufeGesamt.toLocaleString('de-DE') },
							)}
						</li>
						<li>
							{t('Code: Der KoliBri-Weg braucht für alle 97 Fink-Komponenten')} {rundeHundert(mehrMin).toLocaleString('de-DE')} {t('bis')}{' '}
							{rundeHundert(mehrMax).toLocaleString('de-DE')}{' '}
							{t(
								'Zeilen weniger eigenen Code als jede Headless-Basis — robust in drei Rechenmodellen, der Betrag hängt am Modell. Der Grund ist nicht bessere Logik, sondern dass KoliBri Gestaltung, Hochkontrastmodus, Rollen und Verkettung in 50 Bausteinen mitbringt.',
							)}
						</li>
						<li>
							{t(
								'Pflege: Jede eigene Zeile bleibt bei Fink — gepflegt, bei jedem Update geprüft, verantwortet. Für alle {{alle}} Komponenten sind das auf KoliBri {{kolibri}} Zeilen, auf den Headless-Basen {{min}} bis {{max}}. Beide Wege nutzen ihre Basis: Viele eigene Fink-Bausteine setzen sich aus KoliBri-Bausteinen zusammen, und die Headless-Basen liefern Verhalten für viele Bausteine. Der Unterschied ist, was obendrauf eigen bleibt — auf den Headless-Basen Gestaltung, Hochkontrastmodus und Texte in jedem Baustein. KI macht das Schreiben billig, die Prüfung durch Menschen und die Verantwortung nicht.',
								{ alle: zahl(alleBausteine), kolibri: zahl(m.kolibri), min: zahl(eigenMin), max: zahl(eigenMax) },
							)}
						</li>
						<li>
							{t(
								'Lade-Größe: KoliBri ist schwerer. Volle Seite mit den vier gemeinsamen Bausteinen, KoliBri mit genau einem Theme als Web Components: {{kolibri}} gegen {{min}} bis {{max}} auf den Headless-Basen. Fink {{version}} lädt auf derselben Seite {{fink}}: KoliBri {{kolibri}}, der React-Weg +{{react}} und die Fink-Schicht +{{schicht}}; KoliBri kommt dabei nur einmal an.',
								{
									kolibri: kb(kolibriWcAlle),
									min: kb(headlessAlleMin),
									max: kb(headlessAlleMax),
									version: finkVersion,
									fink: kb(finkAlle),
									react: kb(kolibriCeAlle - kolibriWcAlle),
									schicht: kb(finkSchichtAlle),
								},
							)}
						</li>
						<li>
							{t(
								'Tree-Shaking greift: Ein einzelner Import aus KoliBris React-Adapter lädt {{kb}} und {{klassen}} Komponentenklassen, nicht die ganze Bibliothek. Aus Finks React-Paket sind es {{finkKb}} ohne Komponentenklasse: Finks native Wrapper rendern nur den fink-*-Tag, die Definition kommt über die Registrierung.',
								{ kb: kb(einzelImportKolibri?.kb), klassen: zahl(einzelImportKolibri?.klassen), finkKb: kb(einzelImport?.kb) },
							)}
						</li>
					</ul>
				</div>

				<section className="section" aria-labelledby="headless-setup">
					<h2 id="headless-setup">{t('Das Experiment')}</h2>
					<p className="section-intro">
						{t(
							'Die Frage dahinter: Das gängige Modell „Headless-Bibliothek für Verhalten, eigenes CSS für Gestaltung“ gilt als der schnellere Weg. Für ein Design System mit 97 Komponenten, mehreren Frameworks und hohem Anspruch an Barrierefreiheit stimmt das vielleicht nicht. Fünf Komponenten aus fünf interaktiven Arten wurden deshalb je Basis als Baustein mit Eigenschaften neu gebaut:',
						)}
					</p>
					<ul className="prose">
						<li>
							<code>fink-input-text</code>
							{t(' — Pflichtfeld mit Hinweis, Fehlermeldung und Ereignissen (Art: einfache Bedien- und Formularelemente).')}
						</li>
						<li>
							<code>fink-dialog</code>
							{t(' — modaler Dialog mit Fokusfalle, Escape und Zurücksetzen des Fokus (Art: Überlagerungen).')}
						</li>
						<li>
							<code>fink-tabs</code>
							{t(' — Reiter mit Pfeiltasten-Führung und deaktiviertem Eintrag (Art: Navigation und Aufklapp-Struktur).')}
						</li>
						<li>
							<code>fink-table-stateful</code>
							{t(' — sortierbare Tabelle mit drei Sortierzuständen (Art: Datensammlungen und Tabellen).')}
						</li>
						<li>
							<code>fink-calendar</code>
							{t(' — Monatskalender mit Markierungen, gesperrten Tagen und Grenzen (Art: Datumswahl).')}
						</li>
					</ul>
					<p className="section-intro">
						{t(
							'Die Spielregeln: Die Vorgabe ist das Verhalten der Fink-Komponente. Alle Nachbauten übernehmen dieselben deutschen Texte und dieselbe Tastaturbedienung und stehen in den Fink-Tokens. Gezählt wird der Baustein (Logik, Gestaltung, interne Bedienwörter), nicht die anwendende Seite und keine Tests; der Code wird erst nach einheitlicher Formatierung gezählt, und der Fink-Code am selben Tag wie die geladenen Pakete ({{tag}}).',
							{ tag: e.finkTag },
						)}
					</p>
					<p className="section-intro">
						<strong>{t('Versionen:')}</strong>{' '}
						{t(
							'Alle Basen laufen in ihrer neuesten Fassung vom {{stand}}: Fink {{fink}}, {{aria}}, {{lion}}, {{ark}}, {{base}} (Paket @base-ui/react), dazu React 19.3.1. Alle KoliBri-Seiten, auch Fink {{fink}}, laufen mit KoliBri {{kolibri}}. Fink registriert nur das eigene Theme; gemessen wird also mit genau einem Theme.',
							{
								stand: e.stand,
								fink: finkVersion,
								aria: e.versionen['react-aria'],
								lion: e.versionen.lion,
								ark: e.versionen.ark,
								base: e.versionen['base-ui'],
								kolibri: kolibriVersion,
							},
						)}
					</p>
					<p className="section-intro">
						{t(
							'Geprüft wird je Komponente derselbe Satz von Verhaltensprüfungen — Aufbau, Tastatur, Auswahl und Meldungen — plus vier allgemeine Prüfungen: axe-core (WCAG 2.2 AA, EN 301 549, Best Practices), deutsche Texte, Reflow bei 320 Pixeln und keine Konsolenfehler. Die Prüfungen laufen dreimal ohne Wiederholungen; „bestanden“ heißt dreimal bestanden, sonst steht die Prüfung als schwankend oder fehlgeschlagen im Protokoll. Ausnahmen tragen einen Grund: „Baustein fehlt“ (die Basis hat nichts dafür), „Prüfstandsgrenze“ (der Prüfstand kann es nicht messen) oder „Abweichung“ (der Nachbau erfüllt die Vorgabe nicht; die Prüfung läuft und muss scheitern).',
						)}
					</p>
					<p className="section-intro">
						<strong>{t('Offen benannt:')}</strong>{' '}
						{t(
							'Die Vorgabe ist KoliBris Verhalten, also besteht KoliBri seine eigenen Verhaltensprüfungen zwangsläufig. Unabhängig von KoliBri sind nur axe-core, Reflow, Konsolenfehler und die Fokusanzeige im Hochkontrastmodus. Die Nachbauten bilden nur den geprüften Ausschnitt nach — die Tabelle etwa ohne Blättern, Auswahl und Spalteneinstellungen —, was die Headless-Werte eher drückt. Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams; jede Aussage zugunsten von KoliBri ist deshalb an Rohdaten des Experiments belegt.',
						)}
					</p>
				</section>

				<section className="section" aria-labelledby="headless-basen">
					<h2 id="headless-basen">{t('Die Basen im Vergleich')}</h2>
					<p className="section-intro">
						{t(
							'Fünf Basen, dieselbe Aufgabe: das Verhalten von fünf Fink-Komponenten als Baustein mit Eigenschaften bereitstellen. Diese Tabelle zeigt, was jede Basis schon liefert, bevor der erste Baustein gebaut wird — die Messabschnitte darunter zeigen, was der Bau dann kostet.',
						)}
					</p>
					<Tabelle
						id="headless-basen"
						kopf={[t('Mitgebracht von der Basis'), ...VARIANTEN.map((v) => t(v.name))]}
						zeilen={[
							[t('Version (Messstand)'), ...VARIANTEN.map((v) => e.versionen[v.id])],
							...basisRows.map((row) => [t(row.merkmal), ...VARIANTEN.map((v) => t(row.zellen[v.id]))]),
						]}
					/>
					<p className="small muted">
						{t(
							'Sterne: GitHub, Stand {{stand}} (KoliBri: public-ui/kolibri, React Aria: adobe/react-spectrum). {{base}} ist auf Kalender und Tabelle geprüft: Beides fehlt. Weitere Headless-Bibliotheken (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) sind als Kandidaten geprüft, aber nicht gemessen; die Auswahl ist im Experiment dokumentiert (VARIANTEN-AUSWAHL.md).',
							{ stand: e.stand, base: e.versionen['base-ui'] },
						)}
					</p>
				</section>

				<section className="section" aria-labelledby="headless-code">
					<h2 id="headless-code">{t('Schritt 1 · Aufwand: eigener Code je Baustein')}</h2>
					<p className="section-intro">
						<strong>{t('Was wäre, wenn Fink mit alternativen Headless-Bibliotheken umgesetzt worden wäre?')}</strong>{' '}
						{t(
							'Genau das misst der Rest dieser Seite: Jede Spalte ist Fink auf dieser Basis — die KoliBri-Spalte ist die Realität (Fink {{fink}}), die anderen vier Spalten sind die Nachbauten mit denselben fünf Komponenten, derselben Vorgabe und denselben Prüfungen.',
							{ fink: finkVersion },
						)}
					</p>
					<Tabelle
						id="headless-code"
						kopf={[t('Komponente'), ...VARIANTEN.map((v) => t(v.name))]}
						zeilen={[
							...KOMPONENTEN.map((k) => [t(k.titel), ...VARIANTEN.map((v) => zahl(e.code[k.id]?.[v.id]))]),
							[
								t('Tag-Eingabe und Datei-Upload (zusammen)'),
								...VARIANTEN.map((v) =>
									v.id === 'fink'
										? t('{{gezaehlt}} ({{gleich}} bei gleichem Umfang)', { gezaehlt: zahl(paar.gezaehlt), gleich: zahl(paar.gleicherUmfang) })
										: zahl(e.code['paar']?.[v.id]),
								),
							],
						]}
					/>
					<p className="section-intro">
						<strong>{t('Warum braucht Fink bei Tag-Eingabe und Datei-Upload mehr Zeilen?')}</strong>{' '}
						{t(
							'Gezählt sind {{gezaehlt}} Zeilen, davon gehen {{mehr}} über die gemeinsame Vorgabe hinaus: Sprachwechsel zur Laufzeit ({{sprache}}), ein Chip, der auch als umschaltbarer Filter mit Anzahl und Icons dient ({{chip}}), und Farbhelfer, die andere Fink-Komponenten nutzen ({{helfer}}). Bei gleichem Umfang bleiben {{gleich}} gegen {{aria}} (React Aria) und {{lion}} (Lion). Den Rest erklären zwei Dinge: {{umgehung}} Zeilen Farbauflösung, weil kol-badge nur Hex-Werte annimmt und keine Farben aus dem Theme (K9), und die Drop-Zone mit Dateiliste, die KoliBri nicht hat — kol-input-file ist nur das Dateifeld, während React Aria (DropZone, FileTrigger) und Lion (lion-input-file) beides mitbringen (K4).',
							{
								gezaehlt: zahl(paar.gezaehlt),
								mehr: zahl(paar.gezaehlt - paar.gleicherUmfang),
								sprache: zahl(mehrumfang('Sprachwechsel')),
								chip: zahl(mehrumfang('Umschaltbarer')),
								helfer: zahl(mehrumfang('Farbhelfer')),
								gleich: zahl(paar.gleicherUmfang),
								aria: zahl(e.code['paar']?.['react-aria']),
								lion: zahl(e.code['paar']?.lion),
								umgehung: zahl(paar.kolibriUmgehung),
							},
						)}
					</p>
					<p className="small muted">
						{t(
							'Zeilen ohne Tests, ohne Leerzeilen und Kommentare, erst nach einheitlicher Formatierung gezählt. Die KoliBri-Spalte zählt bei den vier 1:1-Bausteinen 0 (die Basis liefert sie, registriert unter dem Fink-Präfix) und beim Kalender die eigenen Quellen samt deutscher Texte und des ganzen Helfers utils/shared.ts ({{kalender}}); die Hochrechnung verteilt den Helfer nach tatsächlichen Importen und zählt deshalb weniger. Ganz ohne Gestaltung ist die KoliBri-Spalte nicht: Fink legt {{overrides}} Zeilen Theme-Overrides über das Default-Theme von KoliBri ({{eintraege}} Theme-Einträge); sie stehen in Schritt 5. Tag-Eingabe und Datei-Upload sind eine zusätzliche Prüfseite, nur auf KoliBri, React Aria und Lion gebaut; die KoliBri-Spalte zählt dort Tag-Eingabe, Chip, Datei-Upload und die genutzten Helfer samt Texten. Kein Baustein: Base UI liefert keine Datumswahl; ein Nachbau wäre eine Neuentwicklung und kein Messwert.',
							{ kalender: zahl(kalenderFink), overrides: zahl(e.overrides.zeilen), eintraege: zahl(e.overrides.eintraege) },
						)}
					</p>
				</section>

				<section className="section" aria-labelledby="headless-pruefungen">
					<h2 id="headless-pruefungen">{t('Schritt 2 · Prüfungen (drei Läufe ohne Wiederholungen)')}</h2>
					<Tabelle
						id="headless-pruefungen"
						kopf={[t('Variante'), t('bestanden (3/3)'), t('Abweichung'), t('schwankend'), t('fehlgeschlagen'), t('Baustein fehlt'), t('Prüfstandsgrenze')]}
						zeilen={VARIANTEN.map((v) => [
							t(v.name),
							...(['bestanden', 'abweichung', 'schwankend', 'fehlgeschlagen', 'baustein-fehlt', 'pruefstand-grenze'] as const).map((k) =>
								gesamt[v.id][k].toLocaleString('de-DE'),
							),
						])}
					/>
					<ul className="prose">
						<li>
							{t(
								'Die Headless-Basen bestehen jede laufende Prüfung in allen drei Läufen; zusammen {{stabil}} von {{laufend}}, dazu {{offen}} Prüfungen ohne Baustein. Kein Ergebnis schwankt zwischen den Läufen.',
								{ stabil: stabilGesamt.toLocaleString('de-DE'), laufend: laeufeGesamt.toLocaleString('de-DE'), offen: offenGesamt.toLocaleString('de-DE') },
							)}
						</li>
						<li>
							{t(
								'Base UI liefert keinen Kalender: Die 14 Kalender-Prüfungen laufen für diese Basis nicht (Baustein fehlt), sie zählen weder als bestanden noch als Fehler.',
							)}
						</li>
						<li>
							{t(
								'KoliBri besteht {{bestanden}} von {{laufend}}. Die eine Prüfung scheitert stabil in allen drei Läufen: Bei den Tabs ist der Fokus auf dem gewählten Reiter im Hochkontrastmodus nicht zu sehen, weil der gewählte Reiter dort schon ohne Fokus einen gleich aussehenden Rahmen trägt. KoliBri pur mit dem Default-Theme zeigt dasselbe, Fink erbt es (Hebel K10).',
								{ bestanden: zahl(kolibriBestanden), laufend: zahl(kolibriLaufend) },
							)}
						</li>
						<li>
							{t(
								'Die bestandenen Prüfungen belegen keinen Vorsprung von KoliBri: Die Vorgabe ist KoliBris eigenes Verhalten. Belegt ist, dass die Headless-Basen dieses Verhalten vollständig erreichen.',
							)}
						</li>
						<li>
							{t(
								'Übergänge: axe prüft den eingeschwungenen Zustand. KoliBris Default-Theme blendet Hintergrund, Text und Rahmen über 0,5 s; der Prüfstand wartet deshalb vor jeder axe-Prüfung 600 ms, für alle Basen gleich. Der Übergang steht als Hebel K5 im Optimierungsplan.',
							)}
						</li>
					</ul>
					<h3>{t('Was die Prüfungen zur Barrierefreiheit bedeuten')}</h3>
					<p className="section-intro">
						{t(
							'Gemessen wird gegen eine Kette von Regelwerken: WCAG 2.2 AA ist der internationale Standard des W3C; EN 301 549 ist die europäische Norm für digitale Barrierefreiheit und übernimmt die WCAG-Kriterien; die BITV 2.0 macht sie für öffentliche Stellen in Deutschland verbindlich. Der Prüfstand folgt der Kette auf der Technikebene und prüft gegen die A- und AA-Kriterien von WCAG 2.0 und 2.1, die AA-Kriterien von WCAG 2.2, gegen EN 301 549 und die axe-Best-Practices (Tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, EN-301-549, best-practice). Die Verhaltensprüfungen verlangen dazu Rollen, verknüpfte Beschriftungen und Fehlermeldungen am fertigen Baustein.',
						)}
					</p>
					<ul className="prose">
						<li>
							{t(
								'axe-core liest den gerenderten DOM und prüft ihn in allen relevanten Zuständen: geladen, nach der Interaktion, mit angezeigter Fehlermeldung. Regeln, die axe nicht abschließend beurteilen kann, zählen nicht als Fund; sie stehen als Hinweis im Protokoll.',
							)}
						</li>
						<li>
							{t(
								'Die Tastatur-Prüfungen bedienen jeden Baustein mit echten Tastenbefehlen: Tab, Pfeiltasten, Enter, Escape, Pos1 und Ende, Bild auf und Bild ab. So ist belegt, dass der Baustein ohne Maus funktioniert.',
							)}
						</li>
						<li>
							{t(
								'Die Fokus-Prüfung schaltet erzwungene Farben ein, den Modus, den Windows als Kontrastmodus anbietet, und vergleicht Bildschirmausschnitte. Sie belegt, dass eine Fokusanzeige erscheint; wie kontrastreich sie ausfällt, sagt sie nicht.',
							)}
						</li>
						<li>{t('Der Reflow prüft bei 320 Pixeln Fensterbreite, dass nichts seitlich scrollt (WCAG 1.4.10).')}</li>
					</ul>
					<p className="section-intro">
						<strong>{t('Was „bestanden“ nicht beweist:')}</strong>{' '}
						{t(
							'Automatisierbar ist nur ein Teil der WCAG-Kriterien. Ob ein Screenreader einen Baustein verständlich vorliest, ob die Bedienung mit Braillezeile oder Sprachsteuerung gelingt, erfasst der Prüfstand nicht; es gibt keine Prüfung mit Menschen, und alle Läufe laufen nur in Chromium. „Bestanden“ heißt darum genau dies: Dieser Prüfstand hat in drei Läufen nichts gefunden. Es ist kein Zertifikat. Für KoliBri steht daneben ein laufendes BITV-orientiertes Prüfverfahren des Trägers; React Aria gibt an, seine Komponenten mit Screenreadern zu testen. Beides ersetzt nicht die Prüfung der konkreten Anwendung.',
						)}
					</p>
				</section>

				<section className="section" aria-labelledby="headless-auslieferung">
					<h2 id="headless-auslieferung">{t('Schritt 3 · Auslieferung: was die Seite lädt')}</h2>
					<p className="section-intro">
						{t(
							'Gemessen wird die ganze Seite in Chromium, gzip, ohne Schriften. Jede Seite ist ein eigener Build, so wie eine Anwendung mit genau dieser Seite ausgeliefert würde; so lädt keine Seite Code mit, den nur eine andere braucht. Fink {{fink}} registriert nur das Fink-Theme und wird über seinen React-Adapter eingebunden. Daneben steht KoliBri pur als Referenz: KoliBri {{kolibri}} mit genau einem Theme (@public-ui/theme-default), denselben Tokens und derselben Methode — mit KoliBris React-Adapter plus Lazy-Loader, mit dem Adapter ohne Lazy-Loader (so sieht es KoliBris Anleitung für Adapter vor: register mit [] statt des Loaders) und als reine Web Components, ohne Fink. Die volle Seite enthält die vier Bausteine, die alle Basen und KoliBri haben; der Kalender steht in einer eigenen Zeile, weil weder KoliBri noch Base UI einen haben.',
							{ fink: finkVersion, kolibri: kolibriVersion },
						)}
					</p>
					<Tabelle
						id="headless-auslieferung"
						kopf={[t('Seite'), ...LADE_SPALTEN.map((s) => t(s.name))]}
						zeilen={SEITEN.map((s) => [t(SEITEN_TITEL[s]), ...LADE_SPALTEN.map((sp) => kb(sp.wert(s)))])}
					/>
					<p className="small muted">
						{t(
							'Die Fink-Seiten laden zusätzlich Schriften (bis {{schriften}}). Alle React-Seiten — Fink, KoliBri mit Adapter, React Aria, Ark UI, Base UI — tragen die React-Laufzeit, KoliBri als Web Components und Lion keine. Das Default-Theme von KoliBri wiegt allein {{theme}} KB gzip, {{anteil}} % der leeren Web-Components-Seite. Lions Bibliothek lädt erst mit dem ersten Baustein.',
							{ schriften: kb(finkSchriften), theme: zahl(THEME_KB), anteil: zahl(Math.round((THEME_KB / e.kolibriPur.wc.leer) * 100)) },
						)}
					</p>
					<h3 id="headless-zuwachs">{t('Was die Bausteine selbst kosten')}</h3>
					<p className="section-intro">
						{t(
							'Die Grundlast zahlt jede Seite einmal. Was darüber hinaus dazukommt, zeigt der Zuwachs gegenüber der leeren Seite: für einen einzelnen Baustein (kleinster bis größter der vier) und für die volle Seite mit allen vier.',
						)}
					</p>
					<Tabelle
						id="headless-zuwachs"
						kopf={[t('Basis'), t('Grundlast (leere Seite)'), t('+ ein Baustein'), t('+ alle vier Bausteine')]}
						zeilen={zuwachsZeilen.map((z) => [t(z.name), kb(z.leer), `+${zahl(z.einzelnMin)} – ${zahl(z.einzelnMax)} KB`, `+${kb(z.alle)}`])}
					/>
					<p className="small muted">
						{t(
							'Wie groß wäre eine Seite mit allen 97 Komponenten? Eine solche Seite gibt es nicht; jede Seite lädt nur, was sie zeigt. Hochrechnen lässt sich deshalb nur der Zuwachs je Baustein, und der ist bei KoliBri nicht kleiner als bei den Headless-Basen: Mehr Bausteine auf einer Seite schließen den Abstand nicht. Bei KoliBri steckt die Gestaltung aller Komponenten schon im Theme und damit in der Grundlast; auf den Headless-Basen bringt jeder Baustein sein CSS selbst mit, es ist im Zuwachs enthalten.',
						)}
					</p>
					<h3 id="headless-schichten">{t('Woher der Abstand kommt')}</h3>
					<ul className="prose">
						<li>
							{t(
								'KoliBri selbst: Als Web Components lädt die volle Seite {{kolibri}} gegen {{min}} bis {{max}} auf den Headless-Basen. Den größten Teil der Grundlast trägt das Theme.',
								{ kolibri: kb(kolibriWcAlle), min: kb(headlessAlleMin), max: kb(headlessAlleMax) },
							)}
						</li>
						<li>
							{t(
								'Der React-Weg: KoliBri mit React-Adapter lädt {{aufschlag}} mehr als die Web Components. {{doppelt}} davon entstehen, weil KoliBri zweimal ankommt: Der Lazy-Loader lädt die Komponenten, und der Adapter importiert sie ein zweites Mal aus dem Custom-Elements-Build. Ohne Lazy-Loader, wie es KoliBris Anleitung für Adapter vorsieht, lädt dieselbe Seite {{ohne}}. Der Rest ({{rest}}) ist vor allem die React-Laufzeit, die die Headless-Basen für React ebenso tragen.',
								{ aufschlag: kb(adapterAufschlag), doppelt: kb(doppelterBuild), ohne: kb(kolibriCeAlle), rest: kb(kolibriCeAlle - kolibriWcAlle) },
							)}
						</li>
						<li>
							{t(
								'Die Fink-Schicht: Fink {{version}} lädt {{leer}} (leer) und {{alle}} (volle Seite) mehr als KoliBri pur mit einmal geladenem KoliBri (React-Adapter ohne Lazy-Loader) — Fink-Theme mit Tokens und Overrides, Theme-Verwaltung und Fink-Adapter. KoliBri selbst kommt dabei nur einmal an: Die Fink-React-Komponenten sind native Wrapper auf die fink-*-Tags statt Re-Exporte aus dem Custom-Elements-Build.',
								{ version: finkVersion, leer: kb(finkSchichtLeer), alle: kb(finkSchichtAlle) },
							)}
						</li>
					</ul>
					<h3 id="headless-adapter">{t('Was ein einzelner Import aus dem React-Adapter lädt')}</h3>
					<p className="section-intro">
						{t(
							'@public-ui/components und @fink-ui/components erklären Seiteneffekte nur für Loader, Einstiegsmodule und globales CSS. Der Bundler darf deshalb Komponentenmodule verwerfen, die eine Seite nicht nutzt. Die Probe baut jeweils nur einen Import und zählt, was statisch mitkommt:',
						)}
					</p>
					<Tabelle
						id="headless-adapter"
						kopf={[t('Import'), t('geladen (gzip)'), t('Komponentenklassen')]}
						zeilen={e.adapterProbe.map((p) => [<code key="i">{p.import}</code>, kb(p.kb), zahl(p.klassen)])}
					/>
					<p className="small muted">{t('Die Vue- und Angular-Adapter sind gleich gebaut, aber nicht gemessen.')}</p>
				</section>

				<section className="section" aria-labelledby="headless-stichprobe">
					<h2 id="headless-stichprobe">{t('Schritt 4 · Hochrechnung auf die Gesamtbibliothek (97 Komponenten)')}</h2>
					<p className="section-intro">
						{t(
							'Je Art der Mittelwert der Stichprobe (auf ganze Zeilen gerundet) mal die Zahl der Komponenten der Art. Die Spalte „KoliBri (echt gezählt)“ ist keine Schätzung: Jede der {{eigen}} eigenen Fink-Komponenten wurde einzeln gezählt (Tag {{tag}}, ohne Tests), gemeinsame Helfer und deutsche Texte nach tatsächlichen Importen verteilt — sie steht als Gegenprobe zu den Schätzungen der anderen Spalten. „≥“ heißt: Es gibt offene Posten — Arten, für die diese Basis keinen Messwert hat. Nichts wird auf 0 oder pauschal weitergerechnet, was nicht gemessen wurde.',
							{ eigen: zahl(eigeneBausteine), tag: e.finkTag },
						)}
					</p>
					<Tabelle
						id="headless-stichprobe"
						kopf={[t('Art'), t('Komponenten'), t('davon 1:1 von KoliBri'), t('KoliBri (echt gezählt)'), ...HEADLESS.map((v) => t(nameVon(v)))]}
						zeilen={[
							...e.hochrechnung.arten.map((r) => [
								t(r.name),
								zahl(r.n),
								zahl(r.adoptiert),
								zahl(r.fink),
								...HEADLESS.map((v) => (typeof r[v] === 'number' ? zahl(r[v]) : t('offen'))),
							]),
							[
								<strong key="s">{t('Summe')}</strong>,
								zahl(alleBausteine),
								zahl(uebernommen),
								<strong key="f">{zahl(e.hochrechnung.summen.fink)}</strong>,
								...HEADLESS.map((v) => {
									const { summe, offen } = summeMitOffen(v);
									return `≥ ${zahl(summe)}${offen.length ? ` (${offen.length})` : ''}`;
								}),
							],
						]}
					/>
					<p className="small muted">
						{t(
							'So ist die Tabelle zu lesen: Die Spalten messen Verschiedenes. Die KoliBri-Spalte zählt nur Finks eigenen Code — die 1:1-Bausteine kommen von KoliBri und kosten 0. Die Headless-Spalten rechnen den Nachbau aller Komponenten der Art hoch, denn dort liefert die Basis nichts vor. Beispiel „Überlagerungen“: KoliBris {{kolibri}} Zeilen sind die vier eigenen Komponenten (Consent-Banner, Menü, Popconfirm, Tour); React Aria {{aria}} Zeilen sind der Dialog-Nachbau mal 9. Damit kosten auf der Headless-Seite auch Tour und Menü nur so viel wie ein Dialog — genau diesen Einwand prüft Schritt 5 mit drei Modellen.',
							{
								kolibri: zahl(e.hochrechnung.arten.find((r) => r.art === 'overlay')?.fink),
								aria: zahl(e.hochrechnung.arten.find((r) => r.art === 'overlay')?.['react-aria']),
							},
						)}
					</p>
					<p className="section-intro">
						<strong>{t('Brauchen die anderen weniger Code als der KoliBri-Weg?')}</strong>{' '}
						{t(
							'Nur die Summenzeile sieht so aus, und sie ist eine Untergrenze: Ark UI und Base UI wirken niedrig, weil die größten Arten offen sind. Fair vergleichbar sind nur die Arten, die jede Basis belegt hat — und dort liegt jede Headless-Basis über dem KoliBri-Weg:',
						)}
					</p>
					<ul className="prose">
						{gleichVergleich.map((item) => (
							<li key={item.id}>
								<strong>{t(nameVon(item.id))}</strong>
								{': '}
								{zahl(item.summe)} {t('Zeilen auf denselben')} {item.n.toLocaleString('de-DE')} {t('Komponenten — der KoliBri-Weg')} {zahl(item.kolibri)}.
							</li>
						))}
					</ul>
					<p className="section-intro">
						{t('Der einzige direkt gemessene Fall mit weniger Code auf einer alternativen Basis ist der Kalender:')} {zahl(kalenderMin)} {t('bis')}{' '}
						{zahl(kalenderMax)} {t('Zeilen auf React Aria, Lion und Ark UI gegen')} {zahl(kalenderFink)}{' '}
						{t(
							'auf KoliBri, weil diese Basen die Kalender-Logik mitliefern. Bei den anderen vier Bausteinen liefert KoliBri den Baustein selbst; der alternative Weg kostet dort',
						)}{' '}
						{zahl(andereMin)} {t('bis')} {zahl(andereMax)} {t('Zeilen, wo der KoliBri-Weg bei 0 liegt.')}
					</p>
					<p className="small muted">
						{VARIANTEN.filter((v) => v.id !== 'fink' && (e.hochrechnung.offen[v.id] ?? []).length > 0)
							.map((v) => `${t(v.name)}: ${(e.hochrechnung.offen[v.id] ?? []).map((o) => t(o)).join('; ')}.`)
							.join(' ')}
						{t(
							' Offen heißt vor allem: Gestaltete Anzeige-, Status- und Layout-Bausteine (37 Komponenten) liefert keine Headless-Basis — Alert, Badge, Card & Co. müssten dort selbst gebaut werden; für einige der 15 übernommenen (Meter, Fortschritt, Avatar, Toolbar) gibt es ungestaltetes Verhalten.',
						)}
					</p>
				</section>

				<section className="section" aria-labelledby="headless-gesamt">
					<h2 id="headless-gesamt">{t('Schritt 5 · Gesamtbild: eigener Code in drei Modellen')}</h2>
					<p className="section-intro">
						{t(
							'Die Hochrechnung lässt die größten Arten offen. Diese Rechnung vervollständigt sie: offene Zusammengesetzte Eingaben wie auf React Aria und Lion, offene Datumswahl wie der Eigenbau auf KoliBri, die 22 eigenen Anzeige-Bausteine wie auf KoliBri gezählt. Die Basis-Bibliothek selbst ist nicht eingerechnet. Modell A ist das Modell des Berichts: die 15 übernommenen Anzeige-Bausteine zum Mittel der eigenen ({{zeilen}} Zeilen).',
							{ zeilen: zahl(m.anzeigeAdoptiertA) },
						)}
					</p>
					<Tabelle
						id="headless-gesamt"
						kopf={[t('Basis'), t('Verhaltensarten'), t('Anzeige-Schicht'), t('Gesamt (Modell A)')]}
						zeilen={gesamtZeilen.map((z) => [t(nameVon(z.id)), zahl(z.verhalten), zahl(z.anzeige), <strong key="g">{zahl(z.gesamt)}</strong>])}
					/>
					<h3 id="headless-modelle">{t('Sensitivität: drei Modelle')}</h3>
					<p className="section-intro">
						{t(
							'Modell A hat eine Schwäche: Es rechnet die eigenen Fink-Komponenten auf der Headless-Seite zum Preis eines einfachen Vertreters (Tour zum Preis eines Dialogs, Transfer-Liste zum Preis einer Tabelle). Modell B rechnet einheitlich — eigene Komponenten kosten auf jeder Basis so viel wie auf KoliBri. Modell C ist Headless-freundlich — die 15 übernommenen Anzeige-Bausteine kosten nur so viel wie ein Pflichtfeld.',
						)}
					</p>
					<Tabelle
						id="headless-modelle"
						kopf={[t('Basis'), t('Modell A (Bericht)'), t('Modell B (einheitlich)'), t('Modell C (Headless-freundlich)')]}
						zeilen={[
							[t('KoliBri'), zahl(m.kolibri), zahl(m.kolibri), `${zahl(m.kolibri)} (${zahl(m.kolibriMitOverrides)} ${t('mit Overrides')})`],
							...HEADLESS.map((v) => [t(nameVon(v)), zahl(m.A[v]), zahl(m.B[v]), zahl(m.C[v])]),
						]}
					/>
					<p className="small muted">
						{t('Mehraufwand der Headless-Basen: Modell A')} {zahl(modellASpanne[0])} {t('bis')} {zahl(modellASpanne[1])}
						{t(' Zeilen; über alle Modelle')} {zahl(mehrMin)} {t('bis')} {zahl(mehrMax)}{' '}
						{t(
							'Zeilen (Untergrenze mit den {{overrides}} Zeilen Fink-Overrides auf der KoliBri-Seite). Gegen Modell B spricht, dass Ark UI viele Fink-Eigenkomponenten fertig mitbringt (Tour, Stepper, Inhaltsverzeichnis, Karussell, Bewertung, PIN- und Tag-Eingabe, Datei-Upload, Segment-Auswahl, Splitter); gegen Modell A, dass der Dialog der einfachste Vertreter seiner Art ist. Die Richtung ist in allen drei Modellen gleich.',
							{ overrides: zahl(m.finkOverrides) },
						)}
					</p>
					<p className="section-intro">
						<strong>{t('Ist KoliBri die bessere Basis für Fink?')}</strong>{' '}
						{t(
							'Beim eigenen Code ja, in allen drei Modellen. Das gilt für Finks Anforderungsprofil — vier Framework-Welten, hoher Anspruch an Barrierefreiheit, ein breites gestaltetes Set. Für ein reines React-Produkt mit eigenem Design-Team ist das Urteil ausdrücklich nicht gefällt. Der Unterschied liegt darin, wer welche Arbeit übernimmt: KoliBri übernimmt Gestaltung und Barrierefreiheits-Ränder, die Headless-Basen die tiefere Widget-Logik.',
						)}
					</p>
				</section>

				<section className="section" aria-labelledby="headless-pflege">
					<h2 id="headless-pflege">{t('Schritt 6 · Pflegeanteil: wer die eigenen Zeilen dauerhaft verantwortet')}</h2>
					<p className="section-intro">
						{t(
							'Zeilen zählen misst nur den Bau. Jede eigene Zeile bleibt danach bei Fink: Sie muss dauerhaft gepflegt, bei jedem Update der Basis erneut geprüft, bei Fehlern selbst behoben und gegenüber den Nutzenden verantwortet werden — für Richtigkeit und für Barrierefreiheit. Dieser Pflegeanteil endet nicht mit der Auslieferung, und er wächst mit jedem eigenen Baustein.',
						)}
					</p>
					<Tabelle
						id="headless-pflege"
						kopf={[t('Dauerhafte Aufgabe'), t('KoliBri-Weg'), t('Headless-Weg (jede Basis)')]}
						zeilen={[
							[
								t('Eigener Code, dauerhaft zu pflegen (Modelle A bis C)'),
								t('{{zeilen}} Zeilen ({{mitOverrides}} mit Overrides)', { zeilen: zahl(m.kolibri), mitOverrides: zahl(m.kolibriMitOverrides) }),
								t('{{min}} bis {{max}} Zeilen', { min: zahl(eigenMin), max: zahl(eigenMax) }),
							],
							[
								t('Was die Basis abnimmt'),
								t('{{uebernommen}} Bausteine fertig samt Gestaltung; die {{eigen}} eigenen setzen sich zum großen Teil aus KoliBri-Bausteinen zusammen', {
									uebernommen: zahl(uebernommen),
									eigen: zahl(eigeneBausteine),
								}),
								t('Verhalten für viele Bausteine; Gestaltung, Hochkontrastmodus und Texte in jedem Baustein eigen'),
							],
							[
								t('Gestaltung und Hochkontrastmodus prüfen'),
								t('{{zeilen}} Zeilen Overrides auf einem Theme, das KoliBri pflegt', { zeilen: zahl(m.finkOverrides) }),
								t('vollständig eigen, in jedem Baustein'),
							],
							[
								t('Barrierefreiheit verantworten'),
								t('für die eigenen Bausteine; die übernommenen im Prüfverfahren des Trägers (läuft, Nachweis je Komponente steht aus)'),
								t('für alle Bausteine'),
							],
							[
								t('Brüche der Basis nachziehen'),
								t('ja, für die übernommenen Bausteine'),
								t('ja — dazu die eigene Gestaltungsschicht, wenn sich Struktur oder Zustände der Basis ändern'),
							],
						]}
					/>
					<p className="small muted">
						{t(
							'Alle Zeilen ohne Tests: Gezählt sind nur die Quellen der Bausteine (Logik, Gestaltung, Helfer und deutsche Texte), ohne Leerzeilen und Kommentare. Die Headless-Bibliotheken pflegen ihr Verhalten selbst; was dort fehlt, ist die Schicht darüber, und die trägt Fink. Ein Pflegeaufwand in Personentagen ist nicht gemessen: Er hängt an Team, Prüftiefe und Update-Takt.',
						)}
					</p>
					<h3>{t('Was KI daran ändert — und was nicht')}</h3>
					<ul className="prose">
						<li>
							{t(
								'Bauen ist billig geworden: Alle Nachbauten dieses Experiments sind KI-gestützt entstanden, mit Fink als Vorlage. Zeilen zu schreiben ist kein Engpass mehr — der Zeilenvergleich unterschätzt deshalb eher, was den Unterschied ausmacht.',
							)}
						</li>
						<li>
							{t(
								'Gewissheit entsteht dadurch nicht: Die Nachbauten haben bestanden, weil es eine geprüfte Vorlage gab, gegen die gemessen wurde. Ohne Vorlage muss ein Mensch festlegen, was richtig ist — fachlich, sprachlich und in der Bedienung.',
							)}
						</li>
						<li>
							{t(
								'Automatische Prüfungen decken nur einen Teil ab: axe-core und Verhaltenstests finden technische Fehler. Ob ein Screenreader einen Ablauf verständlich ansagt, ob Fokus und Texte im echten Einsatz tragen, prüft ein Mensch — bei einer BITV-Prüfung gehören diese Prüfschritte dazu.',
							)}
						</li>
						<li>
							{t(
								'Verantwortung lässt sich nicht abgeben: Für Barrierefreiheit, Sicherheit und Fehlerbehebung steht das Team gerade, das den Code ausliefert — egal, wer oder was ihn geschrieben hat.',
							)}
						</li>
					</ul>
					<p className="section-intro">
						<strong>{t('Wie viel Mensch einzuplanen ist:')}</strong>{' '}
						{t(
							'Der menschliche Anteil hängt nicht an den getippten Zeilen, sondern an dem, was jemand fachlich vorgeben, durchsehen, mit Hilfsmitteln prüfen und freigeben muss — einmal beim Bau und wieder bei jedem Update der Basis. Auf dem KoliBri-Weg betrifft das vor allem die {{eigen}} eigenen Bausteine; die {{uebernommen}} übernommenen bringt KoliBri gestaltet und geprüft mit. Auf einer Headless-Basis betrifft es jeden der {{alle}} Bausteine, auch wenn die Basis das Verhalten liefert, denn Gestaltung, Hochkontrastmodus und Ränder sind dort eigen. Freiheit bei DOM und Gestaltung ist auf den Headless-Basen echt; bezahlt wird sie mit dieser dauerhaften Verantwortung, nicht nur mit dem Schreiben.',
							{ eigen: zahl(eigeneBausteine), uebernommen: zahl(uebernommen), alle: zahl(alleBausteine) },
						)}
					</p>
				</section>

				<section className="section" aria-labelledby="headless-tiefenblick">
					<h2 id="headless-tiefenblick">{t('Schritt 7 · Tiefenblick: vier Features auf allen Basen')}</h2>
					<p className="section-intro">
						{t(
							'Zeilen messen Menge, nicht Mühe. Deshalb vier repräsentative Features im Detail: was jede Basis selbst liefert und welche Hürden der Nachbau tatsächlich nahm. Die Stolpersteine sind die echten aus dem Experiment.',
						)}
					</p>
					<h3>{t('Datumswahl mit Markierungen, gesperrten Wochenenden und Grenzen')}</h3>
					<ul className="prose">
						<li>
							{t('KoliBri: liefert nichts; Fink baute die Monatsansicht komplett selbst ({{zeilen}} Zeilen) — der größte eigene Baustein der Stichprobe.', {
								zeilen: zahl(kalenderFink),
							})}
						</li>
						<li>
							{t(
								'React Aria: Logik fertig (Fokusführung, Sprachen, Grenzen). Hürden: Tastatur-Handler am Raster werden gefiltert — Pos1 und Ende mussten außerhalb abgefangen werden; Beschreibungen an Zellen ebenfalls, die Markierungserklärung braucht einen Umweg. 205 Zeilen.',
							)}
						</li>
						<li>
							{t(
								'Lion: Kalender fertig inklusive deutscher Texte. Hürden: alles, was lion-calendar nicht vorsieht — Markierungen, Auswahl am Gitter, volle Tagesnamen — erfordert Nachbearbeitung im Schatten-DOM nach jedem Rendern. 195 Zeilen.',
							)}
						</li>
						<li>
							{t(
								'Ark UI: Kalender fast fertig. Hürden: Kalenderdaten statt JavaScript-Datum (ohne die stürzt die Komponente ab), der Inhaltsbereich trägt die application-Rolle und braucht das Content-Element für die Fokusfalle, der Dokument-Fokus muss nach Pos1 und Ende manuell gesetzt werden. 228 Zeilen.',
							)}
						</li>
						<li>
							{t('Base UI: keine Datumswahl in {{version}} — die Monatsansicht wäre ein kompletter Eigenbau wie auf KoliBri.', {
								version: e.versionen['base-ui'].replace('Base UI ', ''),
							})}
						</li>
					</ul>
					<h3>{t('Modaler Dialog mit Fokusfalle und Escape')}</h3>
					<ul className="prose">
						<li>{t('KoliBri: fertig; der Baustein kommt mit 0 eigenen Zeilen aus.')}</li>
						<li>{t('React Aria: Fokusführung fertig; der mitgelieferte Auslöser passte nicht in die Prüfseite und wurde umgangen. 37 Zeilen.')}</li>
						<li>
							{t(
								'Lion: Overlay-System fertig; der Dialog trägt seine Rolle am Host-Element (axe-Befund aria-allowed-role, im Nachbau behoben) und schließt über die Eigenschaft opened, nicht über eine Methode. 50 Zeilen.',
							)}
						</li>
						<li>{t('Ark UI: die Fokusfalle greift erst mit dem Content-Element; ohne es verliert der Dialog den Fokus nach draußen. 46 Zeilen.')}</li>
						<li>{t('Base UI: Portal, Viewport und Backdrop sind selbst zu kombinieren — ohne sie fehlt die Positionierung. 48 Zeilen.')}</li>
					</ul>
					<h3>{t('Sortierbare Tabelle mit drei Sortierzuständen')}</h3>
					<ul className="prose">
						<li>{t('KoliBri: fertig (table-stateful), 0 eigene Zeilen — mit Blättern, Auswahl und Spalteneinstellungen, die der Nachbau nicht abbildet.')}</li>
						<li>
							{t(
								'React Aria: Sortierlogik fertig; die Tabelle ist ein Raster mit einem Tab-Stopp, die Kopfzellen werden mit Pfeiltasten erreicht. Alle neun Prüfungen bestehen, auch die Fokusanzeige im Hochkontrastmodus. 102 Zeilen.',
							)}
						</li>
						<li>{t('Lion: keine Tabelle — kompletter Eigenbau mit aria-sort und Sortier-Ereignis. 131 Zeilen.')}</li>
						<li>{t('Ark UI: keine Tabelle — Eigenbau. 132 Zeilen.')}</li>
						<li>{t('Base UI: keine Tabelle in {{version}} — Eigenbau. 132 Zeilen.', { version: e.versionen['base-ui'].replace('Base UI ', '') })}</li>
					</ul>
					<h3>{t('Pflichtfeld mit Fehlermeldung als Alert')}</h3>
					<ul className="prose">
						<li>{t('KoliBri: fertig, 0 eigene Zeilen.')}</li>
						<li>
							{t(
								'React Aria: Validierung fertig; FieldError verkettet die Meldung, filtert aber die Rolle heraus — weil die Vorgabe eine alarmierende Meldung verlangt, ist sie ein eigenes alert-Element. 86 Zeilen.',
							)}
						</li>
						<li>
							{t('Lion: Validierung fertig; die Verkettung läuft über die eigene API (addToAriaDescribedBy), die Meldung liegt im Licht-DOM. 88 Zeilen.')}
						</li>
						<li>{t('Ark UI: Field.ErrorText muss explizit die alert-Rolle bekommen. 78 Zeilen.')}</li>
						<li>{t('Base UI: Description wird automatisch verknüpft, die Fehlermeldung über match — hier ist die Integration am glattesten. 78 Zeilen.')}</li>
					</ul>
					<p className="section-intro">
						{t(
							'Das Muster über alle vier Features: Die Logik ist bei React Aria, Lion und Ark UI oft fertig — die Mühe steckt in den Rändern (Rollen, Verkettung, Fokusführung) und in der Gestaltung, und genau die liefert KoliBri in jeder Komponente mit. Ein Teil dieser Ränder ist allerdings Vorgabe von KoliBri (etwa die alarmierende Rolle), nicht Pflicht der WCAG.',
						)}
					</p>
				</section>

				<section className="section" aria-labelledby="headless-kolibri">
					<h2 id="headless-kolibri">{t('Stärken und Schwächen von KoliBri')}</h2>
					<p className="section-intro">{t('Gegenüber den vier Headless-Basen, je mit Beleg aus der Messung:')}</p>
					<h3>{t('Das spricht für KoliBri')}</h3>
					<ul className="prose">
						<li>
							{t(
								'Weniger eigener Code: {{uebernommen}} der {{alle}} Bausteine kommen 1:1 von KoliBri; über alle Komponenten spart der KoliBri-Weg je nach Modell {{min}} bis {{max}} Zeilen.',
								{ uebernommen: zahl(uebernommen), alle: zahl(alleBausteine), min: zahl(rundeHundert(mehrMin)), max: zahl(rundeHundert(mehrMax)) },
							)}
						</li>
						<li>
							{t(
								'Weniger dauerhafte Verantwortung: Für {{uebernommen}} Bausteine pflegt KoliBri Code, Gestaltung und Barrierefreiheit vollständig, und die eigenen Fink-Bausteine bauen auf KoliBri-Bausteinen auf. Auf den Headless-Basen bleiben Gestaltung und Ränder in jedem Baustein bei Fink (Schritt 6).',
								{ uebernommen: zahl(uebernommen) },
							)}
						</li>
						<li>{t('Gestaltung, Layout und Hochkontrastmodus sind fertig in jeder Komponente. Keine Headless-Basis liefert Gestaltung.')}</li>
						<li>
							{t(
								'Gestaltete Anzeige-Bausteine: Alert, Badge, Card und 12 weitere sind einfach da. Headless-Basen liefern für höchstens vier davon ungestaltetes Verhalten.',
							)}
						</li>
						<li>
							{t(
								'Vier Framework-Welten mit einem gestalteten Set: Web Components laufen in Angular, Vue, React und reinem HTML. Lion ist ebenfalls framework-übergreifend (ohne Gestaltung), Ark UI deckt React, Vue, Solid und Svelte ab (ohne Angular); React Aria und Base UI binden an React.',
							)}
						</li>
						<li>
							{t('Tree-shakebar: Ein einzelner Import lädt {{kb}} und {{klassen}} Komponentenklassen; ungenutzte Komponenten verwirft der Bundler.', {
								kb: kb(einzelImportKolibri?.kb),
								klassen: zahl(einzelImportKolibri?.klassen),
							})}
						</li>
						<li>
							{t(
								'Zentral behoben, überall angekommen: Korrekturen an Semantik und Übersetzungen ziehen in alle Komponenten und in jedes darauf gebaute System.',
							)}
						</li>
						<li>{t('Öffentlicher Träger (ITZBund), EUPL-Lizenz, laufendes BITV-orientiertes Prüfverfahren.')}</li>
						<li>
							{t(
								'Feste innere Struktur als Strategie: Das Innere einer kol-Komponente ist nicht austauschbar. So setzt KoliBri Barrierefreiheit früh und verbindlich durch (Shift Left): Wer KoliBri einsetzt, kann Rollen, Verkettung und Tastaturführung nicht versehentlich brechen. KoliBri konzentriert sich deshalb auf Komponenten, deren barrierefreie Umsetzung sich so festlegen lässt. Der Preis: Gestaltungswünsche jenseits von Theme und Varianten lassen sich nicht im Inneren der Komponente lösen.',
							)}
						</li>
					</ul>
					<h3>{t('Das spricht gegen KoliBri')}</h3>
					<ul className="prose">
						<li>
							{t(
								'Lade-Größe: Mit genau einem Theme lädt die volle Seite {{kolibri}} als Web Components, gegen {{min}} bis {{max}} auf den Headless-Basen. Die leere Seite trägt {{leer}}, davon {{theme}} KB Theme. Auch der Zuwachs je Baustein ist größer als auf den Headless-Basen.',
								{ kolibri: kb(kolibriWcAlle), min: kb(headlessAlleMin), max: kb(headlessAlleMax), leer: kb(e.kolibriPur.wc.leer), theme: zahl(THEME_KB) },
							)}
						</li>
						<li>
							{t(
								'Keine Datumswahl: Der Kalender ist der größte eigene Fink-Baustein ({{zeilen}} Zeilen samt Texten und Helfer). Drei der vier Headless-Basen liefern die Logik dafür fertig; nur Base UI nicht.',
								{ zeilen: zahl(kalenderFink) },
							)}
						</li>
						<li>
							{t(
								'Schmaleres Set bei zusammengesetzten Eingaben: Ark UI bringt Tag-Eingabe, Einmalcode, Datei-Upload, Segment-Auswahl, Splitter, Stepper, Tour und Karussell fertig mit; auf KoliBri sind das Fink-Eigenbauten.',
							)}
						</li>
						<li>
							{t(
								'Fokus im Hochkontrastmodus: Beim gewählten Reiter von kol-tabs ist der Fokus nicht von der Auswahl zu unterscheiden — die einzige Prüfung, die in allen drei Läufen scheitert, und sie trifft KoliBri, nicht die Headless-Nachbauten (K10).',
							)}
						</li>
						<li>
							{t(
								'Langsame Farbübergänge: Das Default-Theme blendet Hintergrund, Text und Rahmen gleichzeitig über 0,5 s; tauscht ein Zustand Vorder- und Hintergrund, kann der Kontrast im Übergang kurz einbrechen (K5).',
							)}
						</li>
						<li>
							{t(
								'Kleinste Gemeinde im Vergleich: {{kolibri}} GitHub-Sterne gegen {{lion}} (Lion), {{ark}} (Ark UI), {{base}} (Base UI) und {{aria}} (React Aria); weniger Beispiele und community-gepflegte Lösungen.',
								{ kolibri: zahl(sterne.fink), lion: zahl(sterne.lion), ark: zahl(sterne.ark), base: zahl(sterne['base-ui']), aria: zahl(sterne['react-aria']) },
							)}
						</li>
						<li>
							{t(
								'Prüfnachweis: Das BITV-orientierte Verfahren läuft, ein veröffentlichter Nachweis je Komponente fehlt; React Aria dokumentiert Screenreader-Tests je Komponente.',
							)}
						</li>
					</ul>
				</section>

				<section className="section" aria-labelledby="headless-potenziale">
					<h2 id="headless-potenziale">{t('Optimierungsplan')}</h2>
					<p className="section-intro">
						{t(
							'Die offenen Hebel, nach gemessener Wirkung sortiert und dem Ort zugeordnet, an dem sie zu beheben sind: F für Fink, K für KoliBri. KoliBri-Hebel werden nur in KoliBri behoben; die Spalte Issue verlinkt den Stand dort. „Gemessen“ heißt in diesem Messlauf belegt, „geschätzt“ aus Paketinhalten abgeleitet, „gefolgert“ aus Code oder Regeln abgeleitet.',
						)}
					</p>
					<Tabelle
						id="headless-potenziale"
						kopf={[t('Prio'), t('Adressat'), t('Hebel'), t('Beleg und Wirkung'), t('Status'), t('Issue')]}
						zeilen={PLAN.map((p) => [p.prio, t(p.an), t(p.hebel), t(p.wirkung), t(p.status), <IssueLinks key="issues" nummern={p.issues} />])}
					/>
					<p className="section-intro">
						<strong>{t('Erwartetes Bild:')}</strong>{' '}
						{t(
							'Eine volle Fink-Seite lädt heute {{fink}}. KoliBri pur lädt mit demselben React-Adapter {{react}}, ohne Lazy-Loader {{ohne}}, als Web Components {{wc}}. F1 zielt auf den Abstand zwischen Fink und KoliBri pur, K1 auf das Theme, das jede KoliBri-Seite vorab lädt. Zum Vergleich: React Aria {{aria}}, Ark UI {{ark}}, Base UI {{base}}, Lion {{lion}}.',
							{
								fink: kb(finkAlle),
								react: kb(kolibriReactAlle),
								ohne: kb(kolibriCeAlle),
								wc: kb(kolibriWcAlle),
								aria: kb(geladen('alle', 'react-aria')),
								ark: kb(geladen('alle', 'ark')),
								base: kb(geladen('alle', 'base-ui')),
								lion: kb(geladen('alle', 'lion')),
							},
						)}
					</p>
				</section>

				<section className="section" aria-labelledby="headless-empfehlung">
					<h2 id="headless-empfehlung">{t('Gesamtfazit')}</h2>
					<p className="section-intro">
						{t(
							'Die Waage in einem Bild: KoliBri spart {{min}} bis {{max}} Zeilen eigenen Code und kostet dafür, mit einem Theme als Web Components gemessen, {{kbMin}} bis {{kbMax}} KB mehr auf einer vollen Seite und hat die kleinste Gemeinde; die feste innere Struktur ist gewollt, sie macht Barrierefreiheit verbindlich. Die Headless-Basen kaufen Lade-Größe, tiefere Widget-Logik und freies DOM mit dem Aufwand, Gestaltung, Hochkontrastmodus und Anzeige-Bausteine selbst zu bauen und auf Dauer zu pflegen und zu verantworten. Fink {{version}} lädt auf derselben Seite {{fink}}; {{schicht}} davon entfallen auf die Fink-Schicht — der größte offene Hebel bei Fink selbst (F1).',
							{
								min: zahl(rundeHundert(mehrMin)),
								max: zahl(rundeHundert(mehrMax)),
								kbMin: zahl(abstandMin),
								kbMax: zahl(abstandMax),
								version: finkVersion,
								fink: kb(finkAlle),
								schicht: kb(finkSchichtAlle),
							},
						)}
					</p>
					<p>
						{t(
							'Wie die Umsetzung auf den anderen Basen gewesen wäre: Auf React Aria am schnellsten bei Kalender und Tabelle, aber nur für React und ohne jede Gestaltung. Auf Ark UI mit den meisten fertigen Bausteinen für Finks Eigenkomponenten, aber ohne Tabelle und ohne Angular. Auf Lion framework-übergreifend und am leichtesten, aber ohne Tabelle und mit Nacharbeit im Schatten-DOM. Auf Base UI ohne Datumswahl und Tabelle. In jedem Fall wären Gestaltung, Hochkontrastmodus und die gestalteten Anzeige-Bausteine Eigenarbeit gewesen.',
						)}
					</p>
					<ul className="prose">
						<li>
							{t(
								'Mehrere Frameworks, hoher Anspruch an Barrierefreiheit, breites gestaltetes Set: KoliBri. Es ist die einzige Basis im Vergleich, die Gestaltung, Hochkontrastmodus und Anzeige-Bausteine für alle vier Framework-Welten mitliefert.',
							)}
						</li>
						<li>
							{t(
								'Ein React-Team mit Schwerpunkt Datum und Tabellen und eigenem Design-Team: React Aria. Die tiefste Logik; Gestaltung und alle Anzeige-Bausteine entstehen in Eigenregie.',
							)}
						</li>
						<li>{t('Breites Set für React, Vue, Solid oder Svelte: Ark UI. Tour, Splitter, PIN- und Tag-Eingabe inklusive, keine Tabelle.')}</li>
						<li>{t('Web Components mit Formular-Fokus und kleiner Lade-Größe: Lion. Robust in allen Frameworks, schmaler im Set.')}</li>
						<li>{t('Grundbausteine in React: Base UI. Datumswahl und Tabelle fehlen.')}</li>
						<li>
							{t(
								'Für Fink bleibt KoliBri die tragfähigere Basis. Der Preis ist die Lade-Größe; die größten offenen Hebel sind die Fink-Schicht (F1) und das Nachladen der Theme-Stile (K1).',
							)}
						</li>
					</ul>
					<p>
						{t(
							'Das verbreitete Kostenmodell, Headless spare je Baustein 15 bis 60 % gegenüber dem Eigenbau, ließ sich in der Stichprobe nicht bestätigen: Bei vier von fünf Bausteinen liegt der Nachbau-Aufwand auf Fink-Niveau oder darüber. Beträge aus solchen Modellen sind Obergrenzen, keine belegten Ersparnisse.',
						)}
					</p>
				</section>

				<section className="section" aria-labelledby="headless-pruefstaende">
					<h2 id="headless-pruefstaende">{t('Die Prüfstände selber ansehen')}</h2>
					<p className="section-intro">
						{t(
							'Alle fünf Basen liegen als startbare Seiten im Experiment (experiments/basis-vergleich). Jede Seite zeigt die Komponenten in den Fink-Tokens mit dem Ereignisprotokoll des Prüfstands. Die Referenzseiten von KoliBri pur liegen unter ein-theme/ (React-Adapter), ein-theme-ce/ (React-Adapter ohne Lazy-Loader) und ein-theme-wc/ (Web Components).',
						)}
					</p>
					<Tabelle
						id="headless-pruefstaende"
						kopf={[t('Basis'), t('Alle Komponenten'), t('Einzelne Komponente')]}
						zeilen={VARIANTEN.map((v) => [
							t(v.name),
							<code key="a">{`stichprobe/alle-${v.id}.html`}</code>,
							<code key="e">{`stichprobe/<komponente>-${v.id}.html`}</code>,
						])}
					/>
					<p className="section-intro">{t('Starten (im Experiment-Ordner):')}</p>
					<pre
						className="code-block"
						style={{ overflowX: 'auto' }}
						tabIndex={0}
						role="region"
						aria-label={t('Startbefehl für die Prüfstände (horizontal scrollbar)')}
					>
						<code>{`corepack pnpm@10.34.5 install
corepack pnpm@10.34.5 stichprobe:build
node node_modules/vite/bin/vite.js preview --config vite.stichprobe.config.ts --port 4319`}</code>
					</pre>
					<p className="section-intro">{t('Danach stehen die Seiten unter http://localhost:4319 bereit (zum Beispiel /stichprobe/alle-fink.html).')}</p>
					<p className="small muted">
						{t('Die Seite der KoliBri-Variante zeigt die Fink-Komponenten, deshalb heißen die Dateien alle-fink.html und stichprobe/<komponente>-fink.html.')}
					</p>
				</section>

				<section className="section" aria-labelledby="headless-grenzen">
					<h2 id="headless-grenzen">{t('Grenzen des Experiments')}</h2>
					<ul className="prose">
						<li>
							{t(
								'Die Vorgabe ist KoliBris Verhalten; die Prüfungen belegen fast Gleichstand (eine stabile Abweichung bei KoliBri, K10), keinen Vorsprung. Unabhängig von KoliBri sind nur axe-core, Reflow, Konsolenfehler und die Fokusanzeige im Hochkontrastmodus.',
							)}
						</li>
						<li>
							{t('Fünf von 97 Fink-Komponenten, je Art einer. Komplexe Nachbarn wie Baum, Combobox oder Datumsfeld mit Eingabe vertreten ihre Art noch dünn.')}
						</li>
						<li>
							{t(
								'Die Hochrechnung hängt am Modell: {{min}} bis {{max}} Zeilen Mehraufwand über drei Modelle. Offene Posten: Zusammengesetzte Eingaben (Ark UI, Base UI), Datumswahl (Base UI), gestaltete Anzeige-Bausteine (alle Headless-Basen).',
								{ min: zahl(rundeHundert(mehrMin)), max: zahl(rundeHundert(mehrMax)) },
							)}
						</li>
						<li>
							{t(
								'Die Referenz „KoliBri pur“ misst geladene Bytes und dass die Komponenten rendern; die Verhaltensprüfungen laufen auf den Fink-Seiten, nicht auf KoliBri pur. Den Tabs-Fund (K10) bestätigt ein Bildvergleich auf der Seite von KoliBri pur, keine Prüfung des Prüfstands.',
							)}
						</li>
						<li>
							{t(
								'Der Vergleich misst vier Headless-Basen; Radix, Reka UI, Ariakit, Headless UI und Angular CDK sind als Kandidaten geprüft, aber nicht gemessen.',
							)}
						</li>
						<li>{t('Aufwand nur als Codezeilen, nicht als Arbeitszeit. Alle Varianten sind KI-gestützt entstanden, die Nachbauten mit Fink als Vorlage.')}</li>
						<li>{t('Nur Chromium; keine Prüfung von Hand mit Screenreadern.')}</li>
						<li>{t('Pflege, Updates und BITV-Prüfungen über Jahre sind nicht erfasst.')}</li>
						<li>
							{t('Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams; jede Aussage zugunsten von KoliBri ist an Rohdaten des Experiments belegt.')}
						</li>
						<li>{t('Nächster Schritt: TanStack Table als Spezialist für die Tabelle; Verhaltensprüfungen für KoliBri pur.')}</li>
					</ul>
				</section>

				<p className="small muted">
					{t('Quelle: experiments/basis-vergleich (STICHPROBE.md, results/), Messstand {{stand}}, Fink-Quellen am Tag {{tag}}.', {
						stand: e.stand,
						tag: e.finkTag,
					})}{' '}
					{t('Frühere Messstände und das Protokoll der Fachjury liegen zur Orientierung in berichte/headless-jury; sie sind nicht Teil dieses Berichts.')}
				</p>
			</details>
		</div>
	);
}
