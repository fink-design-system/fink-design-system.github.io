import { FinkPageHeader } from '@fink-ui/react';
import { t } from '../i18n';
import { BarList } from '../site/BarList';
import { DocTable } from '../site/DocTable';

/**
 * Messstände: Basisvergleich vom 31.12.2026 (Mac, results/verlauf.json + results/perf.json, von
 * Hand übernommen) und die In-Process-Gate-Läufe vom 02.01.2027 auf dem Raspberry Pi 5
 * (results/perf-inprocess-opt-full-refine.json, Kontrolldoppel bestanden). Absolutwerte der
 * beiden Maschinen sind nicht vergleichbar; je Sektion wird nur der selbe-Lauf-Vergleich gewertet.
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

/** Renderzeit von 450 Elementen ohne Icons, Median aus 7 Läufen (Mac, results/perf.json, Stand 31.12.2026). */
const perfRenderRows = [
	{ label: '4.5.0', value: 271, tone: 'success' },
	{ label: '4.6.0', value: 326, tone: 'neutral' },
	{ label: '4.8.0', value: 303, tone: 'neutral' },
	{ label: '5.0.0', value: 314, tone: 'neutral' },
	{ label: '5.1 rc1', value: 316, tone: 'neutral' },
	{ label: '5.1 rc2', value: 320, tone: 'neutral' },
] as const;

/** JS-Heap nach dem Rendern derselben 450 Elemente (Mac, results/perf.json, Stand 31.12.2026). */
const perfMemoryRows = [
	{ label: '4.5.0', value: 50.4, tone: 'warning' },
	{ label: '4.6.0', value: 8.5, tone: 'success' },
	{ label: '4.8.0', value: 6.3, tone: 'success' },
	{ label: '5.0.0', value: 6.3, tone: 'success' },
	{ label: '5.1 rc1', value: 6.2, tone: 'success' },
	{ label: '5.1 rc2', value: 6.3, tone: 'success' },
] as const;

/** Frühere und aktuelle Messstände; bisherige Zeilen nicht ändern, neue anhängen. */
const messstaende = [
	{ datum: '30.12.2026', neueste: '5.1.0-rc.1', kb: '119', ohne: '210–235', gemischt: '548–587' },
	{ datum: '31.12.2026', neueste: '5.1.0-rc.2', kb: '120', ohne: '284–341', gemischt: '720–774' },
	{
		datum: '02.01.2027 (Pi 5, Kontrolldoppel bestanden)',
		neueste: '5.1.0-rc.4',
		kb: '≈120 (rc.3 +0,1)',
		ohne: '592,4',
		gemischt: '1114,4',
	},
];

/** In-Process-Gate-Lauf vom 02.01.2027 (Raspberry Pi 5, 10 gewertete Blöcke nach 3 Warmup): die aktuelle Geschwindigkeits-Basis. */
const gateRows = [
	{ version: 'KoliBri 4.5.0', el450: '544 ms', el900: '1057 ms' },
	{ version: 'KoliBri 5.1.0-rc.2', el450: '591,4 ms', el900: '1167,1 ms' },
	{ version: '5.1.0-rc.4 (nach der Render-Optimierung)', el450: '592,4 ms', el900: '1114,4 ms' },
];

/** Report „Performance“: Ladezeit & Size getrennt von der Geschwindigkeit (Renderzeit). */
export function ReusePerformance() {
	return (
		<>
			<p className="report-back">
				<a href="#/reuse">{t('← Zurück zur Übersicht')}</a>
			</p>
			<FinkPageHeader
				_heading={t('Performance')}
				_description={t(
					'KoliBri pur, ohne Fink und React, real aufgerufen — getrennt berichtet: Ladezeit & Size (was eine Seite lädt und an Speicher belegt) und Geschwindigkeit (wie schnell 450 bzw. 900 Komponenten gerendert sind). Basis: Basisvergleich vom 31.12.2026 (bis 5.1.0-rc.2, Mac) und die In-Process-Gate-Läufe vom 02.01.2027 auf dem Raspberry Pi 5 (bis 5.1.0-rc.4, Kontrolldoppel bestanden). Absolutwerte der beiden Maschinen sind nicht vergleichbar.',
				)}
			/>

			<h2 id="perf-ladezeit">{t('Ladezeit & Size')}</h2>
			<p className="section-intro">
				{t(
					'Was eine Seite je KoliBri-Version lädt: Kern, Default-Theme und ein Badge, gzip je Antwort. Die 5.x-Generation lädt etwa sechzehnmal weniger als der Höchststand 4.5.0; 5.1.0-rc.4 liegt mit rc.2 auf einer Größe (die Render-Optimierung rc.3 hat +0,1 KB gebracht).',
				)}
			</p>
			<BarList unit="KB" rows={[...verlaufRows]} />

			<h3>{t('JS-Speicher nach dem Rendern')}</h3>
			<p className="section-intro">
				{t('Belegter JavaScript-Heap nach dem Rendern derselben 450 Elemente; die 5.x-Generation braucht rund achtmal weniger als 4.5.0.')}
			</p>
			<BarList unit="MB" rows={[...perfMemoryRows]} />

			<h2 id="perf-geschwindigkeit">{t('Geschwindigkeit')}</h2>
			<p className="section-intro">
				{t(
					'Renderzeit: vom Einfügen der Elemente bis zum fertigen Zeichnen. Der aktuelle Maßstab ist der In-Process-Gate-Lauf auf dem Raspberry Pi 5 (rotierende Blöcke, Kontrolldoppel der Basis innerhalb ±5 % bestanden): nach der Render-Optimierung liegt der 900-Elemente-Block 4,5 % unter rc.2 und 5,5 % über 4.5.0; der 450-Elemente-Block ist neutral. Zeiten verschiedener Läufe und Maschinen sind nicht vergleichbar.',
				)}
			</p>
			<DocTable
				label={t('In-Process-Gate-Lauf 02.01.2027')}
				columns={[
					{ key: 'version', label: t('Version') },
					{ key: 'el450', label: t('450 Elemente, Median') },
					{ key: 'el900', label: t('900 Elemente, Median') },
				]}
				rows={[...gateRows]}
			/>

			<h3>{t('Verlauf auf der Referenzmaschine (bis 5.1.0-rc.2, Mac)')}</h3>
			<p className="section-intro">
				{t(
					'Zeit vom Einfügen bis zum fertigen Zeichnen, 450 Elemente ohne Icons, Median aus 7 Läufen. Mit Icons (900 Elemente) brauchte 5.1.0-rc.2 in der Gegenmessung vom 31.12.2026 774 ms. Diese Reihe endet bei rc.2 — die aktuellen rc.4-Werte stehen in der Tabelle darüber (Pi 5, andere Maschine).',
				)}
			</p>
			<BarList unit="ms" rows={[...perfRenderRows]} />

			<h2 id="perf-staende">{t('Messstände')}</h2>
			<p className="section-intro">
				{t('Jeder Lauf misst alle Versionen neu auf derselben Maschine; Zeiten verschiedener Läufe und Maschinen sind nicht vergleichbar.')}
			</p>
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
			<p className="small muted">
				{t(
					'Methode und Streuspannen: PERF.md, VERLAUF.md und KOLIBRI-OPTIMIERUNG.md im Basisvergleich (experiments/basis-vergleich). Die Render-Optimierung (Cache-Kette, numerischer Kontrast, passive Listener) ist seit 5.1.0-rc.4 in KoliBri gemergt und wird je Pull Request durch ein relatives Performance-Gate mit Kontrolldoppel gesichert.',
				)}
			</p>
		</>
	);
}
