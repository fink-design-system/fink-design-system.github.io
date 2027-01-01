import { FinkPageHeader } from '@fink-ui/react';
import { t } from '../i18n';
import { BarList } from '../site/BarList';
import { DocTable } from '../site/DocTable';

/**
 * Messstand des Basisvergleichs vom 31.12.2026 (experiments/basis-vergleich), von Hand
 * übernommen – bei einem neuen Messstand hier nachziehen.
 */

/** KoliBri-Einbindungsgröße je Version, gzip (results/verlauf.json): Kern, Default-Theme, ein Badge. */
const verlaufRows = [
	{ label: '4.0.3', value: 147, tone: 'neutral' },
	{ label: '4.1.4', value: 977, tone: 'neutral' },
	{ label: '4.2.1', value: 1190, tone: 'neutral' },
	{ label: '4.3.0', value: 1193, tone: 'neutral' },
	{ label: '4.4.0', value: 1826, tone: 'neutral' },
	{ label: '4.5.0', value: 1937, tone: 'warning' },
	{ label: '4.6.0', value: 210, tone: 'success' },
	{ label: '4.7 rc0', value: 157, tone: 'success' },
	{ label: '4.7 rc1', value: 157, tone: 'success' },
	{ label: '4.7 rc2', value: 157, tone: 'success' },
	{ label: '4.7 rc3', value: 157, tone: 'success' },
	{ label: '4.7.0', value: 128, tone: 'success' },
	{ label: '4.8.0', value: 128, tone: 'success' },
	{ label: '5.0 beta2', value: 157, tone: 'success' },
	{ label: '5.0 beta3', value: 157, tone: 'success' },
	{ label: '5.0 beta4', value: 157, tone: 'success' },
	{ label: '5.0 beta5', value: 150, tone: 'success' },
	{ label: '5.0 beta6', value: 150, tone: 'success' },
	{ label: '5.0 beta7', value: 121, tone: 'success' },
	{ label: '5.0 beta8', value: 122, tone: 'success' },
	{ label: '5.0 rc0', value: 124, tone: 'success' },
	{ label: '5.0.0', value: 124, tone: 'success' },
	{ label: '5.1 rc1', value: 119, tone: 'success' },
	{ label: '5.1 rc2', value: 120, tone: 'success' },
] as const;

/** Renderzeit von 450 Elementen ohne Icons, Median aus 7 Läufen (results/perf.json). */
const perfRenderRows = [
	{ label: '4.5.0', value: 271, tone: 'success' },
	{ label: '4.6.0', value: 326, tone: 'neutral' },
	{ label: '4.8.0', value: 303, tone: 'neutral' },
	{ label: '5.0.0', value: 314, tone: 'neutral' },
	{ label: '5.1 rc1', value: 316, tone: 'neutral' },
	{ label: '5.1 rc2', value: 320, tone: 'neutral' },
] as const;

/** JS-Heap nach dem Rendern derselben 450 Elemente (results/perf.json). */
const perfMemoryRows = [
	{ label: '4.5.0', value: 50.4, tone: 'warning' },
	{ label: '4.6.0', value: 8.5, tone: 'success' },
	{ label: '4.8.0', value: 6.3, tone: 'success' },
	{ label: '5.0.0', value: 6.3, tone: 'success' },
	{ label: '5.1 rc1', value: 6.2, tone: 'success' },
	{ label: '5.1 rc2', value: 6.3, tone: 'success' },
] as const;

/** Frühere und aktuelle Messstände; bisherige Zeilen nicht ändern, neue anhängen. Gegenmessung: Mediane beim Rendern. */
const messstaende = [
	{ datum: '30.12.2026', neueste: '5.1.0-rc.1', kb: '119', ohne: '210–235', gemischt: '548–587' },
	{ datum: '31.12.2026', neueste: '5.1.0-rc.2', kb: '120', ohne: '284–341', gemischt: '720–774' },
];

/** Report „Performance“: Einbindungsgröße, Renderzeit und Speicher der KoliBri-Versionen. */
export function ReusePerformance() {
	return (
		<>
			<p className="report-back">
				<a href="#/reuse">{t('← Zurück zur Übersicht')}</a>
			</p>
			<FinkPageHeader
				_heading={t('Performance')}
				_description={t(
					'KoliBri pur, ohne Fink und React, real aufgerufen im Chromium (Basisvergleich vom 31.12.2026, bis 5.1.0-rc.2): Die aktuelle Generation lädt etwa sechzehnmal weniger als der Höchststand 4.5.0 und braucht rund ein Achtel des Speichers, rendert aber langsamer als 4.5.0. Zeitwerte sind Mediane aus 7 Läufen.',
				)}
			/>

			<h2>{t('Einbindungsgröße im Verlauf')}</h2>
			<p className="section-intro">{t('Was eine Seite je KoliBri-Version lädt: Kern, Default-Theme und ein Badge, gzip je Antwort.')}</p>
			<BarList unit="KB" rows={[...verlaufRows]} />

			<h2>{t('Rendern von 450 Elementen')}</h2>
			<p className="section-intro">
				{t(
					'Zeit vom Einfügen bis zum fertigen Zeichnen; mit Icons (900 Elemente) braucht 5.1.0-rc.2 in der Gegenmessung 774 ms, 5.1.0-rc.1 735 ms (+5 %). Absolute Zeiten gelten nur für diese Messmaschine.',
				)}
			</p>
			<BarList unit="ms" rows={[...perfRenderRows]} />

			<h2>{t('JS-Speicher nach dem Rendern')}</h2>
			<p className="section-intro">
				{t('Belegter JavaScript-Heap nach dem Rendern derselben 450 Elemente; 5.1.0-rc.2 braucht rund achtmal weniger als 4.5.0.')}
			</p>
			<BarList unit="MB" rows={[...perfMemoryRows]} />
			<p className="small muted">
				{t(
					'Methode und Streuspannen: PERF.md und VERLAUF.md im Basisvergleich (experiments/basis-vergleich). Zeitwerte sind Mediane aus fester Reihenfolge. Die Gegenmessung mit rotierender Reihenfolge (450 Elemente: 4.5.0 284 ms, neuere Versionen 318 bis 341 ms) bestätigt den Vorsprung von 4.5.0 beim Rendern und den geringeren Speicherbedarf der neuen Versionen.',
				)}
			</p>

			<h2 id="perf-staende">{t('Messstände')}</h2>
			<p className="section-intro">{t('Jeder Lauf misst alle Versionen neu auf derselben Maschine; Zeiten verschiedener Läufe sind nicht vergleichbar.')}</p>
			<DocTable
				label={t('Messstände')}
				columns={[
					{ key: 'datum', label: t('Messlauf') },
					{ key: 'neueste', label: t('Neueste Version') },
					{ key: 'kb', label: t('Einbindung, KB gzip') },
					{ key: 'ohne', label: t('450 Elemente, ms') },
					{ key: 'gemischt', label: t('900 Elemente, ms') },
				]}
				rows={messstaende}
			/>
		</>
	);
}
