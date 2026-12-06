import type { ReactNode } from 'react';
import { FinkGrid, FinkPageHeader, FinkStatCard } from '@fink-ui/react';
import { t } from '../i18n';
import { BarList } from '../site/BarList';
import { headlessErgebnis } from '../site/headless-ergebnis';
import { adapterProbe, modelle, nachmessung, SEITEN, sterne, type Seite } from '../site/headless-nachmessung';

/**
 * Report „Headless-Vergleich“ — Leitfrage: Welche Basis trägt ein Design System wie Fink? KoliBri gegen vier
 * Headless-Bibliotheken, geprüft von einer Fachjury in drei Runden (Protokoll: berichte/headless-jury). Zahlen der
 * Stichprobe aus headless-ergebnis.ts, Zahlen der Nachmessung und der Modelle aus headless-nachmessung.ts.
 */

const e = headlessErgebnis;

const VARIANTEN = [
	// Die Spalte „KoliBri“ ist die Realität: Fink auf KoliBri (npm 0.1.1), die Referenz und Vorgabe.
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
const kalenderWerte = ['react-aria', 'lion', 'ark'].map((v) => e.code.calendar?.[v] ?? 0);
const kalenderMin = Math.min(...kalenderWerte);
const kalenderMax = Math.max(...kalenderWerte);
const andereBausteine = KOMPONENTEN.filter((k) => k.id !== 'calendar').flatMap((k) => HEADLESS.map((v) => e.code[k.id]?.[v] ?? 0));
const andereMin = Math.min(...andereBausteine);
const andereMax = Math.max(...andereBausteine);

/** Gesamtgröße je Basis nach Modell A (Modell des Berichts): Verhaltensarten plus Anzeige-Schicht. */
const ruheZeile = e.hochrechnung.arten.find((r) => r.art === 'ruhe')!;
const anzeigeKolibri = ruheZeile.fink;
const anzeigeHeadless = anzeigeKolibri + Math.round((anzeigeKolibri * ruheZeile.adoptiert) / ruheZeile.eigen);
const eingabeZeile = e.hochrechnung.arten.find((r) => r.art === 'eingabe')!;
const eingabeSchätzung = Math.round((eingabeZeile['react-aria']! + eingabeZeile.lion!) / 2);
const datumZeile = e.hochrechnung.arten.find((r) => r.art === 'datum')!;
const gesamtZeilen = [
	{ id: 'fink', verhalten: e.hochrechnung.summen.fink - anzeigeKolibri, anzeige: anzeigeKolibri, gesamt: e.hochrechnung.summen.fink },
	...HEADLESS.map((v) => {
		const eingabeFehlt = typeof eingabeZeile[v] !== 'number';
		const datumFehlt = typeof datumZeile[v] !== 'number';
		const verhalten = e.hochrechnung.summen[v] + (eingabeFehlt ? eingabeSchätzung : 0) + (datumFehlt ? datumZeile.fink : 0);
		return { id: v, verhalten, anzeige: anzeigeHeadless, gesamt: verhalten + anzeigeHeadless };
	}),
];

/** Spanne des Mehraufwands über alle drei Modelle; die Untergrenze rechnet die Fink-Overrides der KoliBri-Seite zu. */
const alleModellWerte = (['A', 'B', 'C'] as const).flatMap((m) => HEADLESS.map((v) => modelle[m][v]));
const mehrMin = Math.min(...HEADLESS.map((v) => modelle.C[v])) - modelle.kolibriMitOverrides;
const mehrMax = Math.max(...alleModellWerte) - modelle.kolibri;
const rundeHundert = (n: number) => Math.round(n / 100) * 100;

/** Pflegeanteil: Bausteine, die Fink auf dem KoliBri-Weg selbst baut, gegen alle Bausteine der Bibliothek. */
const alleBausteine = e.hochrechnung.arten.reduce((n, r) => n + r.n, 0);
const eigeneBausteine = e.hochrechnung.arten.reduce((n, r) => n + r.eigen, 0);
const eigenMin = Math.min(...alleModellWerte);
const eigenMax = Math.max(...alleModellWerte);
/** Tests, die KoliBri selbst pflegt (develop 3d7b217bc vom 06.12.2026; Unit-Tests aus dem Lauf vom selben Tag). */
const KOLIBRI_TESTS = { dateien: 284, unit: 4830, e2e: 474, e2eKomponenten: 45 };
const modellASpanne = [Math.min(...HEADLESS.map((v) => modelle.A[v])) - modelle.kolibri, Math.max(...HEADLESS.map((v) => modelle.A[v])) - modelle.kolibri];

/** Volle Seite mit allen Bausteinen: Abstand von KoliBri pur (ein Theme, Web Components) zu den Headless-Basen. */
const alleHeadless = HEADLESS.map((v) => nachmessung[v].alle);
const abstandMin = nachmessung['kolibri-wc'].alle - Math.max(...alleHeadless);
const abstandMax = nachmessung['kolibri-wc'].alle - Math.min(...alleHeadless);
const abstandFinkMin = e.geladen['stichprobe/alle-fink'].ohneSchriften - Math.max(...alleHeadless);
const abstandFinkMax = e.geladen['stichprobe/alle-fink'].ohneSchriften - Math.min(...alleHeadless);

/** Spalten der Auslieferungstabelle: ursprüngliche Messung (Fink, Headless) und Nachmessung (KoliBri pur). */
const LADE_SPALTEN: { id: string; name: string; wert: (s: Seite) => number | undefined }[] = [
	{ id: 'fink-paket', name: 'Fink 0.1.1 wie ausgeliefert (alle Themes)', wert: (s) => e.geladen[`stichprobe/${s}-fink`]?.ohneSchriften },
	{ id: 'kolibri-react', name: 'KoliBri, ein Theme, React-Adapter', wert: (s) => nachmessung['kolibri-react'][s] },
	{ id: 'kolibri-wc', name: 'KoliBri, ein Theme, Web Components', wert: (s) => nachmessung['kolibri-wc'][s] },
	...HEADLESS.map((v) => ({ id: v, name: nameVon(v), wert: (s: Seite) => e.geladen[`stichprobe/${s}-${v}`]?.ohneSchriften })),
];
const SEITEN_TITEL: Record<Seite, string> = {
	leer: 'Leere Seite (Grundlast)',
	'input-text': 'Pflichtfeld',
	dialog: 'Modaler Dialog',
	tabs: 'Tabs',
	'table-stateful': 'Sortierbare Tabelle',
	alle: 'Alle Bausteine',
};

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
			fink: `${sterne.fink.toLocaleString('de-DE')} (20.11.2026)`,
			'react-aria': `${sterne['react-aria'].toLocaleString('de-DE')} (Adobe)`,
			lion: `${sterne.lion.toLocaleString('de-DE')} (ING)`,
			ark: `${sterne.ark.toLocaleString('de-DE')} (Chakra-Team)`,
			'base-ui': `${sterne['base-ui'].toLocaleString('de-DE')} (MUI-Umfeld)`,
		},
	},
	{
		merkmal: 'Neuere Fassung seit der Messung',
		zellen: {
			fink: 'Fink 0.1.6 (KoliBri 5.0.0-beta.3)',
			'react-aria': '1.23.0',
			lion: '0.28.0',
			ark: '–',
			'base-ui': '@base-ui/react 1.9.0 (stabil seit 11.12.2025), weiterhin ohne Datumswahl und Tabelle',
		},
	},
] as const;

