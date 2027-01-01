import { t } from '../i18n';

const DX_REPORT = 'https://github.com/deleonio/component-library/blob/develop/docs/dx-report-frameworks.md';

/** Die Optimierungswellen. Nur Zahlen aus den verlinkten Reports; Werte einer Zeile sind gleich gemessen. */
const wellen = [
	{
		id: 'generation',
		zeit: 'KoliBri 4.5.0 → 5.1.0-rc.2',
		titel: 'Schlanke Generation',
		von: '1.937',
		nach: '120 KB',
		was: 'Kern, Default-Theme und ein Badge, gzip. JS-Speicher bei 450 Elementen: 50,4 → 6,3 MB. Beim Rendern ist 4.5.0 schneller (284 gegen 327 ms); 4.0.3 lag bei 147 KB.',
		beleg: { text: 'Performance-Report', href: '#/reuse/performance' },
	},
	{
		id: 'einmal',
		zeit: '09.–11.12.2026',
		titel: 'KoliBri nur noch einmal',
		von: '488',
		nach: '340 KB',
		was: 'Volle Fink-Seite des Vergleichs, gzip. Fink 0.1.10 lädt KoliBri einmal statt doppelt, KoliBri 5.0.0-beta.7 bringt das leichtere Default-Theme.',
		beleg: { text: 'Headless-Vergleich', href: '#/reuse/headless' },
	},
	{
		id: 'frameworks',
		zeit: '12.–31.12.2026',
		titel: 'React, Vue und Angular',
		von: '10 / 11 / 10',
		nach: '17 / 16 / 15',
		was: 'Developer-Experience-Punkte von 24 (React / Vue / Angular), Fink 0.1.12 bis 0.12.0: Formulare ohne Eigencode, Server-Rendering für React. Angular verlor mit 0.11.0 einen Punkt durch eine strengere Prüfung; 0.12.0 ändert daran nichts.',
		beleg: { text: 'DX-Report', href: DX_REPORT },
	},
	{
		id: 'theme',
		zeit: '13.–15.12.2026',
		titel: 'Theme und adopted-style-sheets',
		von: '44',
		nach: '22 KB',
		was: 'Theme-Chunk in Fink 0.4.0, gzip: Font Awesome nur auf Wunsch, gemeinsame Fragmente. Seit 0.6.0 parsen große Seiten 20 bis 38 % weniger Theme-CSS; die Ladezeit änderte das nicht.',
		beleg: { text: 'DX-Report, Verlauf 0.1 bis 0.6', href: `${DX_REPORT}#12-entwicklung-von-010-bis-061` },
	},
	{
		id: 'verhalten',
		zeit: '28.–30.12.2026',
		titel: 'Verhalten und Barrierefreiheit',
		von: '141',
		nach: '148 / 155',
		was: 'Bestandene Prüfungen mit vollem Funktionsumfang, KoliBri 5.0.0 → 5.1.0-rc.1. Fink auf KoliBri: 165 → 173 von 180. 5.1.0-rc.2 hält den Stand mit 149 von 152 und meldet Ereignisse am Host wie ein natives Element.',
		beleg: { text: 'Alle Findings im Verlauf', href: '#/reuse/headless' },
	},
];

/** Kompakter Rückblick auf der Übersicht: was Welle für Welle besser wurde und was offen ist. */
export function Wellen() {
	return (
		<section className="section" aria-labelledby="wellen">
			<h2 id="wellen">{t('In Wellen besser')}</h2>
			<p className="section-intro">
				{t('adopted-style-sheets, KoliBri und Fink, gemeinsam optimiert: messen, verbessern, neu messen. Jede Zahl steht in einem der Reports.')}
			</p>
			<ol className="wellen">
				{wellen.map((w, i) => (
					<li key={w.id} className="welle">
						<p className="small muted">
							{t('Welle {{nr}}', { nr: i + 1 })} · {t(w.zeit)}
						</p>
						<h3>{t(w.titel)}</h3>
						<p className="welle-zahl">
							<span className="muted">{t(w.von)} → </span>
							<strong>{t(w.nach)}</strong>
						</p>
						<p>{t(w.was)}</p>
						<a href={w.beleg.href}>{t(w.beleg.text)}</a>
					</li>
				))}
			</ol>
			<p className="small">
				<strong>{t('Noch offen:')}</strong>{' '}
				{t(
					'Der Fink-Aufschlag auf der vollen Seite wuchs von 43 auf 52 KB (28. → 31.12.), das Theme lädt vollständig, der Info-Knopf wird Teil des Feldnamens (#12065), ein Tastendruck kommt bei Capture-Listenern als zwei input-Events an, die Tag-Eingabe leert das Feld nach sehr schnellem Enter nicht, und Angular prüft die Typen der KoliBri-Eingaben nicht. Der onBlur-Befund (#12068) ist mit 5.1.0-rc.2 gelöst.',
				)}
			</p>
		</section>
	);
}
