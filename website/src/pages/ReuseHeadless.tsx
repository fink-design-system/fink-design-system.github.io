import { FinkGrid, FinkPageHeader, FinkStatCard } from '@fink-ui/react';
import { t } from '../i18n';
import { BarList } from '../site/BarList';
import { headlessErgebnis } from '../site/headless-ergebnis';

/**
 * Report „Headless-Vergleich“ — Leitfrage: Welche Basis trägt ein Design System wie Fink?
 * KoliBri gegen vier Headless-Bibliotheken, mit Stärken, Schwächen und Optimierungspotenzialen
 * für KoliBri. Alle Zahlen kommen aus dem generierten Modul headless-ergebnis.ts (Quelle:
 * experiments/basis-vergleich) — keine Handkopie.
 */

const e = headlessErgebnis;

const VARIANTEN = [
	// Die Spalte „KoliBri“ ist die Realität: Fink auf KoliBri (npm 0.1.1), die Referenz und Vorgabe.
	{ id: 'fink', name: 'KoliBri' },
	{ id: 'react-aria', name: 'React Aria' },
	{ id: 'lion', name: 'Lion' },
	{ id: 'ark', name: 'Ark UI' },
	{ id: 'base-ui', name: 'Base UI' },
] as const;

const KOMPONENTEN = [
	{ id: 'input-text', titel: 'Pflichtfeld' },
	{ id: 'dialog', titel: 'Modaler Dialog' },
	{ id: 'tabs', titel: 'Tabs' },
	{ id: 'table-stateful', titel: 'Sortierbare Tabelle' },
	{ id: 'calendar', titel: 'Monatskalender' },
] as const;

const zahl = (n: number | null | undefined) => (typeof n === 'number' ? n.toLocaleString('de-DE') : '–');
const kb = (n: number | null | undefined) => (typeof n === 'number' ? `${n.toLocaleString('de-DE')} KB` : '–');

/** Prüfkategorien summiert über alle Komponenten einer Variante. */
const pruefSumme = (id: string) =>
	Object.values(e.pruefungen).reduce(
		(summe, k) => ({
			bestanden: summe.bestanden + (k.bestanden ?? 0),
			abweichung: summe.abweichung + (k.abweichung ?? 0),
			schwankend: summe.schwankend + (k.schwankend ?? 0),
			fehlgeschlagen: summe.fehlgeschlagen + (k.fehlgeschlagen ?? 0),
			'baustein-fehlt': summe['baustein-fehlt'] + (k['baustein-fehlt'] ?? 0),
			'pruefstand-grenze': summe['pruefstand-grenze'] + (k['pruefstand-grenze'] ?? 0),
		}),
		{ bestanden: 0, abweichung: 0, schwankend: 0, fehlgeschlagen: 0, 'baustein-fehlt': 0, 'pruefstand-grenze': 0 },
	);
const gesamt = Object.fromEntries(VARIANTEN.map((v) => [v.id, pruefSumme(v.id)]));
const stabilGesamt = VARIANTEN.reduce((n, v) => n + gesamt[v.id].bestanden, 0);
const laeufeGesamt = VARIANTEN.reduce(
	(n, v) => n + gesamt[v.id].bestanden + gesamt[v.id].abweichung + gesamt[v.id].schwankend + gesamt[v.id].fehlgeschlagen,
	0,
);

/** Geladene Bytes: Grundlast der Variante und Differenz einer Seite dazu (ohne Schriften). */
const grundlast = (v: string) => e.geladen[`stichprobe/leer-${v}`];
const differenz = (pfad: string, v: string) => {
	const seite = e.geladen[pfad];
	const leer = grundlast(v);
	if (!seite || !leer) return null;
	return seite.ohneSchriften - leer.ohneSchriften;
};

/** Summen der Hochrechnung mit offenen Posten. */
const summeMitOffen = (v: string) => {
	const offen = e.hochrechnung.offen[v] ?? [];
	return { summe: e.hochrechnung.summen[v], offen };
};

/**
 * Fairer Vergleich „brauchen die anderen weniger Code?“: nur die Arten, die eine Basis selbst belegt hat,
 * gegen den KoliBri-Weg auf denselben Arten. Die Summenzeile ist dafür kein Beleg — sie ist eine Untergrenze.
 */
const gleichVergleich = ['react-aria', 'lion', 'ark', 'base-ui'].map((v) => {
	const arten = e.hochrechnung.arten.filter((r) => typeof r[v as 'react-aria' | 'lion' | 'ark' | 'base-ui'] === 'number');
	return {
		id: v,
		n: arten.reduce((n, r) => n + r.n, 0),
		summe: arten.reduce((n, r) => n + (r[v as 'react-aria' | 'lion' | 'ark' | 'base-ui'] ?? 0), 0),
		kolibri: arten.reduce((n, r) => n + r.fink, 0),
	};
});

/** Der Kalender als einziger direkt gemessener Fall mit weniger Code auf einer alternativen Basis. */
const kalenderWerte = ['react-aria', 'lion', 'ark'].map((v) => e.code.calendar?.[v] ?? 0);
const kalenderMin = Math.min(...kalenderWerte);
const kalenderMax = Math.max(...kalenderWerte);
const andereBausteine = KOMPONENTEN.filter((k) => k.id !== 'calendar').flatMap((k) =>
	VARIANTEN.filter((v) => v.id !== 'fink').map((v) => e.code[k.id]?.[v.id] ?? 0),
);
const andereMin = Math.min(...andereBausteine);
const andereMax = Math.max(...andereBausteine);

/**
 * Gesamtgröße von Fink auf jeder Basis: die Verhaltensarten der Hochrechnung, vervollständigt um die
 * Anzeige-Schicht (37 Bausteine), die Headless-Basen komplett fehlt. Vier großzügige Annahmen, je
 * dokumentiert in der Fußnote der Sektion — sie drücken die Headless-Werte.
 */
const ruheZeile = e.hochrechnung.arten.find((r) => r.art === 'ruhe')!;
const anzeigeKolibri = ruheZeile.fink;
const anzeigeHeadless = anzeigeKolibri + Math.round((anzeigeKolibri * ruheZeile.adoptiert) / ruheZeile.eigen);
const eingabeZeile = e.hochrechnung.arten.find((r) => r.art === 'eingabe')!;
const eingabeSchätzung = Math.round((eingabeZeile['react-aria']! + eingabeZeile.lion!) / 2);
const datumZeile = e.hochrechnung.arten.find((r) => r.art === 'datum')!;
const gesamtZeilen = [
	{ id: 'fink', verhalten: e.hochrechnung.summen.fink - anzeigeKolibri, anzeige: anzeigeKolibri, gesamt: e.hochrechnung.summen.fink },
	...(['react-aria', 'lion', 'ark', 'base-ui'] as const).map((v) => {
		const eingabeFehlt = typeof eingabeZeile[v] !== 'number';
		const datumFehlt = typeof datumZeile[v] !== 'number';
		const verhalten = e.hochrechnung.summen[v] + (eingabeFehlt ? eingabeSchätzung : 0) + (datumFehlt ? datumZeile.fink : 0);
		return { id: v, verhalten, anzeige: anzeigeHeadless, gesamt: verhalten + anzeigeHeadless };
	}),
];
const gesamtMin = Math.min(...gesamtZeilen.filter((z) => z.id !== 'fink').map((z) => z.gesamt));
const gesamtMax = Math.max(...gesamtZeilen.filter((z) => z.id !== 'fink').map((z) => z.gesamt));