/** Vorgängermessung November 2026: zwei Kompositionen, drei Basen (Seite inklusive Verdrahtung gezählt). */
const pageGzipRows = [
	{ label: 'KoliBri 4.5.0', value: 1927, tone: 'warning' },
	{ label: 'KoliBri 4.6.0', value: 250, tone: 'neutral' },
	{ label: 'KoliBri 4.7.0-rc.1', value: 196, tone: 'success' },
	{ label: 'React Aria 1.22.1', value: 155, tone: 'neutral' },
	{ label: 'Lion 0.27.0', value: 68, tone: 'neutral' },
] as const;

const bibliothekRows = [
	{ anteil: 'Eigener Code', kolibri46: '158 KB', kolibri47: '158 KB', lion: '159 KB', reactAria: '322 KB' },
	{ anteil: 'Basis-CSS (Layout, Hochkontrast)', kolibri46: '35 KB', kolibri47: '35 KB', lion: '–', reactAria: '–' },
	{ anteil: 'Abhängigkeiten', kolibri46: '136 KB', kolibri47: '1 KB', lion: '43 KB', reactAria: '3 KB' },
	{ anteil: 'Laufzeit', kolibri46: '92 KB (Stencil)', kolibri47: '92 KB (Stencil)', lion: '19 KB (Lit)', reactAria: '188 KB (React)' },
	{ anteil: 'Summe', kolibri46: '421 KB', kolibri47: '286 KB', lion: '221 KB', reactAria: '325 KB (+188 KB React)' },
];

const paarRows = [
	{ merkmal: 'Prüfungen bestanden (von 17)', kolibri: '16, eine nicht simulierbar', reactAria: '16, eine nicht simulierbar', lion: '17' },
	{ merkmal: 'Eigener Code (Zeilen)', kolibri: '592', reactAria: '455', lion: '472' },
	{ merkmal: 'davon Gestaltung (CSS)', kolibri: '175', reactAria: '225', lion: '269' },
	{ merkmal: 'Hochkontrastmodus (Zeilen CSS)', kolibri: 'in KoliBri enthalten', reactAria: '23', lion: '36' },
];

/** Die Fachjury (KI-Rollen, offen benannt). */
const JURY = [
	{ kuerzel: 'J1', rolle: 'Messmethodik und Statistik (Vorsitz)', sicht: 'Zählregeln, Hochrechnung, Reproduzierbarkeit' },
	{ kuerzel: 'J2', rolle: 'Staff-Frontend-Engineer, Headless-Praxis', sicht: 'React Aria, Ark UI und Base UI im Produktivbetrieb' },
	{ kuerzel: 'J3', rolle: 'Web-Components- und Build-Architektur', sicht: 'Stencil, Lit und Lion, Bundling, Tree-Shaking' },
	{ kuerzel: 'J4', rolle: 'Barrierefreiheit (BITV-Prüfpraxis)', sicht: 'WCAG und EN 301 549, Prüfaussagen, Hilfsmittel' },
	{ kuerzel: 'J5', rolle: 'Produktverantwortung öffentliche Verwaltung', sicht: 'Betrieb, Governance, Beschaffung, Wartung' },
] as const;

/** Urteile je Runde (Kurzfassung; Belege im Protokoll). */
const RUNDEN = [
	{
		titel: 'Runde 1 · Fakten, Daten und Darstellung',
		urteile: [
			['Prüfungstabelle zeigte für jede Basis die Summe aller Basen (251 statt 53, Kachel 1.255 statt 251)', 'begründet — Rechenfehler behoben'],
			['„KoliBri lädt 514 KB“ rechnete KoliBri die Fink-Paketierung mit allen Themes zu', 'begründet — Nachmessung mit genau einem Theme'],
			['Ein einzelner Import aus dem React-Adapter lädt alle 63 Komponentenklassen', 'begründet — neue Schwäche, Fix gemessen'],
			['Ark UI als „React only“, Gemeinde ohne Zahlen, Base UI als veraltete RC', 'begründet — korrigiert'],
			['Tiefenblick: React-Aria-Tabelle „Prüfstandsgrenze“ und FieldError ohne aria-Merkmale', 'begründet — widersprach den Rohdaten'],
			['„Keine Headless-Basis liefert einen Anzeige-Baustein“', 'teilweise begründet — Verhalten für 2 bis 4 von 15, ungestaltet'],
			['Einheiten gemischt, Kalender 314 gegen 302, Rundung, Lion-Fußnote', 'begründet oder teilweise begründet — präzisiert'],
		],
		einigung:
			'Uneins nur bei den 514 KB: Sie sind die Realität für Fink-Nutzer, aber kein Maß der Basis. Konsens: beide Zahlen getrennt ausweisen; die Bündelung aller Themes ist ein Hebel für Fink, keine Schwäche von KoliBri.',
	},
	{
		titel: 'Runde 2 · Methodik und Modell',
		urteile: [
			['Zirkularität: Die Vorgabe ist KoliBris Verhalten, „53 von 53“ ist kein Qualitätsbeleg', 'begründet — offen benannt'],
			['Hochrechnung rechnet eigene Fink-Komponenten zum Preis eines einfachen Vertreters hoch', 'begründet — drei Modelle, Spanne statt Punktwert'],
			['KoliBri-Spalte zählt 0 Zeilen Gestaltung, Fink hat 173 Zeilen Theme-Overrides', 'teilweise begründet — ausgewiesen, ändert das Ergebnis nicht'],
			['Lade-Fazit verglich nur leere Seiten', 'begründet — volle Seiten im Fazit'],
			['„Kurze Wege beim Träger“ ist ein Selbstbeleg', 'begründet — aus den Stärken gestrichen'],
			['Screenreader-Tests von React Aria fehlten, KoliBri-Prüfverfahren als abgeschlossen gelesen', 'begründet — beidseitig benannt'],
			['Codezeilen sind kein Aufwand in Stunden', 'unbegründet — im Bericht bereits benannt'],
		],
		einigung:
			'Uneins beim Modell: Modell B gilt als zu KoliBri-freundlich (Ark UI liefert viele Fink-Eigenkomponenten fertig), Modell A als zu Headless-freundlich (der Dialog ist der einfachste Vertreter seiner Art). Konsens: Kein Modell ist das richtige; der Bericht nennt die Spanne über alle drei. Die Richtung ist in allen Modellen gleich.',
	},
	{
		titel: 'Runde 3 · Gesamturteil und Optimierungsplan',
		urteile: [
			['„KoliBri ist nach diesen Messwerten die beste Basis“ ist zu stark', 'begründet — auf Finks Anforderungsprofil eingegrenzt'],
			['Framework-Argument: Lion und Ark UI sind ebenfalls framework-übergreifend', 'teilweise begründet — präzisiert'],
			['Zahlen in Kurzfassung, Fazit und Grenzen nach den Korrekturen nicht mehr deckungsgleich', 'begründet — angeglichen'],
			['Optimierungshebel ohne Reihenfolge, Messwert und Adressat', 'begründet — Optimierungsplan neu'],
			['input-file-Befund stammt aus KoliBri 4.x', 'teilweise begründet — mit Prüfvermerk'],
		],
		einigung:
			'Uneins beim Gesamturteil: Für ein reines React-Produkt mit eigenem Design-Team sind React Aria oder Ark UI schneller. Konsens: Das Urteil gilt für Finks Profil (vier Framework-Welten, BITV-Pflicht, breites gestaltetes Set) und ist an die Lade-Hebel K1 und F1 gebunden.',
	},
] as const;

