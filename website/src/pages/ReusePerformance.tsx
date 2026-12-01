import { FinkPageHeader } from '@fink-ui/react';
import { t } from '../i18n';
import { BarList } from '../site/BarList';

/**
 * Messstand des Basisvergleichs vom 28.11.2026 (experiments/basis-vergleich), von Hand
 * übernommen – bei einem neuen Messstand hier nachziehen.
 */

/** KoliBri-Einbindungsgröße je Version, gzip (results/verlauf.json): Kern, Default-Theme, ein Badge. */
const verlaufRows = [
	{ label: '4.0.3', value: 151, tone: 'neutral' },
	{ label: '4.1.4', value: 979, tone: 'neutral' },
	{ label: '4.2.1', value: 1193, tone: 'neutral' },
	{ label: '4.3.0', value: 1196, tone: 'neutral' },
	{ label: '4.4.0', value: 1830, tone: 'neutral' },
	{ label: '4.5.0', value: 1941, tone: 'warning' },
	{ label: '4.6.0', value: 213, tone: 'success' },
	{ label: '4.7 rc0', value: 160, tone: 'success' },
	{ label: '4.7 rc1', value: 159, tone: 'success' },
	{ label: '4.7 rc2', value: 159, tone: 'success' },
	{ label: '4.7 rc3', value: 159, tone: 'success' },
	{ label: '5.0 beta2', value: 159, tone: 'success' },
	{ label: '5.0 beta3', value: 159, tone: 'success' },
	{ label: '5.0 beta4', value: 160, tone: 'success' },
] as const;

/** Renderzeit von 450 Elementen ohne Icons, Median aus 7 Läufen (results/perf.json). */
const perfRenderRows = [
	{ label: '4.5.0', value: 96, tone: 'neutral' },
	{ label: '4.6.0', value: 94, tone: 'success' },
	{ label: '4.7 rc1', value: 98, tone: 'success' },
	{ label: '4.7 rc3', value: 110, tone: 'success' },
	{ label: '5.0 beta4', value: 111, tone: 'success' },
] as const;

/** JS-Heap nach dem Rendern derselben 450 Elemente (results/perf.json). */
const perfMemoryRows = [
	{ label: '4.5.0', value: 50.3, tone: 'warning' },
	{ label: '4.6.0', value: 8.5, tone: 'success' },
	{ label: '4.7 rc1', value: 7.8, tone: 'success' },
	{ label: '4.7 rc3', value: 7.6, tone: 'success' },
	{ label: '5.0 beta4', value: 7.7, tone: 'success' },
] as const;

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
					'KoliBri pur, ohne Fink und React, real aufgerufen im Chromium (Basisvergleich vom 28.11.2026): Die aktuelle Generation lädt etwa zwölfmal weniger als der Höchststand 4.5.0, braucht einen Bruchteil des Speichers und rendert stabil. Zeitwerte sind Mediane aus 7 Läufen.',
				)}
			/>

			<h2>{t('Einbindungsgröße im Verlauf')}</h2>
			<p className="section-intro">{t('Was eine Seite je KoliBri-Version lädt: Kern, Default-Theme und ein Badge, gzip je Antwort.')}</p>
			<BarList unit="KB" rows={[...verlaufRows]} />

			<h2>{t('Rendern von 450 Elementen')}</h2>
			<p className="section-intro">{t('Zeit vom Einfügen bis zum fertigen Zeichnen; mit Icons (900 Elemente) bleibt es durchgehend bei rund 195 ms.')}</p>
			<BarList unit="ms" rows={[...perfRenderRows]} />

			<h2>{t('JS-Speicher nach dem Rendern')}</h2>
			<p className="section-intro">{t('Belegter JavaScript-Heap nach dem Rendern derselben 450 Elemente; seit 4.6.0 rund sechsmal weniger.')}</p>
			<BarList unit="MB" rows={[...perfMemoryRows]} />
			<p className="small muted">
				{t(
					'Methode und Streuspannen: PERF.md und VERLAUF.md im Basisvergleich (experiments/basis-vergleich). Zeitwerte sind Mediane aus fester Reihenfolge; die Gegenmessung mit rotierender Reihenfolge bestätigt die Tendenz.',
				)}
			</p>
		</>
	);
}