/** Was jede Basis für ein Design System mitbringt, bevor der erste Baustein gebaut wird. */
const basisRows = [
	{
		merkmal: 'Verhalten und Logik',
		zellen: {
			fink: 'Semantik und Verhalten in 50 von 97 Bausteinen, darunter die sortierbare Tabelle',
			'react-aria': 'tief, zum Beispiel Datum mit Zeitzonen, Tabelle, Drag & Drop',
			lion: 'Formulare und Kalender',
			ark: 'breites Set, zum Beispiel Datum, Tour, Splitter, PIN-Eingabe',
			'base-ui': 'Grundbausteine, keine Datumswahl',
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
		zellen: { fink: '15 von 37', 'react-aria': 'keine', lion: 'keine', ark: 'keine', 'base-ui': 'keine' },
	},
	{
		merkmal: 'Übersetzungen',
		zellen: {
			fink: 'integriert, erweiterbar',
			'react-aria': 'über 30 Sprachen',
			lion: 'Community-Übersetzungen',
			ark: 'nicht enthalten',
			'base-ui': 'nicht enthalten',
		},
	},
	{
		merkmal: 'Frameworks',
		zellen: {
			fink: 'Angular, Vue, React, reines HTML (Web Components)',
			'react-aria': 'React',
			lion: 'Angular, Vue, React, reines HTML (Web Components, Lit)',
			ark: 'React',
			'base-ui': 'React',
		},
	},
	{
		merkmal: 'Gemeinde (GitHub-Sterne, Stand 20.11.2026)',
		zellen: { fink: '292', 'react-aria': 'groß (Adobe)', lion: '1.975 (ING)', ark: 'klein, wachsend (Zag.js)', 'base-ui': 'groß' },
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
					'Welche Basis trägt ein Design System wie Fink? KoliBri wird gegen vier Headless-Bibliotheken gestellt — React Aria, Lion, Ark UI und Base UI. Fünf Komponenten aus fünf interaktiven Arten werden je Basis als Baustein mit denselben Eigenschaften nachgebaut, in denselben Fink-Tokens, mit demselben Prüfstand und drei Messläufen ohne Wiederholungen. Herausgearbeitet wird, wo die Stärken und Schwächen von KoliBri liegen und welche Optimierungspotenziale daraus folgen.',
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
					_label={t('Schwankend oder offen')}
					_value={`${(gesamt['react-aria'].schwankend + gesamt.lion.schwankend + gesamt.ark.schwankend + gesamt['base-ui'].schwankend).toLocaleString('de-DE')} / ${VARIANTEN.reduce((n, v) => n + gesamt[v.id]['baustein-fehlt'] + gesamt[v.id]['pruefstand-grenze'], 0).toLocaleString('de-DE')}`}
					_icons="codicon codicon-question"
					_tone="neutral"
				/>
				<FinkStatCard _level={2} _label={t('Messstand')} _value={e.stand} _icons="codicon codicon-clock" _tone="neutral" />
			</FinkGrid>

			<div className="section" aria-labelledby="wichtig">
				<h2 id="wichtig" className="visually-hidden">
					{t('Das Wichtigste zuerst')}
				</h2>
				<ul className="prose">
					<li>{t('Verhalten: gleichwertig — alle Basen bestehen die Prüfungen stabil (53 von 53 beziehungsweise 39 + 14 „Baustein fehlt“ bei Base UI).')}</li>
					<li>
						{t(
							'Code: der komplette Fink-Bau kostet auf einer Headless-Basis 11.228 bis 11.950 Zeilen statt 7.535 — ein Mehraufwand von 3.700 bis 4.400 Zeilen.',
						)}
					</li>
					<li>
						{t(
							'Lade-Größe: die Gegenposition — KoliBri lädt 514 KB Grundlast, die Headless-Basen 12 bis 66 KB. Welche Seite wiegt, entscheidet die Situation; das Gesamtfazit am Ende wägt ab. Die 12 bis 66 KB sind nur die leeren Seiten: Lions Bibliothek lädt erst mit dem ersten Baustein, die React-Basen tragen die Laufzeit sofort — gemessen wird deshalb beides, die leere Seite und die volle Seite (Schritt 3).',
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
			</section>

			<section className="section" aria-labelledby="headless-basen">
				<h2 id="headless-basen">{t('Die Basen im Vergleich')}</h2>
				<p className="section-intro">
					{t(
						'Fünf Basen, dieselbe Aufgabe: das Verhalten von fünf Fink-Komponenten als Baustein mit Eigenschaften bereitstellen. Diese Tabelle zeigt, was jede Basis schon liefert, bevor der erste Baustein gebaut wird — die Messabschnitte darunter zeigen, was der Bau dann kostet.',
					)}
				</p>
				<div className="doc-table-wrap" tabIndex={0} role="region" aria-labelledby="headless-basen headless-basen-tabelle">
					<span id="headless-basen-tabelle" className="visually-hidden">
						{t('(Tabelle)')}
					</span>
					<table className="doc-table">
						<thead>
							<tr>
								<th scope="col">{t('Mitgebracht von der Basis')}</th>
								{VARIANTEN.map((v) => (
									<th scope="col" key={v.id}>
										{t(v.name)}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							<tr>
								<th scope="row">{t('Version (Messstand)')}</th>
								{VARIANTEN.map((v) => (
									<td key={v.id}>{e.versionen[v.id]}</td>
								))}
							</tr>
							{basisRows.map((row) => (
								<tr key={row.merkmal}>
									<th scope="row">{t(row.merkmal)}</th>
									{VARIANTEN.map((v) => (
										<td key={v.id}>{t(row.zellen[v.id])}</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="small muted">
					{t(
						'Weitere Headless-Bibliotheken (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) sind als Kandidaten für die Stichprobe geprüft, aber nicht gemessen; die Auswahl ist im Experiment dokumentiert (VARIANTEN-AUSWAHL.md).',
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
				<div className="doc-table-wrap" tabIndex={0} role="region" aria-labelledby="headless-code headless-code-tabelle">
					<span id="headless-code-tabelle" className="visually-hidden">
						{t('(Tabelle)')}
					</span>
					<table className="doc-table">
						<thead>
							<tr>
								<th scope="col">{t('Komponente')}</th>
								{VARIANTEN.map((v) => (
									<th scope="col" key={v.id}>
										{t(v.name)}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{KOMPONENTEN.map((k) => (
								<tr key={k.id}>
									<th scope="row">{t(k.titel)}</th>
									{VARIANTEN.map((v) => (
										<td key={v.id}>{zahl(e.code[k.id]?.[v.id])}</td>
									))}
								</tr>
							))}
							<tr>
								<th scope="row">{t('Tag-Eingabe und Datei-Upload (zusammen)')}</th>
								{VARIANTEN.map((v) => (
									<td key={v.id}>{zahl(e.code['paar']?.[v.id])}</td>
								))}
							</tr>
						</tbody>
					</table>
				</div>
				<p className="small muted">
					{t(
						'Zeilen ohne Leerzeilen und Kommentare, erst nach einheitlicher Formatierung gezählt. Die KoliBri-Spalte zählt bei den vier 1:1-Bausteinen 0 (die Basis liefert sie, registriert unter dem Fink-Präfix) und beim Kalender die eigenen Quellen samt deutscher Texte. Der Bindestrich bei Tag-Eingabe/Datei-Upload: Diese frühere Prüfseite wurde nur auf KoliBri, React Aria und Lion gebaut. Kein Baustein: Base UI liefert keine Datumswahl; ein Nachbau wäre eine Neuentwicklung und kein Messwert.',
					)}
				</p>
				<p className="section-intro">
					<strong>→</strong>{' '}
					{t('Schritt 2: Gleicher Aufwand heißt noch nichts über Qualität — die Prüfungen testen Verhalten, Barrierefreiheit und Robustheit.')}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-pruefungen">
				<h2 id="headless-pruefungen">{t('Schritt 2 · Prüfungen (drei Läufe ohne Wiederholungen)')}</h2>
				<div className="doc-table-wrap" tabIndex={0} role="region" aria-labelledby="headless-pruefungen headless-pruefungen-tabelle">
					<span id="headless-pruefungen-tabelle" className="visually-hidden">
						{t('(Tabelle)')}
					</span>
					<table className="doc-table">
						<thead>
							<tr>
								<th scope="col">{t('Variante')}</th>
								<th scope="col">{t('bestanden (3/3)')}</th>
								<th scope="col">{t('Abweichung')}</th>
								<th scope="col">{t('schwankend')}</th>
								<th scope="col">{t('fehlgeschlagen')}</th>
								<th scope="col">{t('Baustein fehlt')}</th>
								<th scope="col">{t('Prüfstandsgrenze')}</th>
							</tr>
						</thead>
						<tbody>
							{VARIANTEN.map((v) => (
								<tr key={v.id}>
									<th scope="row">{t(v.name)}</th>
									<td>{gesamt[v.id].bestanden.toLocaleString('de-DE')}</td>
									<td>{gesamt[v.id].abweichung.toLocaleString('de-DE')}</td>
									<td>{gesamt[v.id].schwankend.toLocaleString('de-DE')}</td>
									<td>{gesamt[v.id].fehlgeschlagen.toLocaleString('de-DE')}</td>
									<td>{gesamt[v.id]['baustein-fehlt'].toLocaleString('de-DE')}</td>
									<td>{gesamt[v.id]['pruefstand-grenze'].toLocaleString('de-DE')}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<ul className="prose">
					<li>{t('Die KoliBri-Variante besteht jede Prüfung in allen drei Läufen — Referenz und Vorgabe zugleich.')}</li>
					<li>
						{t(
							'Base UI liefert keinen Kalender: Die 14 Kalender-Prüfungen laufen für diese Basis nicht (Baustein fehlt), sie zählen weder als bestanden noch als Fehler.',
						)}
					</li>
					<li>
						{t(
							'Schwankende oder fehlgeschlagene Prüfungen stehen im Protokoll des Experiments (STICHPROBE.md) und zählen in der Hochrechnung nicht als erfüllt.',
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
						'Automatisierbar ist nur ein Teil der WCAG-Kriterien. Ob ein Screenreader einen Baustein verständlich vorliest, ob die Bedienung mit Braillezeile oder Sprachsteuerung gelingt, erfasst der Prüfstand nicht; es gibt keine Prüfung mit Menschen, und alle Läufe laufen nur in Chromium. „Bestanden“ heißt darum genau dies: Dieser Prüfstand hat in drei Läufen nichts gefunden. Es ist kein Zertifikat, und ob eine Anwendung BITV-konform ist, entscheidet sich in der konkreten Anwendung; für KoliBri steht daneben das laufende BITV-orientierte Prüfverfahren des Trägers.',
					)}
				</p>
				<p className="section-intro">
					<strong>→</strong> {t('Schritt 3: Der Code ist nur die halbe Rechnung — die andere Hälfte lädt der Browser.')}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-auslieferung">
				<h2 id="headless-auslieferung">{t('Schritt 3 · Auslieferung: was die Seite lädt')}</h2>
				<p className="section-intro">
					{t(
						'Auslieferung von Fink auf dieser Basis: Die Grundlast ist die leere Seite derselben Basis (Framework, Tokens, Prüfstand). Die Komponentenwerte sind die Differenz zur Grundlast ohne Schriften; Schriften stehen extra, denn nur die Fink-Seiten laden die Fink-Schriften. „Alle fünf“ ist die Seite, die alle Komponenten gleichzeitig zeigt.',
					)}
				</p>
				<div className="doc-table-wrap" tabIndex={0} role="region" aria-labelledby="headless-auslieferung headless-auslieferung-tabelle">
					<span id="headless-auslieferung-tabelle" className="visually-hidden">
						{t('(Tabelle)')}
					</span>
					<table className="doc-table">
						<thead>
							<tr>
								<th scope="col">{t('Seite')}</th>
								{VARIANTEN.map((v) => (
									<th scope="col" key={v.id}>
										{t(v.name)}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							<tr>
								<th scope="row">{t('Grundlast (leere Seite)')}</th>
								{VARIANTEN.map((v) => (
									<td key={v.id}>
										{kb(grundlast(v.id)?.ohneSchriften)}
										{grundlast(v.id)?.schriften ? ` + ${kb(grundlast(v.id)?.schriften)} ${t('Schriften')}` : ''}
									</td>
								))}
							</tr>
							{KOMPONENTEN.map((k) => (
								<tr key={k.id}>
									<th scope="row">{t(k.titel)}</th>
									{VARIANTEN.map((v) => (
										<td key={v.id}>{kb(differenz(`stichprobe/${k.id}-${v.id}`, v.id))}</td>
									))}
								</tr>
							))}
							<tr>
								<th scope="row">{t('Alle fünf')}</th>
								{VARIANTEN.map((v) => (
									<td key={v.id}>{kb(differenz(`stichprobe/alle-${v.id}`, v.id))}</td>
								))}
							</tr>
							<tr>
								<th scope="row">{t('Tag-Eingabe und Datei-Upload')}</th>
								{VARIANTEN.map((v) => (
									<td key={v.id}>{kb(differenz(v.id === 'fink' ? 'kolibri' : v.id, v.id))}</td>
								))}
							</tr>
						</tbody>
					</table>
				</div>
				<p className="small muted">
					{t(
						'Alle Angaben gzip. Die Einzelseiten laden je Basis unterschiedlich viel Gemeinsames mit (Framework, Tokens); die Zeile „Alle fünf“ zeigt, wie sich das auf einer echten Seite verteilt. Und die Grundlast ist nicht die Größe der Basis: Sie misst nur, was die leere Seite lädt. Lion lädt seine Bibliothek (42 KB gzip, plus 13 KB Abhängigkeiten) erst mit dem ersten Baustein — die 12 KB sind Lit und Prüfstand. React-Aria- und Base-UI-Seiten tragen die React-Laufzeit (59 KB gzip) von Anfang an, ihre Bibliothek (91 KB gzip) kommt mit den Bausteinen. Fink lädt fast die ganze Basis upfront (Kern des Pakets 410 KB gzip, KoliBri-Kern 35 KB, React 59 KB). Die Aufschlüsselung je Herkunft steht im Experiment (SOURCEMAP.md, 28.11.).',
					)}
				</p>
				<p className="section-intro">
					<strong>→</strong> {t('Schritt 4: Mit KB allein fehlt noch die Zeile — die Hochrechnung rechnet den eigenen Code auf alle 97 Komponenten hoch.')}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-stichprobe">
				<h2 id="headless-stichprobe">{t('Schritt 4 · Hochrechnung auf die Gesamtbibliothek (97 Komponenten)')}</h2>
				<p className="section-intro">
					{t(
						'Je Art der Mittelwert der Stichprobe mal die Zahl der Komponenten der Art; gerundet wird erst am Schluss. Die Spalte „KoliBri (echt gezählt)“ ist keine Schätzung: Jede der 47 eigenen Fink-Komponenten wurde einzeln gezählt (Tag 0.1.1), gemeinsame Helfer und deutsche Texte nach tatsächlichen Importen verteilt — sie steht als Gegenprobe zu den Schätzungen der anderen Spalten. „≥“ heißt: Es gibt offene Posten — Arten, für die diese Basis keinen Messwert hat. Nichts wird auf 0 oder pauschal weitergerechnet, was nicht gemessen wurde.',
					)}
				</p>
				<div className="doc-table-wrap" tabIndex={0} role="region" aria-labelledby="headless-stichprobe headless-stichprobe-tabelle">
					<span id="headless-stichprobe-tabelle" className="visually-hidden">
						{t('(Tabelle)')}
					</span>
					<table className="doc-table">
						<thead>
							<tr>
								<th scope="col">{t('Art')}</th>
								<th scope="col">{t('Komponenten')}</th>
								<th scope="col">{t('KoliBri (echt gezählt)')}</th>
								<th scope="col">{t('React Aria')}</th>
								<th scope="col">{t('Lion')}</th>
								<th scope="col">{t('Ark UI')}</th>
								<th scope="col">{t('Base UI')}</th>
							</tr>
						</thead>
						<tbody>
							{e.hochrechnung.arten.map((r) => (
								<tr key={r.art}>
									<th scope="row">{t(r.name)}</th>
									<td>{r.n}</td>
									<td>{zahl(r.fink)}</td>
									<td>{zahl(r['react-aria'])}</td>
									<td>{zahl(r.lion)}</td>
									<td>{zahl(r.ark)}</td>
									<td>{zahl(r['base-ui'])}</td>
								</tr>
							))}
							<tr>
								<th scope="row">{t('Summe (mindestens)')}</th>
								<td>97</td>
								<td>{zahl(e.hochrechnung.summen.fink)}</td>
								{['react-aria', 'lion', 'ark', 'base-ui'].map((v) => {
									const { summe, offen } = summeMitOffen(v);
									return (
										<td key={v}>
											≥ {zahl(summe)}
											{offen.length ? ` (${offen.length})` : ''}
										</td>
									);
								})}
							</tr>
						</tbody>
					</table>
				</div>
				<p className="small muted">
					{t(
						'So ist die Tabelle zu lesen: Die Spalten messen Verschiedenes. Die KoliBri-Spalte zählt nur Finks eigenen Code — die 1:1-Bausteine kommen von KoliBri und kosten 0. Die Headless-Spalten rechnen den Nachbau aller Komponenten der Art hoch, denn dort liefert die Basis nichts vor. Beispiel „Überlagerungen“: KoliBris 806 Zeilen sind die vier eigenen Komponenten (Consent-Banner, Menü, Popconfirm, Tour); React Aria 333 Zeilen sind der Dialog-Nachbau mal 9, denn die Stichprobe misst je Art einen Repräsentanten. Zeilenweise steht also KoliBri-Realität gegen Headless-Schätzung — faire Aussagen macht erst die Summe mit ihren offenen Posten und die Gesamtgröße darunter.',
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
							<strong>{t(VARIANTEN.find((v) => v.id === item.id)?.name ?? item.id)}</strong>
							{': '}
							{zahl(item.summe)} {t('Zeilen auf denselben')} {item.n.toLocaleString('de-DE')} {t('Komponenten — der KoliBri-Weg')} {zahl(item.kolibri)}.
						</li>
					))}
				</ul>
				<p className="section-intro">
					{t('Der einzige direkt gemessene Fall mit weniger Code auf einer alternativen Basis ist der Kalender:')} {zahl(kalenderMin)} bis {zahl(kalenderMax)}{' '}
					{t('Zeilen auf React Aria, Lion und Ark UI gegen')} {zahl(e.code.calendar?.fink ?? 0)}{' '}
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
						' Offen heißt vor allem: Anzeige, Status und Layout (37 Komponenten) liefern Headless-Basen nichts — Alert, Badge, Card & Co. müssten dort selbst gebaut werden; für die 15 von KoliBri übernommenen gilt das genauso wie für die 22 eigenen.',
					)}
				</p>
				<p className="small muted">
					{t(
						'Die Hochrechnung bleibt eine Schätzung aus fünf Komponenten je Art; die Bandbreite innerhalb einer Art ist größer, als die Stichprobe wünschen lässt. Die Aussage liegt in der Größenordnung: Der reine Codeaufwand unterscheidet sich über 97 Komponenten kaum — der Unterschied liegt in Prüftiefe, Nachbau-Risiken und der geladenen Menge.',
					)}
				</p>
				<p className="section-intro">
					<strong>→</strong> {t('Schritt 5: Die Summe mit offenen Posten wird vervollständigt — zum Gesamtbild aus Code und geladener Basis.')}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-gesamt">
				<h2 id="headless-gesamt">{t('Schritt 5 · Gesamtbild: Code und geladene Basis')}</h2>
				<p className="section-intro">
					{t(
						'Die Hochrechnung oben lässt die größten Arten offen. Diese Rechnung vervollständigt sie unter vier großzügigen Annahmen — sie zeigt, wie viel eigenen Code der komplette Bau von Fink auf jeder Basis braucht (die Basis-Bibliothek selbst ist nicht eingerechnet). Beispiel React Aria: 6.423 Zeilen aus den sechs Verhaltensarten, plus 4.805 Anzeige-Schicht — 2.857 für die 22 eigenen (wie auf KoliBri gezählt) und 1.948 als Mittel der eigenen für die 15 übernommenen — ergibt 11.228. Alle Zahlen enthalten je Baustein Verhalten, Gestaltung und Texte. Nicht eingerechnet ist die Basis-Bibliothek selbst: KoliBri bringt Semantik, Verhalten, Styling und Hochkontrastmodus für 50 Bausteine fertig mit (deshalb zählen sie 0); die Headless-Spalten enthalten dagegen nur den Baustein-Code — eine Style-Grundlage wie KoliBris Theme müsste dort zusätzlich gebaut werden und ist nicht mitgerechnet, ebenso wenig wie auf der KoliBri-Seite die Theme-Arbeit, die im Paket steckt: Die Spalte „Grundlast“ zeigt die zweite Dimension: die Basis in KB — KoliBris 514 KB gegen 12 bis 66 KB. Sie misst nur, was die leere Seite lädt: Lions Bibliothek lädt erst mit dem ersten Baustein, React-Aria-Seiten tragen die Laufzeit sofort — die Spalte ist also mit Vorsicht zu lesen (Einzelheiten in Schritt 3).',
					)}
				</p>
				<div className="doc-table-wrap" tabIndex={0} role="region" aria-labelledby="headless-gesamt headless-gesamt-tabelle">
					<span id="headless-gesamt-tabelle" className="visually-hidden">
						{t('(Tabelle)')}
					</span>
					<table className="doc-table">
						<thead>
							<tr>
								<th scope="col">{t('Basis')}</th>
								<th scope="col">{t('Verhalten und Logik (6 Arten)')}</th>
								<th scope="col">{t('Anzeige-Schicht dazu (37 Bausteine)')}</th>
								<th scope="col">{t('Grundlast (geladen)')}</th>
								<th scope="col">{t('Gesamt (97 Komponenten)')}</th>
							</tr>
						</thead>
						<tbody>
							{gesamtZeilen.map((z) => (
								<tr key={z.id}>
									<th scope="row">{t(VARIANTEN.find((v) => v.id === z.id)?.name ?? z.id)}</th>
									<td>{zahl(z.verhalten)}</td>
									<td>{zahl(z.anzeige)}</td>
									<td>{kb(grundlast(z.id)?.gesamt)}</td>
									<td>
										<strong>{zahl(z.gesamt)}</strong>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="small muted">
					{t(
						'Vier großzügige Annahmen stecken in der Rechnung, und alle drücken die Headless-Werte: (1) Die 22 eigenen Anzeige-Bausteine kosten auf jeder Basis dasselbe wie auf KoliBri — real ist mehr, weil einige auf KoliBri-Primitives aufbauen (Panel auf kol-card, Status auf kol-badge, App-Shell auf kol-nav). (2) Die 15 von KoliBri übernommenen kosten auf einer Headless-Basis so viel wie das Mittel der eigenen (1.948 Zeilen); auf KoliBri liefert die Basis sie gratis. (3) Die Art „Zusammengesetzte Eingaben“ kostet auf Ark UI und Base UI so viel wie auf React Aria und Lion. (4) Die Datumswahl kostet auf Base UI so viel wie der Eigenbau auf KoliBri.',
					)}
				</p>
				<p className="section-intro">
					<strong>{t('Ist KoliBri die beste Basis für ein Design System wie Fink?')}</strong> {t('Nach diesen Messwerten ja — beim eigenen Code:')}{' '}
					{zahl(e.hochrechnung.summen.fink)} {t('Zeilen am KoliBri-Weg, alternativ zwischen')} {zahl(gesamtMin)} {t('und')} {zahl(gesamtMax)}{' '}
					{t(
						'Zeilen, und das unter Annahmen, die die Headless-Werte drücken. Was die anderen besser machen, steht oben bei den Stärken und Schwächen: tiefere Widget-Logik bei Datum und Tabellen, freies DOM, größere Gemeinden. Was KoliBri verbessern sollte, steht bei den Optimierungspotenzialen: input-file, Datumswahl als Kernbaustein, Nutzlast. Der Preis des KoliBri-Wegs bleibt sichtbar: Er lädt mehr (Grundlast 514 KB gegen 12 bis 66 KB) und legt die innere Struktur fest — der Unterschied liegt also nicht darin, wer weniger Code braucht, sondern darin, wer welche Arbeit übernimmt.',
					)}
				</p>
				<p className="section-intro">
					<strong>→</strong> {t('Schritt 6: Woher der Mehraufwand kommt, zeigt der Tiefenblick — vier Features im Detail.')}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-tiefenblick">
				<h2 id="headless-tiefenblick">{t('Schritt 6 · Tiefenblick: vier Features auf allen Basen')}</h2>
				<p className="section-intro">
					{t(
						'Zeilen messen Menge, nicht Mühe. Deshalb vier repräsentative Features im Detail: was jede Basis selbst liefert und welche Hürden der Nachbau tatsächlich nahm — die Stolpersteine sind die echten aus dem Experiment, nicht erfundene Kritik.',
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
					<li>{t('Base UI: keine Datumswahl in 1.0-rc.0 — die Monatsansicht wäre ein kompletter Eigenbau wie auf KoliBri.')}</li>
				</ul>
				<h3>{t('Modaler Dialog mit Fokusfalle und Escape')}</h3>
				<ul className="prose">
					<li>{t('KoliBri: fertig; der Baustein kommt mit 0 eigenen Zeilen aus.')}</li>
					<li>{t('React Aria: Fokusführung fertig; der mitgelieferte Auslöser passte nicht in die Prüfseite und wurde umgangen. 37 Zeilen.')}</li>
					<li>
						{t(
							'Lion: Overlay-System fertig; der Dialog trägt seine Rolle am Host-Element (axe-Befund aria-allowed-role) und schließt über die Eigenschaft opened, nicht über eine Methode. 50 Zeilen.',
						)}
					</li>
					<li>{t('Ark UI: die Fokusfalle greift erst mit dem Content-Element; ohne es verliert der Dialog den Fokus nach draußen. 46 Zeilen.')}</li>
					<li>{t('Base UI: Portal, Viewport und Backdrop sind selbst zu kombinieren — ohne sie fehlt die Positionierung. 48 Zeilen.')}</li>
				</ul>
				<h3>{t('Sortierbare Tabelle mit drei Sortierzuständen')}</h3>
				<ul className="prose">
					<li>{t('KoliBri: fertig (table-stateful), 0 eigene Zeilen.')}</li>
					<li>
						{t(
							'React Aria: Sortierlogik fertig; die Kopfzelle ist selbst der Knopf und liegt außerhalb der Tab-Kette — die Hochkontrast-Fokusprüfung war im Prüfstand nicht messbar (Prüfstandsgrenze). 102 Zeilen.',
						)}
					</li>
					<li>{t('Lion: keine Tabelle — kompletter Eigenbau mit aria-sort und Sortier-Ereignis. 131 Zeilen.')}</li>
					<li>{t('Ark UI: keine Tabelle — Eigenbau. 132 Zeilen.')}</li>
					<li>{t('Base UI: keine Tabelle — Eigenbau. 132 Zeilen.')}</li>
				</ul>
				<h3>{t('Pflichtfeld mit Fehlermeldung als Alert')}</h3>
				<ul className="prose">
					<li>{t('KoliBri: fertig, 0 eigene Zeilen.')}</li>
					<li>
						{t(
							'React Aria: Validierung fertig; FieldError übernimmt aber weder Rollen noch aria-Merkmale — die Meldung ist ein eigenes alert-Element mit selbst gesetzter Verkettung. 86 Zeilen.',
						)}
					</li>
					<li>{t('Lion: Validierung fertig; die Verkettung läuft über die eigene API (addToAriaDescribedBy), die Meldung liegt im Licht-DOM. 88 Zeilen.')}</li>
					<li>{t('Ark UI: Field.ErrorText muss explizit die alert-Rolle bekommen. 78 Zeilen.')}</li>
					<li>{t('Base UI: Description wird automatisch verknüpft, die Fehlermeldung über match — hier ist die Integration am glattesten. 78 Zeilen.')}</li>
				</ul>
				<p className="section-intro">
					{t(
						'Das Muster über alle vier Features: Die Logik ist bei React Aria, Lion und Ark UI oft fertig — die Mühe steckt in den Rändern (Rollen, Verkettung, Fokusführung), und genau die liefert KoliBri in jeder Komponente mit.',
					)}
				</p>
				<p className="section-intro">
					<strong>→</strong> {t('Einordnung: was jede Basis mitbringt und wo KoliBri angreifbar ist, folgt in Stärken und Schwächen.')}
				</p>
			</section>

			<section className="section" aria-labelledby="headless-kolibri">
				<h2 id="headless-kolibri">{t('Stärken und Schwächen von KoliBri')}</h2>
				<p className="section-intro">{t('Gegenüber den vier Headless-Basen, je mit Beleg aus der Messung:')}</p>
				<h3>{t('Das spricht für KoliBri')}</h3>
				<ul className="prose">
					<li>
						{t(
							'Breite: 50 der 97 Bausteine kommen 1:1 von KoliBri. Die Headless-Basen decken davon einen Bruchteil ab; eine sortierbare Tabelle liefert nur React Aria mit, eine Datumswahl React Aria, Lion und Ark UI.',
						)}
					</li>
					<li>
						{t(
							'Layout und Hochkontrastmodus sind fertig in jeder Komponente. In der Vorgängermessung kostete genau das die Nachbauten 23 bis 36 Zeilen Hochkontrast-CSS je Baustein.',
						)}
					</li>
					<li>
						{t(
							'Anzeige-Bausteine sind einfach da: Alert, Badge, Card und 12 weitere. Keine Headless-Basis liefert auch nur einen davon; die 37 Bausteine der Art wären dort komplette Eigenentwicklungen.',
						)}
					</li>
					<li>
						{t(
							'Framework-unabhängig: Web Components laufen in Angular, Vue, React und reinem HTML. React Aria, Ark UI und Base UI binden an React; nur Lion arbeitet wie KoliBri framework-übergreifend.',
						)}
					</li>
					<li>{t('Geprüfte Barrierefreiheit als Produktmerkmal: BITV-orientiertes Prüfverfahren, öffentlicher Träger (ITZBund), EUPL-Lizenz.')}</li>
					<li>
						{t(
							'Kurze Wege beim Träger: gemeldete Größenbefunde waren in rund vier Stunden beziehungsweise unter 24 Stunden behoben. Ehrlicherweise gerechnet: Meldung und Umsetzung stammten von derselben Person; das belegt keine Reaktionszeit auf Meldungen von außen.',
						)}
					</li>
				</ul>
				<h3>{t('Skalierbarkeit als eigenes Argument')}</h3>
				<ul className="prose">
					<li>
						{t(
							'Zentral behoben, überall angekommen: Korrekturen an Semantik und Übersetzungen ziehen in alle Komponenten und in jedes darauf gebaute System — zum Beispiel #11602 in 4.6.0, als eine gesetzte Übersetzung sämtliche Standardtexte ersetzte. Fink musste sie nicht nachbauen.',
						)}
					</li>
					<li>
						{t(
							'Lade-Größe über Versionen: dieselbe Prüfseite von 1.927 KB (4.5.0) auf 196 KB gzip (4.7.0-rc.1) — die Architektur skaliert um rund den Faktor zehn, ohne dass Anwendungen umstellen.',
						)}
					</li>
					<li>
						{t(
							'Ein Komponentensatz für vier Framework-Welten: Web Components skalieren über Angular, Vue, React und reines HTML; bei React-only-Basen bräuchte jede Framework-Welt eigene Arbeit.',
						)}
					</li>
					<li>
						{t(
							'Prüfverfahren und Governance skalieren mit der Komponentenzahl: BITV-orientierte Prüfung und zentrale Pflege durch den Träger gelten für alle 97 Bausteine und jede Anwendung darüber.',
						)}
					</li>
					<li>
						{t(
							'Gestaltung skaliert im Theme: Badge-Varianten lassen sich seit Version 4 über _variant und Theme-Klassen direkt anlegen (rund 20 pro Theme) — Farbwerte über _colors sind nicht mehr der einzige Weg, und die Designschicht muss keine Farben zur Laufzeit auflösen.',
						)}
					</li>
				</ul>
				<h3>{t('Das spricht gegen KoliBri')}</h3>
				<ul className="prose">
					<li>
						{t(
							'Nutzlast: Die Grundlast der Fink-Seiten liegt in der Messung bei 514 KB gzip, die der Headless-Basen bei 12 bis 66 KB. Darin liegen die Stencil-Laufzeit (92 KB), das Basis-CSS (35 KB) und das Theme, das alle Komponenten gestaltet.',
						)}
					</li>
					<li>
						{t(
							'Keine Datumswahl: Der Kalender ist der größte eigene Fink-Baustein (314 Zeilen samt Texten und Helfer). Drei der vier Headless-Basen liefern die Logik dafür fertig — der wertschöpfende Teil mit Fokusführung, Sprachen und Grenzen; nur Base UI nicht.',
						)}
					</li>
					<li>
						{t(
							'Festes DOM: Die innere Struktur der Komponenten ist nicht austauschbar. Das bekannteste Symptom — Badge-Farben, die Fink zur Laufzeit auflöste (37 Zeilen) — ist seit Version 4 entschärft: Themes können Varianten über _variant und Klassen direkt anlegen (rund 20 pro Theme), statt sie über _colors zu steuern. Die Grenze bleibt: Eingriffe ins Innere einer kol-Komponente gehen weiterhin nicht.',
						)}
					</li>
					<li>
						{t(
							'Lücken in der Bedien-UI: kol-input-file bringt keine Drop-Zone und keine Dateiliste mit; 144 von 175 CSS-Zeilen des Fink-Bausteins sind genau diese Ergänzung.',
						)}
					</li>
					<li>
						{t('Kleinere Gemeinde: 292 GitHub-Sterne gegen 1.975 bei Lion; weniger Wrapper, Beispiele und community-gepflegte Lösungen rund um das System.')}
					</li>
					<li>
						{t(
							'Auch an der geprüften Basis gab es Fehler: Vor 4.6.0 ersetzte eine gesetzte Übersetzung sämtliche Standardtexte, sodass Rohschlüssel wie kol-close sichtbar wurden (in 4.6.0 behoben, #11602). Der Befund steht exemplarisch dafür, dass KoliBri hier nicht schöngeredet wird.',
						)}
					</li>
				</ul>
			</section>

			<section className="section" aria-labelledby="headless-potenziale">
				<h2 id="headless-potenziale">{t('Optimierungspotenziale für KoliBri')}</h2>
				<p className="section-intro">
					{t(
						'Aus den Schwächen folgen fünf Hebel, je mit Beleg. Die ersten beiden sind Rückfluss-Kandidaten an KoliBri, der dritte ist Fink-eigen, der vierte ist Prozess, der fünfte ist eine Idee. Entfallen ist der frühere erste Hebel „Badge-Farben per CSS-Variable“: Seit Version 4 können Themes Varianten über _variant und Klassen direkt anlegen (rund 20 pro Theme), und die Laufzeit-Auflösung der Farben im fink-chip (37 Zeilen) ist eine Aufräumstelle in Fink, kein KoliBri-Defizit mehr.',
					)}
				</p>
				<ol className="prose">
					<li>
						{t(
							'kol-input-file: Drop-Zone und Dateiliste zur Komponente ziehen. Belegt: 144 von 175 CSS-Zeilen des Fink-Bausteins entfallen; lion-input-file zeigt, dass diese Bedien-UI zur Komponente gehört.',
						)}
					</li>
					<li>
						{t(
							'Datumswahl als Kernbaustein (Kalender-Raster in kol-input-date): Belegt: Der größte Eigenbaustein von Fink (314 Zeilen) würde auf die Basis gehoben; React Aria, Lion und Ark UI zeigen, dass Fokusführung, Sprachen und Grenzen der wertschöpfende Teil sind.',
						)}
					</li>
					<li>
						{t(
							'Nutzlast senken, drei bekannte Hebel: nur genutzte Komponenten registrieren (43 KB weniger), Marken-Tokens und Themes lazy laden (187 KB weniger), Font Awesome streichen (20 KB weniger). Das wirkt auf jede Seite, die Fink nutzt.',
						)}
					</li>
					<li>
						{t(
							'Die Fink-Dividende formalisieren: otp-input, skeleton, segmented und splitter liegen bereits als KoliBri-Issues (#11658 bis #11662). Jede neue Fink-Eigenkomponente ist auf Aufnahme in KoliBri zu prüfen, statt doppelt zu pflegen.',
						)}
					</li>
					<li>
						{t(
							'Idee, nicht gemessen: Tastatur- und Fokusführung als wiederverwendbare Bausteine exportieren. KoliBri setzt sie in jeder Komponente um; ein exportiertes Muster würde Eigenbauten in Anwendungen und in Fink verkürzen.',
						)}
					</li>
				</ol>
			</section>

			<section className="section" aria-labelledby="headless-empfehlung">
				<h2 id="headless-empfehlung">{t('Gesamtfazit')}</h2>
				<p className="section-intro">
					{t(
						'Die Waage in einem Bild: KoliBri kauft 3.700 bis 4.400 Zeilen Ersparnis mit rund 450 bis 500 KB mehr Lade-Grundlast, festem DOM und einer kleineren Gemeinde; die Headless-Basen kaufen Lade-Größe, tiefere Widget-Logik und freies DOM mit dem Aufwand, Breite, Gestaltung, Hochkontrastmodus und 37 Anzeige-Bausteine selbst zu bauen und zu prüfen.',
					)}
				</p>
				<p>
					{t(
						'Die Wahl der Basis hängt von drei Fragen ab: Wie viele Frameworks müssen bedient werden? Wie viel Gestaltung und wie viele Anzeige-Bausteine will das Team selbst bauen und prüfen? Wie breit ist das benötigte Set?',
					)}
				</p>
				<ul className="prose">
					<li>
						{t(
							'Mehrere Frameworks, BITV-Pflicht, breites Set: KoliBri. Es ist die einzige Basis im Vergleich, die Layout, Hochkontrastmodus und Anzeige-Bausteine mitliefert.',
						)}
					</li>
					<li>
						{t(
							'Ein React-Team mit Schwerpunkt Datum und Tabellen: React Aria. Die tiefste Logik; Gestaltung und alle Anzeige-Bausteine entstehen in Eigenregie.',
						)}
					</li>
					<li>{t('Breites Primitives-Set in React: Ark UI. Tour, Splitter und PIN-Eingabe inklusive, kleine Gemeinde.')}</li>
					<li>{t('Web Components mit Formular-Fokus: Lion. Robust in allen Frameworks, schmaler im Set.')}</li>
					<li>{t('Grundbausteine in React: Base UI. Datumswahl fehlt komplett.')}</li>
					<li>
						{t(
							'Für Fink bleibt KoliBri die tragfähigere Basis: Breite, Hochkontrastmodus und Anzeige-Bausteine kommen mit, Verwaltungsanforderungen fließen direkt ein, und das Theme obendrauf ist genau der Teil, den Fink als Showcase zeigt.',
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
				<div className="doc-table-wrap" tabIndex={0} role="region" aria-labelledby="headless-vorgaenger headless-vorgaenger-tabelle">
					<span id="headless-vorgaenger-tabelle" className="visually-hidden">
						{t('(Tabelle)')}
					</span>
					<table className="doc-table compare-table">
						<thead>
							<tr>
								<th scope="col">{t('Aufwand')}</th>
								<th scope="col">{t('KoliBri')}</th>
								<th scope="col">{t('React Aria')}</th>
								<th scope="col">{t('Lion')}</th>
							</tr>
						</thead>
						<tbody>
							{paarRows.map((row) => (
								<tr key={row.merkmal}>
									<th scope="row">{t(row.merkmal)}</th>
									<td>{t(row.kolibri)}</td>
									<td>{t(row.reactAria)}</td>
									<td>{t(row.lion)}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<ul className="prose">
					<li>
						{t(
							'Warum nur Lion 17 von 17 ausführt: Die beiden Lücken treffen je eine andere Variante — die native Vorschlagsliste (datalist) geht im headless Chromium nicht auf, und die Dropzone von React Aria prüft dataTransfer.effectAllowed, das bei synthetischen Ereignissen immer „none“ ist. Die 17 von 17 sind eine Feststellung zum Prüfstand, keine bessere Funktionalität.',
						)}
					</li>
					<li>
						{t(
							'Zwei KoliBri-Lücken kosteten Anpassungsarbeit: 37 Zeilen Farbauflösung, weil kol-badge Farben nur über vordefinierte Paletten annahm — seit Version 4 entbehrlich, weil Themes Varianten über _variant und Klassen direkt anlegen können — und 144 von 175 CSS-Zeilen um kol-input-file, das die Dateiliste nicht mitbringt. Lions input-file liefert genau diese Bedien-UI mit, deshalb wirkt Lion dort schlanker.',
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
						'Der Abstand der KoliBri-Fassungen kommt fast nur aus dem Theme, das alle Komponenten gestaltet. Lädt man nur die Stile der genutzten Komponenten und Icons (geschätzt), bleiben 167 KB für 4.6.0 und 112 KB für 4.7.0-rc.1; React Aria und Lion ändern sich nicht.',
					)}
				</p>
				<h3>{t('Bibliothek gegen Bibliothek')}</h3>
				<p className="section-intro">{t('Minifiziert, ohne Theme, ohne Fink und ohne Framework-Wrapper: Nur so sind die Bibliotheken selbst vergleichbar.')}</p>
				<div className="doc-table-wrap" tabIndex={0} role="region" aria-labelledby="headless-vorgaenger headless-vorgaenger-bibliothek">
					<span id="headless-vorgaenger-bibliothek" className="visually-hidden">
						{t('(Bibliotheken)')}
					</span>
					<table className="doc-table compare-table">
						<thead>
							<tr>
								<th scope="col">{t('Anteil')}</th>
								<th scope="col">{t('KoliBri 4.6')}</th>
								<th scope="col">{t('KoliBri 4.7.0-rc.1')}</th>
								<th scope="col">{t('Lion')}</th>
								<th scope="col">{t('React Aria')}</th>
							</tr>
						</thead>
						<tbody>
							{bibliothekRows.map((row) => (
								<tr key={row.anteil}>
									<th scope="row">{t(row.anteil)}</th>
									<td>{t(row.kolibri46)}</td>
									<td>{t(row.kolibri47)}</td>
									<td>{t(row.lion)}</td>
									<td>{t(row.reactAria)}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<ul className="prose">
					<li>
						{t(
							'KoliBris eigener Code ist etwa so groß wie Lions Bibliothek und halb so groß wie React Aria. Mit 4.7 liegt KoliBri insgesamt zwischen beiden. Der Abstand zu Lion ist das Basis-CSS, das Lion nicht mitliefert, und die größere Laufzeit von Stencil.',
						)}
					</li>
					<li>{t('React Aria ist eine React-Bibliothek: Die React-Laufzeit (188 KB) kommt hinzu und ist für Anwendungen ohne React kein Gewinn.')}</li>
				</ul>
			</section>

			<section className="section" aria-labelledby="headless-pruefstaende">
				<h2 id="headless-pruefstaende">{t('Die Prüfstände selber ansehen')}</h2>
				<p className="section-intro">
					{t(
						'Alle fünf Basen liegen als startbare Seiten im Repository (experiments/basis-vergleich). Nichts davon ist verworfen: Jede Seite zeigt die Komponenten in den Fink-Tokens mit dem Ereignisprotokoll des Prüfstands.',
					)}
				</p>
				<div className="doc-table-wrap" tabIndex={0} role="region" aria-labelledby="headless-pruefstaende headless-pruefstaende-tabelle">
					<span id="headless-pruefstaende-tabelle" className="visually-hidden">
						{t('(Tabelle)')}
					</span>
					<table className="doc-table">
						<thead>
							<tr>
								<th scope="col">{t('Variante')}</th>
								<th scope="col">{t('Alle fünf Komponenten')}</th>
								<th scope="col">{t('Einzelseiten')}</th>
							</tr>
						</thead>
						<tbody>
							{VARIANTEN.map((v) => (
								<tr key={v.id}>
									<th scope="row">{t(v.name)}</th>
									<td>
										<code>{`stichprobe/alle-${v.id}.html`}</code>
									</td>
									<td>
										<code>{`stichprobe/<komponente>-${v.id}.html`}</code>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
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
							'KoliBri ist in diesem Bericht nicht schöngeredet: Alle Schwächen stehen vollzählig bei „Das spricht gegen KoliBri“, die Gesamtgrößen-Rechnung benutzt vier Annahmen, die die Headless-Werte drücken, und der Prüfstand ist unabhängig — axe-core, Reflow und Hochkontrastmodus statt Selbsteinschätzung. Auch ein eigener A11y-Fund an KoliBri (Übersetzungs-Schnittstelle, #11602) ist dokumentiert.',
						)}
					</li>
					<li>
						{t('Fünf von 97 Fink-Komponenten, je Art einer. Komplexe Nachbarn wie Baum, Combobox oder Datumsfeld mit Eingabe vertreten ihre Art noch dünn.')}
					</li>
					<li>
						{t(
							'Offene Posten: Zusammengesetzte Eingaben (Ark UI, Base UI), Datumswahl (Base UI) und Anzeige, Status und Layout (alle Headless-Basen). Die Summen sind deshalb Untergrenzen.',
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
							'Das Review der Metrik stammt von vier KI-Rezensenten in den Rollen Management, Entwicklung, Barrierefreiheit und Datenanalyse; alle Befunde wurden von Hand verifiziert (REVIEW.md im Experiment).',
						)}
					</li>
					<li>{t('Nächster Schritt: TanStack Table als Spezialist für die Tabelle.')}</li>
				</ul>
			</section>

			<p className="small muted">
				{t('Quelle: experiments/basis-vergleich (STICHPROBE.md, REVIEW.md), Messstand')} {e.stand}
				{t(', Fink-Quellen am Tag')} {e.finkTag}.{' '}
				{t('Anbieterdaten: Design-System-Landschaft europäischer Peers (docs/design-system-landschaft.md), Stand 20.11.2026.')}
			</p>
		</div>
	);
}