/** Optimierungsplan, nach gemessener Wirkung sortiert. */
const PLAN = [
	{
		prio: 'K1',
		an: 'KoliBri',
		hebel:
			'„sideEffects“ in @public-ui/components auf Loader und globales CSS begrenzen, damit die Komponentenmodule tree-shakebar werden (alternativ Unterpfade je Komponente im Adapter).',
		wirkung:
			'Ein Import aus dem React-Adapter lädt heute 182 KB und alle 63 Komponentenklassen, mit Fix 55 KB und 2 Klassen. Volle Seiten: −70 KB (KoliBri mit Adapter), −105 KB (Fink). Laufzeitprobe ohne Fehler.',
		status: 'gemessen',
	},
	{
		prio: 'K2',
		an: 'KoliBri',
		hebel: 'Theme-Stile je Komponente nachladen statt das ganze Theme beim Registrieren.',
		wirkung: 'Das Default-Theme bringt die Stile aller rund 47 Komponenten vorab (93 KB gzip auf der leeren Seite). Erwartet −60 bis −75 KB je Seite.',
		status: 'geschätzt',
	},
	{
		prio: 'K3',
		an: 'KoliBri',
		hebel: 'Datumswahl als Kernbaustein: Kalender-Raster mit Markierungen, Sperrtagen und Grenzen in kol-input-date.',
		wirkung: 'Größter Eigenbaustein von Fink (314 Zeilen); React Aria, Lion und Ark UI liefern die Logik (195 bis 228 Zeilen Nachbau).',
		status: 'gemessen',
	},
	{
		prio: 'K4',
		an: 'KoliBri',
		hebel: 'Bedien-Bausteine aufnehmen, die Ark UI fertig mitbringt: Tag-Eingabe, Einmalcode, Segment-Auswahl, Splitter, Stepper, Tour, Bewertung, Karussell.',
		wirkung: 'Finks zusammengesetzte Eingaben kosten 1.117 eigene Zeilen in sechs Komponenten; Issues #11658 bis #11662 liegen vor.',
		status: 'gemessen (Zeilen)',
	},
	{
		prio: 'K5',
		an: 'KoliBri',
		hebel: 'kol-input-file mit Drop-Zone und Dateiliste.',
		wirkung: '144 von 175 CSS-Zeilen des Fink-Bausteins, gemessen mit KoliBri 4.x; in 5.0 erneut zu prüfen.',
		status: 'Prüfvermerk',
	},
	{
		prio: 'K6',
		an: 'KoliBri',
		hebel: 'Prüfnachweise veröffentlichen: Screenreader-Matrix je Komponente und Abschluss des BITV-orientierten Verfahrens.',
		wirkung: 'Heute ist „geprüft“ ein laufendes Verfahren, kein Nachweis je Komponente; React Aria dokumentiert Tests mit Screenreadern.',
		status: 'Prozess',
	},
	{
		prio: 'K7',
		an: 'KoliBri',
		hebel: 'Ökosystem stärken: Beispiele, Starter, Rezepte, Sichtbarkeit.',
		wirkung: `${sterne.fink.toLocaleString('de-DE')} Sterne gegen ${sterne.lion.toLocaleString('de-DE')} bis ${sterne['react-aria'].toLocaleString('de-DE')}.`,
		status: 'Prozess',
	},
	{
		prio: 'K8',
		an: 'KoliBri',
		hebel: 'Idee: Fokus- und Tastaturmuster (Fokusfalle, Roving Tabindex) als exportierte Helfer.',
		wirkung: 'Nicht gemessen.',
		status: 'Idee',
	},
	{
		prio: 'F1',
		an: 'Fink',
		hebel: 'Themes als getrennte Pakete; der Kern registriert nur das Fink-Theme.',
		wirkung:
			'Der Kernchunk bündelt drei KoliBri-Themes (rund 166 KB gzip) und 14 Marken-Themes. Leere Seite 542 KB gegen 197 KB mit einem Theme: −345 KB sind Paketierung, nicht Basis.',
		status: 'gemessen',
	},
	{
		prio: 'F2',
		an: 'Fink',
		hebel: 'Laufzeit-Farbauflösung im fink-chip (37 Zeilen) auf _variant umstellen.',
		wirkung: 'Seit KoliBri 4 entbehrlich.',
		status: 'Aufräumen',
	},
] as const;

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
				_description={t(
					'Welche Basis trägt ein Design System wie Fink? KoliBri wird gegen vier Headless-Bibliotheken gestellt — React Aria, Lion, Ark UI und Base UI. Fünf Komponenten aus fünf interaktiven Arten werden je Basis als Baustein mit denselben Eigenschaften nachgebaut, in denselben Fink-Tokens, mit demselben Prüfstand und drei Messläufen ohne Wiederholungen. Eine Fachjury hat den Bericht in drei Runden kreuzverhört; die Befunde sind behoben, die Lade-Größe von KoliBri ist mit genau einem Theme nachgemessen.',
				)}
			/>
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
						{t('Verhalten: Gleichstand — alle Basen bestehen die Prüfungen stabil')} ({stabilGesamt.toLocaleString('de-DE')} {t('von')}{' '}
						{laeufeGesamt.toLocaleString('de-DE')}
						{t(', dazu 14 Kalender-Prüfungen ohne Baustein bei Base UI). Weil die Vorgabe KoliBris eigenes Verhalten ist, ist das kein Vorsprung für KoliBri.')}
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
							'Pflege: Jede eigene Zeile bleibt bei Fink — getestet, bei jedem Update geprüft, verantwortet. Auf KoliBri trägt Fink {{eigen}} von {{alle}} Bausteinen selbst, auf jeder Headless-Basis alle. KI macht das Schreiben billig, die Prüfung durch Menschen und die Verantwortung nicht.',
							{ eigen: zahl(eigeneBausteine), alle: zahl(alleBausteine) },
						)}
					</li>
					<li>
						{t(
							'Lade-Größe: KoliBri ist schwerer, aber deutlich weniger als zuerst berichtet. Volle Seite mit allen Bausteinen, KoliBri mit genau einem Theme:',
						)}{' '}
						{kb(nachmessung['kolibri-wc'].alle)} {t('gegen')} {kb(Math.min(...alleHeadless))} {t('bis')} {kb(Math.max(...alleHeadless))}
						{t('. Die früher genannten 514 KB Grundlast sind das Fink-Paket, das alle Themes bündelt — ein Hebel für Fink, keine Eigenschaft von KoliBri.')}
					</li>
					<li>
						{t(
							'Neu entdeckt: Ein einziger Import aus KoliBris React-Adapter lädt alle 63 Komponenten (182 KB). Mit einer Zeile in der package.json von KoliBri sind es 55 KB — der wirksamste einzelne Optimierungshebel.',
						)}
					</li>
				</ul>
			</div>

			<section className="section" aria-labelledby="headless-setup">
				<h2 id="headless-setup">{t('Das Experiment')}</h2>
				<p className="section-intro">
					{t(
						'Die Frage dahinter: Das gängige Modell „Headless-Bibliothek für Verhalten, eigenes CSS für Gestaltung“ gilt als der schnellere Weg. Für ein Designsystem der Verwaltung mit 97 Komponenten, mehreren Frameworks und BITV-Pflicht stimmt das vielleicht nicht. Fünf Komponenten aus fünf interaktiven Arten wurden deshalb je Basis als Baustein mit Eigenschaften neu gebaut:',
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
						'Die Spielregeln: Die Vorgabe ist das Verhalten der Fink-Komponente. Alle Nachbauten übernehmen dieselben deutschen Texte und dieselbe Tastaturbedienung und stehen in den Fink-Tokens. Gezählt wird der Baustein (Logik, Gestaltung, interne Bedienwörter), nicht die anwendende Seite; der Code wird erst nach einheitlicher Formatierung gezählt, und der Fink-Code am selben Tag wie die geladenen Pakete (0.1.1).',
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
						'Die Vorgabe ist KoliBris Verhalten, also besteht KoliBri seine eigene Vorgabe zwangsläufig. Unabhängig von KoliBri sind nur axe-core, Reflow und Konsolenfehler. Die Nachbauten bilden nur den geprüften Ausschnitt nach — die Tabelle etwa ohne Blättern, Auswahl und Spalteneinstellungen —, was die Headless-Werte eher drückt. Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams; die Jury hat Aussagen zugunsten von KoliBri deshalb besonders streng geprüft.',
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
						'Sterne: Variantenauswahl des Experiments vom 05.12.2026, KoliBri vom 20.11.2026. Paketinhalte von Base UI 1.9.0, React Aria 1.22.1, Ark UI 5.40.1 und Lion 0.27.0 von der Jury geprüft. Weitere Headless-Bibliotheken (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) sind als Kandidaten geprüft, aber nicht gemessen; die Auswahl ist im Experiment dokumentiert (VARIANTEN-AUSWAHL.md).',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-code">
				<h2 id="headless-code">{t('Schritt 1 · Aufwand: eigener Code je Baustein')}</h2>
				<p className="section-intro">
					<strong>{t('Was wäre, wenn Fink mit alternativen Headless-Bibliotheken umgesetzt worden wäre?')}</strong>{' '}
					{t(
						'Genau das misst der Rest dieser Seite: Jede Spalte ist Fink auf dieser Basis — die KoliBri-Spalte ist die Realität (Fink 0.1.1), die anderen vier Spalten sind die Nachbauten mit denselben fünf Komponenten, derselben Vorgabe und denselben Prüfungen.',
					)}
				</p>
				<Tabelle
					id="headless-code"
					kopf={[t('Komponente'), ...VARIANTEN.map((v) => t(v.name))]}
					zeilen={[
						...KOMPONENTEN.map((k) => [t(k.titel), ...VARIANTEN.map((v) => zahl(e.code[k.id]?.[v.id]))]),
						[t('Tag-Eingabe und Datei-Upload (zusammen)'), ...VARIANTEN.map((v) => zahl(e.code['paar']?.[v.id]))],
					]}
				/>
				<p className="small muted">
					{t(
						'Zeilen ohne Leerzeilen und Kommentare, erst nach einheitlicher Formatierung gezählt. Die KoliBri-Spalte zählt bei den vier 1:1-Bausteinen 0 (die Basis liefert sie, registriert unter dem Fink-Präfix) und beim Kalender die eigenen Quellen samt deutscher Texte und des ganzen Helfers utils/shared.ts (314); die Hochrechnung verteilt den Helfer nach tatsächlichen Importen und zählt deshalb 302. Ganz ohne Gestaltung ist die KoliBri-Spalte nicht: Fink legt 173 Zeilen Theme-Overrides über das Default-Theme von KoliBri (13 Theme-Einträge, Fink 0.1.6); sie stehen in Schritt 5. Der Bindestrich bei Tag-Eingabe/Datei-Upload: Diese frühere Prüfseite wurde nur auf KoliBri, React Aria und Lion gebaut. Kein Baustein: Base UI liefert keine Datumswahl; ein Nachbau wäre eine Neuentwicklung und kein Messwert.',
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
						{t('Jede Basis besteht jede laufende Prüfung in allen drei Läufen; zusammen')} {stabilGesamt.toLocaleString('de-DE')} {t('von')}{' '}
						{laeufeGesamt.toLocaleString('de-DE')}, {t('dazu')} {offenGesamt.toLocaleString('de-DE')} {t('Prüfungen ohne Baustein.')}
					</li>
					<li>
						{t(
							'Base UI liefert keinen Kalender: Die 14 Kalender-Prüfungen laufen für diese Basis nicht (Baustein fehlt), sie zählen weder als bestanden noch als Fehler.',
						)}
					</li>
					<li>
						{t(
							'KoliBris 53 von 53 belegen keinen Vorsprung: Die Vorgabe ist KoliBris eigenes Verhalten. Belegt ist, dass die Headless-Basen dieses Verhalten vollständig erreichen.',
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
						'Gemessen wird die ganze Seite, gzip, ohne Schriften. Die erste Spalte ist Fink 0.1.1, wie es ausgeliefert wird: Das Paket registriert drei vollständige KoliBri-Themes und 14 Marken-Themes im Kern. Ein Vergleich der Basen darf aber nur ein Theme laden — üblicherweise ist jedes Theme ein eigenes Paket. Die Jury hat KoliBri deshalb nachgemessen: KoliBri 5.0.0-beta.3 mit genau einem Theme (@public-ui/theme-default), dieselben Tokens, dieselbe Methode, einmal mit KoliBris React-Adapter und einmal als reine Web Components.',
					)}
				</p>
				<Tabelle
					id="headless-auslieferung"
					kopf={[t('Seite'), ...LADE_SPALTEN.map((s) => t(s.name))]}
					zeilen={SEITEN.map((s) => [t(SEITEN_TITEL[s]), ...LADE_SPALTEN.map((sp) => kb(sp.wert(s)))])}
				/>
				<p className="small muted">
					{t(
						'Fink und Headless-Spalten: Messung vom 05.12.2026; die Nachmessung reproduziert die Headless-Werte exakt, die Fink-Seiten liegen 28 bis 35 KB höher. Die Fink-Seiten laden zusätzlich Schriften (bis 76 KB). React-Aria- und Base-UI-Seiten tragen die React-Laufzeit (59 KB gzip), die KoliBri-Web-Components- und Lion-Seiten keine. Lions Bibliothek lädt erst mit dem ersten Baustein; die Stichprobenseiten nutzen nur einen Teil davon (+45 KB). Zur Einordnung der Fink-Spalte: Der Kernchunk des Fink-Pakets enthält die Themes default, bwst und desy-v11 (zusammen rund 166 KB gzip) und 14 Marken-Themes.',
					)}
				</p>
				<h3 id="headless-adapter">{t('Was ein einzelner Import aus dem React-Adapter lädt')}</h3>
				<p className="section-intro">
					{t(
						'Der Sprung von 197 KB (leer) auf über 400 KB beim ersten Baustein hat eine einfache Ursache: @public-ui/components erklärt in seiner package.json „sideEffects: true“. Der React-Adapter importiert alle Komponentenmodule statisch; weil das Paket Seiteneffekte behauptet, darf der Bundler keines verwerfen. Die Probe baut jeweils nur einen Import:',
					)}
				</p>
				<Tabelle
					id="headless-adapter"
					kopf={[t('Import'), t('heute'), t('Komponentenklassen heute'), t('Komponentenmodule seiteneffektfrei'), t('Komponentenklassen danach')]}
					zeilen={adapterProbe.map((p) => [<code key="i">{p.import}</code>, kb(p.heute), zahl(p.klassenHeute), kb(p.mitK1), zahl(p.klassenMitK1)])}
				/>
				<p className="small muted">
					{t('Volle Seiten mit Fix: KoliBri mit Adapter')} {kb(nachmessung['kolibri-react'].alle)} → {kb(nachmessung['kolibri-react-k1'].alle)}
					{t(', Fink')} {kb(nachmessung['fink-paket'].alle)} → {kb(nachmessung['fink-paket-k1'].alle)}
					{t(
						'. Eine Laufzeitprobe rendert kol-input-text und kol-badge mit dem Fix ohne Konsolenfehler. Die Vue- und Angular-Adapter sind gleich gebaut, aber nicht gemessen.',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-stichprobe">
				<h2 id="headless-stichprobe">{t('Schritt 4 · Hochrechnung auf die Gesamtbibliothek (97 Komponenten)')}</h2>
				<p className="section-intro">
					{t(
						'Je Art der Mittelwert der Stichprobe (auf ganze Zeilen gerundet) mal die Zahl der Komponenten der Art. Die Spalte „KoliBri (echt gezählt)“ ist keine Schätzung: Jede der 47 eigenen Fink-Komponenten wurde einzeln gezählt (Tag 0.1.1), gemeinsame Helfer und deutsche Texte nach tatsächlichen Importen verteilt — sie steht als Gegenprobe zu den Schätzungen der anderen Spalten. „≥“ heißt: Es gibt offene Posten — Arten, für die diese Basis keinen Messwert hat. Nichts wird auf 0 oder pauschal weitergerechnet, was nicht gemessen wurde.',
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
							zahl(97),
							zahl(50),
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
						'So ist die Tabelle zu lesen: Die Spalten messen Verschiedenes. Die KoliBri-Spalte zählt nur Finks eigenen Code — die 1:1-Bausteine kommen von KoliBri und kosten 0. Die Headless-Spalten rechnen den Nachbau aller Komponenten der Art hoch, denn dort liefert die Basis nichts vor. Beispiel „Überlagerungen“: KoliBris 806 Zeilen sind die vier eigenen Komponenten (Consent-Banner, Menü, Popconfirm, Tour); React Aria 333 Zeilen sind der Dialog-Nachbau mal 9. Damit kosten auf der Headless-Seite auch Tour und Menü nur so viel wie ein Dialog — genau diesen Einwand prüft Schritt 5 mit drei Modellen.',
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
					{zahl(kalenderMax)} {t('Zeilen auf React Aria, Lion und Ark UI gegen')} {zahl(e.code.calendar?.fink ?? 0)}{' '}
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
						'Die Hochrechnung lässt die größten Arten offen. Diese Rechnung vervollständigt sie: offene Zusammengesetzte Eingaben wie auf React Aria und Lion, offene Datumswahl wie der Eigenbau auf KoliBri, die 22 eigenen Anzeige-Bausteine wie auf KoliBri gezählt. Die Basis-Bibliothek selbst ist nicht eingerechnet. Modell A ist das Modell des Berichts: die 15 übernommenen Anzeige-Bausteine zum Mittel der eigenen (1.948 Zeilen).',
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
						'Die Jury hat Modell A angefochten: Es rechnet die eigenen Fink-Komponenten auf der Headless-Seite zum Preis eines einfachen Vertreters (Tour zum Preis eines Dialogs, Transfer-Liste zum Preis einer Tabelle). Modell B rechnet einheitlich — eigene Komponenten kosten auf jeder Basis so viel wie auf KoliBri. Modell C ist Headless-freundlich — die 15 übernommenen Anzeige-Bausteine kosten nur so viel wie ein Pflichtfeld.',
					)}
				</p>
				<Tabelle
					id="headless-modelle"
					kopf={[t('Basis'), t('Modell A (Bericht)'), t('Modell B (einheitlich)'), t('Modell C (Headless-freundlich)')]}
					zeilen={[
						[
							t('KoliBri'),
							zahl(modelle.kolibri),
							zahl(modelle.kolibri),
							`${zahl(modelle.kolibri)} (${zahl(modelle.kolibriMitOverrides)} ${t('mit Overrides')})`,
						],
						...HEADLESS.map((v) => [t(nameVon(v)), zahl(modelle.A[v]), zahl(modelle.B[v]), zahl(modelle.C[v])]),
					]}
				/>
				<p className="small muted">
					{t('Mehraufwand der Headless-Basen: Modell A')} {zahl(modellASpanne[0])} {t('bis')} {zahl(modellASpanne[1])}
					{t(' Zeilen; über alle Modelle')} {zahl(mehrMin)} {t('bis')} {zahl(mehrMax)}{' '}
					{t(
						'Zeilen (Untergrenze mit den 173 Zeilen Fink-Overrides auf der KoliBri-Seite). Gegen Modell B spricht, dass Ark UI viele Fink-Eigenkomponenten fertig mitbringt (Tour, Stepper, Inhaltsverzeichnis, Karussell, Bewertung, PIN- und Tag-Eingabe, Datei-Upload, Segment-Auswahl, Splitter); gegen Modell A, dass der Dialog der einfachste Vertreter seiner Art ist. Die Richtung ist in allen drei Modellen gleich.',
					)}
				</p>
				<p className="section-intro">
					<strong>{t('Ist KoliBri die bessere Basis für Fink?')}</strong>{' '}
					{t(
						'Beim eigenen Code ja, in allen drei Modellen. Das gilt für Finks Anforderungsprofil — vier Framework-Welten, BITV-Pflicht, ein breites gestaltetes Set — und es ist an die Lade-Hebel im Optimierungsplan gebunden. Für ein reines React-Produkt mit eigenem Design-Team ist das Urteil ausdrücklich nicht gefällt. Der Unterschied liegt darin, wer welche Arbeit übernimmt: KoliBri übernimmt Gestaltung und Barrierefreiheits-Ränder, die Headless-Basen die tiefere Widget-Logik.',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-pflege">
				<h2 id="headless-pflege">{t('Schritt 6 · Pflegeanteil: wer die eigenen Zeilen dauerhaft verantwortet')}</h2>
				<p className="section-intro">
					{t(
						'Zeilen zählen misst nur den Bau. Jede eigene Zeile bleibt danach bei Fink: Sie muss dauerhaft getestet, bei jedem Update der Basis erneut geprüft, bei Fehlern selbst behoben und gegenüber den Nutzenden verantwortet werden — für Richtigkeit und für Barrierefreiheit. Dieser Pflegeanteil endet nicht mit der Auslieferung, und er wächst mit jedem eigenen Baustein.',
					)}
				</p>
				<Tabelle
					id="headless-pflege"
					kopf={[t('Dauerhafte Aufgabe'), t('KoliBri-Weg'), t('Headless-Weg (jede Basis)')]}
					zeilen={[
						[
							t('Bausteine, die Fink selbst baut, testet und verantwortet'),
							t('{{anteil}} von {{alle}}', { anteil: zahl(eigeneBausteine), alle: zahl(alleBausteine) }),
							t('{{anteil}} von {{alle}}', { anteil: zahl(alleBausteine), alle: zahl(alleBausteine) }),
						],
						[
							t('Eigener Code, dauerhaft zu pflegen (Modelle A bis C)'),
							t('{{zeilen}} Zeilen ({{mitOverrides}} mit Overrides)', { zeilen: zahl(modelle.kolibri), mitOverrides: zahl(modelle.kolibriMitOverrides) }),
							t('{{min}} bis {{max}} Zeilen', { min: zahl(eigenMin), max: zahl(eigenMax) }),
						],
						[
							t('Gestaltung und Hochkontrastmodus prüfen'),
							t('173 Zeilen Overrides auf einem Theme, das KoliBri pflegt'),
							t('vollständig eigen, in jedem Baustein'),
						],
						[
							t('Tests, die die Basis selbst pflegt'),
							t('{{dateien}} Testdateien, rund {{unit}} Unit-Tests und {{e2e}} E2E-Prüfungen in {{komponenten}} Komponenten', {
								dateien: zahl(KOLIBRI_TESTS.dateien),
								unit: zahl(rundeHundert(KOLIBRI_TESTS.unit)),
								e2e: zahl(KOLIBRI_TESTS.e2e),
								komponenten: zahl(KOLIBRI_TESTS.e2eKomponenten),
							}),
							t('Verhalten der Basis; Gestaltung, Texte, Zusammenbau und Anzeige-Bausteine testet Fink'),
						],
						[
							t('Barrierefreiheit (BITV) verantworten'),
							t('für die eigenen Bausteine; die übernommenen im Prüfverfahren des Trägers (läuft, Nachweis je Komponente steht aus)'),
							t('für alle Bausteine'),
						],
						[
							t('Brüche der Basis nachziehen'),
							t('ja — Beispiel: KoliBri 5.0.0-beta.5 hat den Toast entfernt; Fink streicht useToast() und 32 Aufrufe auf der Website'),
							t('ja — dazu die eigene Gestaltungsschicht, wenn sich Struktur oder Zustände der Basis ändern'),
						],
					]}
				/>
				<p className="small muted">
					{t(
						'Testzahlen von KoliBri: develop vom 06.12.2026, Unit-Tests aus dem Lauf vom selben Tag. Auch die Headless-Bibliotheken testen ihr Verhalten selbst; was dort fehlt, ist die Schicht darüber, und die trägt Fink. Ein Pflegeaufwand in Personentagen ist nicht gemessen: Er hängt an Team, Prüftiefe und Update-Takt.',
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
						'Der menschliche Anteil hängt nicht an den getippten Zeilen, sondern an den Bausteinen, die jemand fachlich vorgeben, durchsehen, mit Hilfsmitteln prüfen und freigeben muss — einmal beim Bau und wieder bei jedem Update der Basis. Auf dem KoliBri-Weg sind das {{eigen}} Bausteine, auf jeder Headless-Basis {{alle}} — rund doppelt so viele. Freiheit bei DOM und Gestaltung ist auf den Headless-Basen echt; bezahlt wird sie mit dieser dauerhaften Verantwortung, nicht nur mit dem Schreiben.',
						{ eigen: zahl(eigeneBausteine), alle: zahl(alleBausteine) },
					)}
				</p>
				<p className="small muted">
					{t(
						'Nachtrag nach dem Kreuzverhör, auf Hinweis des Auftraggebers; nicht von der Jury geprüft. Zahlen aus der Hochrechnung (Schritt 4 und 5) und aus dem KoliBri-Repository.',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-tiefenblick">
				<h2 id="headless-tiefenblick">{t('Schritt 7 · Tiefenblick: vier Features auf allen Basen')}</h2>
				<p className="section-intro">
					{t(
						'Zeilen messen Menge, nicht Mühe. Deshalb vier repräsentative Features im Detail: was jede Basis selbst liefert und welche Hürden der Nachbau tatsächlich nahm — die Stolpersteine sind die echten aus dem Experiment, von der Jury an den Nachbau-Quellen und Rohdaten nachgeprüft.',
					)}
				</p>
				<h3>{t('Datumswahl mit Markierungen, gesperrten Wochenenden und Grenzen')}</h3>
				<ul className="prose">
					<li>{t('KoliBri: liefert nichts; Fink baute die Monatsansicht komplett selbst (314 Zeilen) — der größte eigene Baustein der Stichprobe.')}</li>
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
					<li>{t('Base UI: keine Datumswahl, auch nicht in 1.9.0 — die Monatsansicht wäre ein kompletter Eigenbau wie auf KoliBri.')}</li>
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
					<li>{t('Base UI: keine Tabelle, auch nicht in 1.9.0 — Eigenbau. 132 Zeilen.')}</li>
				</ul>
				<h3>{t('Pflichtfeld mit Fehlermeldung als Alert')}</h3>
				<ul className="prose">
					<li>{t('KoliBri: fertig, 0 eigene Zeilen.')}</li>
					<li>
						{t(
							'React Aria: Validierung fertig; FieldError verkettet die Meldung, filtert aber die Rolle heraus — weil die Vorgabe eine alarmierende Meldung verlangt, ist sie ein eigenes alert-Element. 86 Zeilen.',
						)}
					</li>
					<li>{t('Lion: Validierung fertig; die Verkettung läuft über die eigene API (addToAriaDescribedBy), die Meldung liegt im Licht-DOM. 88 Zeilen.')}</li>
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
				<p className="section-intro">{t('Gegenüber den vier Headless-Basen, je mit Beleg aus Messung und Nachmessung:')}</p>
				<h3>{t('Das spricht für KoliBri')}</h3>
				<ul className="prose">
					<li>
						{t(
							'Weniger eigener Code: 50 der 97 Bausteine kommen 1:1 von KoliBri; über alle Komponenten spart der KoliBri-Weg je nach Modell 2.900 bis 5.900 Zeilen.',
						)}
					</li>
					<li>
						{t(
							'Weniger dauerhafte Verantwortung: Für 50 Bausteine pflegt KoliBri Tests, Gestaltung und Barrierefreiheit. Fink testet und verantwortet {{eigen}} statt {{alle}} Bausteine (Schritt 6).',
							{ eigen: zahl(eigeneBausteine), alle: zahl(alleBausteine) },
						)}
					</li>
					<li>
						{t(
							'Gestaltung, Layout und Hochkontrastmodus sind fertig in jeder Komponente. Keine Headless-Basis liefert Gestaltung; in der Vorgängermessung kostete allein der Hochkontrastmodus die Nachbauten 23 bis 36 Zeilen CSS je Baustein.',
						)}
					</li>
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
						{t(
							'Zentral behoben, überall angekommen: Korrekturen an Semantik und Übersetzungen ziehen in alle Komponenten und in jedes darauf gebaute System — zum Beispiel #11602 in 4.6.0, als eine gesetzte Übersetzung sämtliche Standardtexte ersetzte.',
						)}
					</li>
					<li>{t('Öffentlicher Träger (ITZBund), EUPL-Lizenz, laufendes BITV-orientiertes Prüfverfahren.')}</li>
					<li>
						{t('Theme-Varianten statt Laufzeitfarben: Badge-Varianten lassen sich seit Version 4 über _variant und Theme-Klassen anlegen (rund 20 pro Theme).')}
					</li>
				</ul>
				<h3>{t('Das spricht gegen KoliBri')}</h3>
				<ul className="prose">
					<li>
						{t('Lade-Größe: Mit genau einem Theme lädt eine volle Seite mit allen Bausteinen')} {kb(nachmessung['kolibri-wc'].alle)}{' '}
						{t('als Web Components, gegen')} {kb(Math.min(...alleHeadless))} {t('bis')} {kb(Math.max(...alleHeadless))}{' '}
						{t('auf den Headless-Basen. Allein die leere Seite trägt 139 KB: das ganze Theme (93 KB gzip) und den Kern (36 KB).')}
					</li>
					<li>
						{t(
							'React-Adapter lädt alles: Ein einziger Import aus @public-ui/react-v19 lädt alle 63 Komponenten (182 KB gzip); eine volle Seite mit Adapter wiegt',
						)}{' '}
						{kb(nachmessung['kolibri-react'].alle)}. {t('Ursache ist „sideEffects: true“ in @public-ui/components.')}
					</li>
					<li>
						{t(
							'Keine Datumswahl: Der Kalender ist der größte eigene Fink-Baustein (314 Zeilen samt Texten und Helfer). Drei der vier Headless-Basen liefern die Logik dafür fertig; nur Base UI nicht.',
						)}
					</li>
					<li>
						{t(
							'Schmaleres Set bei zusammengesetzten Eingaben: Ark UI bringt Tag-Eingabe, Einmalcode, Datei-Upload, Segment-Auswahl, Splitter, Stepper, Tour und Karussell fertig mit; auf KoliBri sind das Fink-Eigenbauten.',
						)}
					</li>
					<li>
						{t(
							'Festes DOM: Die innere Struktur der Komponenten ist nicht austauschbar. Seit Version 4 entschärfen Theme-Varianten das bekannteste Symptom, Eingriffe ins Innere einer kol-Komponente gehen weiterhin nicht.',
						)}
					</li>
					<li>
						{t('Kleinste Gemeinde im Vergleich:')} {sterne.fink.toLocaleString('de-DE')} {t('GitHub-Sterne gegen')} {sterne.lion.toLocaleString('de-DE')}{' '}
						{t('(Lion),')} {sterne.ark.toLocaleString('de-DE')} {t('(Ark UI),')} {sterne['base-ui'].toLocaleString('de-DE')} {t('(Base UI) und')}{' '}
						{sterne['react-aria'].toLocaleString('de-DE')} {t('(React Aria); weniger Beispiele und community-gepflegte Lösungen.')}
					</li>
					<li>
						{t(
							'Prüfnachweis: Das BITV-orientierte Verfahren läuft, ein veröffentlichter Nachweis je Komponente fehlt; React Aria dokumentiert Screenreader-Tests je Komponente.',
						)}
					</li>
					<li>
						{t(
							'Auch an der geprüften Basis gab es Fehler: Vor 4.6.0 ersetzte eine gesetzte Übersetzung sämtliche Standardtexte, sodass Rohschlüssel wie kol-close sichtbar wurden (#11602).',
						)}
					</li>
				</ul>
				<p className="small muted">
					{t(
						'Gestrichen nach Runde 2: „Kurze Wege beim Träger“. Meldung und Umsetzung der Korrekturen stammten von derselben Person; das belegt keine Reaktionszeit auf Meldungen von außen.',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-jury">
				<h2 id="headless-jury">{t('Kreuzverhör durch die Fachjury')}</h2>
				<p className="section-intro">
					{t(
						'Fünf Fachrollen haben den Bericht in drei Runden kreuzverhört. Jedes Urteil musste einstimmig fallen; jeder Befund wurde vor dem Urteil am Code, an den Rohdaten oder mit einer eigenen Nachmessung belegt und danach im Bericht behoben. Offen benannt: Die Jurorinnen und Juroren sind KI-Rollen, keine Menschen. Das vollständige Protokoll mit Belegen, Nachmessung und Proben liegt im Repository (berichte/headless-jury).',
					)}
				</p>
				<Tabelle id="headless-jury" kopf={[t('Kürzel'), t('Rolle'), t('Sicht')]} zeilen={JURY.map((j) => [j.kuerzel, t(j.rolle), t(j.sicht)])} />
				{RUNDEN.map((runde) => (
					<div key={runde.titel}>
						<h3>{t(runde.titel)}</h3>
						<ul className="prose">
							{runde.urteile.map(([einwand, urteil]) => (
								<li key={einwand}>
									{t(einwand)}: <strong>{t(urteil)}</strong>
								</li>
							))}
						</ul>
						<p className="small muted">
							<strong>{t('Einigung:')}</strong> {t(runde.einigung)}
						</p>
					</div>
				))}
			</section>

			<section className="section" aria-labelledby="headless-potenziale">
				<h2 id="headless-potenziale">{t('Optimierungsplan für KoliBri')}</h2>
				<p className="section-intro">
					{t(
						'Nach gemessener Wirkung sortiert und dem richtigen Adressaten zugeordnet: K für KoliBri, F für Fink. „Gemessen“ heißt in der Nachmessung belegt, „geschätzt“ aus Paketinhalten abgeleitet.',
					)}
				</p>
				<Tabelle
					id="headless-potenziale"
					kopf={[t('Prio'), t('Adressat'), t('Hebel'), t('Beleg und Wirkung'), t('Status')]}
					zeilen={PLAN.map((p) => [p.prio, t(p.an), t(p.hebel), t(p.wirkung), t(p.status)])}
				/>
				<p className="section-intro">
					<strong>{t('Erwartetes Bild:')}</strong> {t('Eine volle Fink-Seite mit allen Bausteinen lädt heute')} {kb(nachmessung['fink-paket'].alle)}{' '}
					{t('(Nachmessung). Mit einem Theme (F1) sind es')} {kb(nachmessung['kolibri-react'].alle)}
					{t(', zusätzlich mit K1')} {kb(nachmessung['kolibri-react-k1'].alle)}
					{t(', mit K2 geschätzt 325 bis 340 KB. Ohne React-Adapter, als Web Components, sind es schon heute')} {kb(nachmessung['kolibri-wc'].alle)}.{' '}
					{t('Zum Vergleich: React Aria')} {kb(nachmessung['react-aria'].alle)}, {t('Ark UI')} {kb(nachmessung.ark.alle)}.
				</p>
			</section>

			<section className="section" aria-labelledby="headless-empfehlung">
				<h2 id="headless-empfehlung">{t('Gesamtfazit')}</h2>
				<p className="section-intro">
					{t('Die Waage in einem Bild: KoliBri spart')} {rundeHundert(mehrMin).toLocaleString('de-DE')} {t('bis')}{' '}
					{rundeHundert(mehrMax).toLocaleString('de-DE')} {t('Zeilen eigenen Code und kostet dafür, mit einem Theme gemessen,')}{' '}
					{abstandMin.toLocaleString('de-DE')} {t('bis')} {abstandMax.toLocaleString('de-DE')}{' '}
					{t(
						'KB mehr auf einer vollen Seite, festes DOM und die kleinste Gemeinde. Die Headless-Basen kaufen Lade-Größe, tiefere Widget-Logik und freies DOM mit dem Aufwand, Gestaltung, Hochkontrastmodus und Anzeige-Bausteine selbst zu bauen und auf Dauer zu testen und zu verantworten. Das Fink-Paket, wie es heute ausgeliefert wird, liegt',
					)}{' '}
					{abstandFinkMin.toLocaleString('de-DE')} {t('bis')} {abstandFinkMax.toLocaleString('de-DE')}{' '}
					{t('KB über den Headless-Seiten — der größte Teil davon ist Paketierung (F1) und der React-Adapter (K1), nicht die Basis.')}
				</p>
				<p>
					{t(
						'Wie die Umsetzung auf den anderen Basen gewesen wäre: Auf React Aria am schnellsten bei Kalender und Tabelle, aber nur für React und ohne jede Gestaltung. Auf Ark UI mit den meisten fertigen Bausteinen für Finks Eigenkomponenten, aber ohne Tabelle und ohne Angular. Auf Lion framework-übergreifend und am leichtesten, aber ohne Tabelle und mit Nacharbeit im Schatten-DOM. Auf Base UI, auch in 1.9, ohne Datumswahl und Tabelle. In jedem Fall wären Gestaltung, Hochkontrastmodus und die gestalteten Anzeige-Bausteine Eigenarbeit gewesen.',
					)}
				</p>
				<ul className="prose">
					<li>
						{t(
							'Mehrere Frameworks, BITV-Pflicht, breites gestaltetes Set: KoliBri. Es ist die einzige Basis im Vergleich, die Gestaltung, Hochkontrastmodus und Anzeige-Bausteine für alle vier Framework-Welten mitliefert.',
						)}
					</li>
					<li>
						{t(
							'Ein React-Team mit Schwerpunkt Datum und Tabellen und eigenem Design-Team: React Aria. Die tiefste Logik; Gestaltung und alle Anzeige-Bausteine entstehen in Eigenregie.',
						)}
					</li>
					<li>{t('Breites Set für React, Vue, Solid oder Svelte: Ark UI. Tour, Splitter, PIN- und Tag-Eingabe inklusive, keine Tabelle.')}</li>
					<li>{t('Web Components mit Formular-Fokus und kleiner Lade-Größe: Lion. Robust in allen Frameworks, schmaler im Set.')}</li>
					<li>{t('Grundbausteine in React: Base UI. Datumswahl und Tabelle fehlen auch in 1.9.')}</li>
					<li>
						{t(
							'Für Fink bleibt KoliBri die tragfähigere Basis — unter der Bedingung, dass F1 (ein Theme je Paket) und K1 (tree-shakebare Komponentenmodule) umgesetzt werden; sonst zahlen Fink-Nutzer ein Mehrfaches der nötigen Lade-Größe.',
						)}
					</li>
				</ul>
				<p>
					{t(
						'Das verbreitete Kostenmodell, Headless spare je Baustein 15 bis 60 % gegenüber dem Eigenbau, ließ sich in der Stichprobe nicht bestätigen: Bei vier von fünf Bausteinen liegt der Nachbau-Aufwand auf Fink-Niveau oder darüber. Beträge aus solchen Modellen sind Obergrenzen, keine belegten Ersparnisse.',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-vorgaenger">
				<h2 id="headless-vorgaenger">{t('Vorgängermessung: zwei Kompositionen, drei Basen (November 2026)')}</h2>
				<p className="section-intro">
					{t(
						'Der erste Stand des Vergleichs: Tag-Eingabe und Datei-Upload auf KoliBri, React Aria und Lion, damals noch mit der anwendenden Seite im Zählwert. Er bleibt dokumentiert, wird aber nicht weitergeführt — der jetzige Prüfstand zählt nur noch den Baustein.',
					)}
				</p>
				<Tabelle
					id="headless-vorgaenger"
					kopf={[t('Merkmal'), t('KoliBri'), t('React Aria'), t('Lion')]}
					zeilen={paarRows.map((row) => [t(row.merkmal), t(row.kolibri), t(row.reactAria), t(row.lion)])}
				/>
				<ul className="prose">
					<li>
						{t(
							'Warum nur Lion 17 von 17 ausführt: Die beiden Lücken treffen je eine andere Variante — die native Vorschlagsliste (datalist) geht im headless Chromium nicht auf, und die Dropzone von React Aria prüft dataTransfer.effectAllowed, das bei synthetischen Ereignissen immer „none“ ist. Die 17 von 17 sind eine Feststellung zum Prüfstand, keine bessere Funktionalität.',
						)}
					</li>
					<li>
						{t(
							'Zwei KoliBri-Lücken kosteten Anpassungsarbeit: 37 Zeilen Farbauflösung, weil kol-badge Farben nur über vordefinierte Paletten annahm — seit Version 4 entbehrlich — und 144 von 175 CSS-Zeilen um kol-input-file, das die Dateiliste nicht mitbringt. Lions input-file liefert genau diese Bedien-UI mit.',
						)}
					</li>
					<li>
						{t(
							'Headless verlagert Arbeit ins eigene CSS: 50 bis 94 Zeilen Gestaltung mehr als KoliBri, dazu der Hochkontrastmodus (23 und 36 Zeilen), den KoliBri in jeder Komponente mitbringt.',
						)}
					</li>
				</ul>
				<h3>{t('Die ganze Seite damals, gzip je Antwort')}</h3>
				<BarList unit="KB" rows={[...pageGzipRows]} />
				<p className="small muted">
					{t(
						'Diese Werte sind KoliBri pur mit dem Default-Theme, nicht das Fink-Paket: KoliBri ist von 4.5.0 auf 4.7.0-rc.1 um rund den Faktor zehn leichter geworden. Dass eine Fink-Seite heute dennoch über 800 KB lädt, liegt an der Paketierung von Fink (alle Themes) und am React-Adapter — siehe Schritt 3.',
					)}
				</p>
				<h3 id="headless-bibliothek">{t('Bibliothek gegen Bibliothek')}</h3>
				<p className="section-intro">
					{t('Minifiziert (nicht gzip), ohne Theme, ohne Fink und ohne Framework-Wrapper: Nur so sind die Bibliotheken selbst vergleichbar.')}
				</p>
				<Tabelle
					id="headless-bibliothek"
					kopf={[t('Anteil'), 'KoliBri 4.6.0', 'KoliBri 4.7.0-rc.1', 'Lion 0.27.0', 'React Aria 1.22.1']}
					zeilen={bibliothekRows.map((row) => [t(row.anteil), row.kolibri46, row.kolibri47, row.lion, row.reactAria])}
				/>
				<ul className="prose">
					<li>
						{t(
							'KoliBris eigener Code ist etwa so groß wie Lions Bibliothek und halb so groß wie React Aria. Mit 4.7 liegt KoliBri insgesamt zwischen beiden. Der Abstand zu Lion ist das Basis-CSS, das Lion nicht mitliefert, und die größere Laufzeit von Stencil.',
						)}
					</li>
					<li>
						{t('React Aria ist eine React-Bibliothek: Die React-Laufzeit (188 KB minifiziert) kommt hinzu und ist für Anwendungen ohne React kein Gewinn.')}
					</li>
				</ul>
			</section>

			<section className="section" aria-labelledby="headless-pruefstaende">
				<h2 id="headless-pruefstaende">{t('Die Prüfstände selber ansehen')}</h2>
				<p className="section-intro">
					{t(
						'Alle fünf Basen liegen als startbare Seiten im Experiment (experiments/basis-vergleich). Jede Seite zeigt die Komponenten in den Fink-Tokens mit dem Ereignisprotokoll des Prüfstands. Die Seiten der Nachmessung (KoliBri mit einem Theme, mit Adapter und als Web Components) und die Proben liegen in berichte/headless-jury/nachmessung.',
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
							'Die Vorgabe ist KoliBris Verhalten; die Prüfungen belegen Gleichstand, keinen Vorsprung. Unabhängig von KoliBri sind nur axe-core, Reflow und Konsolenfehler.',
						)}
					</li>
					<li>
						{t('Fünf von 97 Fink-Komponenten, je Art einer. Komplexe Nachbarn wie Baum, Combobox oder Datumsfeld mit Eingabe vertreten ihre Art noch dünn.')}
					</li>
					<li>
						{t(
							'Die Hochrechnung hängt am Modell: 2.900 bis 5.900 Zeilen Mehraufwand über drei Modelle. Offene Posten: Zusammengesetzte Eingaben (Ark UI, Base UI), Datumswahl (Base UI), gestaltete Anzeige-Bausteine (alle Headless-Basen).',
						)}
					</li>
					<li>
						{t(
							'Gemessen mit den Versionen vom 05.12.2026; Base UI noch als 1.0.0-rc.0 unter altem Paketnamen. Inzwischen erschienen Base UI 1.9.0, React Aria 1.23.0 und Lion 0.28.0; die Paketinhalte ändern die Aussagen nicht, gemessen sind sie nicht.',
						)}
					</li>
					<li>
						{t(
							'Die Nachmessung „KoliBri mit einem Theme“ misst geladene Bytes und dass die Komponenten rendern; die Verhaltensprüfungen sind dort nicht erneut gelaufen. Die Fink-Seiten luden in der Nachmessung 28 bis 35 KB mehr als in der Erstmessung.',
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
						{t(
							'Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams. Das Kreuzverhör stammt von fünf KI-Rollen; alle Befunde sind am Code, an den Rohdaten oder durch Nachmessung belegt (berichte/headless-jury).',
						)}
					</li>
					<li>{t('Nächster Schritt: TanStack Table als Spezialist für die Tabelle; Verhaltensprüfungen für KoliBri mit einem Theme.')}</li>
				</ul>
			</section>

			<p className="small muted">
				{t('Quelle: experiments/basis-vergleich (STICHPROBE.md, REVIEW.md) und berichte/headless-jury, Messstand')} {e.stand}
				{t(', Fink-Quellen am Tag')} {e.finkTag}.{' '}
				{t('Anbieterdaten: Design-System-Landschaft europäischer Peers (docs/design-system-landschaft.md), Stand 20.11.2026.')}
			</p>
		</div>
	);
}
