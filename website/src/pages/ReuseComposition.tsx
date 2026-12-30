import { FinkPageHeader } from '@fink-ui/react';
import { catalog } from '../catalog';
import { benchmark, type Coverage } from '../catalog/benchmark';
import { reuse } from '../catalog/reuse';
import { t } from '../i18n';
import { kolibriTags, usedCount } from '../site/kolibriUsage';
import { SegmentBar } from '../site/SegmentBar';

/**
 * Messstand des Basisvergleichs vom 30.12.2026 (experiments/basis-vergleich), von Hand
 * übernommen – bei einem neuen Messstand hier nachziehen.
 */

/** Geladene Skripte der Fink-Prüfseite nach Herkunft, gzip (results/sourcemap.json). Das Fink-Paket liefert keine Source Maps – seine Anteile sind über die Chunk-Namen zugeordnet. */
const byteOrigin = [
	{ label: 'Fink-Paket (Web-Components mit KoliBri-Kern)', value: 116, tone: 'primary' },
	{ label: 'React (Adapter)', value: 66, tone: 'info' },
	{ label: 'Fink-Theme (theme-default)', value: 53, tone: 'success' },
	{ label: 'übrige Abhängigkeiten', value: 20, tone: 'neutral' },
] as const;

/** Report „Zusammensetzung“: Anteile von KoliBri und Fink in Komponenten, Matrix und Bytes. */
export function ReuseComposition() {
	const fink = catalog.filter((entry) => entry.layer === 'fink');
	const finkWithKolibri = fink.filter((entry) => (reuse[entry.tag]?.buildsOn.length ?? 0) > 0).length;
	const coverage = (c: Coverage) => benchmark.filter((row) => row.coverage === c).length;
	return (
		<>
			<p className="report-back">
				<a href="#/reuse">{t('← Zurück zur Übersicht')}</a>
			</p>
			<FinkPageHeader
				_heading={t('Zusammensetzung')}
				_description={t(
					'Anteile von KoliBri und Fink: KoliBri stellt das Innenleben – Semantik, Verhalten, Barrierefreiheit –, Fink legt Gestaltung und Anwendungsbausteine obendrauf. Komponentenzählungen entstehen bei jedem Build; die Byte-Herkunft stammt aus dem Basisvergleich vom 30.12.2026 (Fink 0.11.0, KoliBri 5.1.0-rc.1).',
				)}
			/>

			<h2>{t('Komponenten-Herkunft')}</h2>
			<SegmentBar
				unit="Komponenten"
				segments={[
					{ label: t('KoliBri-Komponenten (direkt übernommen)'), value: kolibriTags.length, tone: 'success' },
					{ label: t('Fink-Komponenten mit KoliBri-Innenleben'), value: finkWithKolibri, tone: 'primary' },
					{ label: t('Fink-Komponenten ohne KoliBri-Bausteine'), value: fink.length - finkWithKolibri, tone: 'primary-soft' },
				]}
			/>

			<h2>{t('Abdeckung der Vergleichsmatrix')}</h2>
			<p className="section-intro">{t('Die Zeilen des Vergleichs mit MUI, Vuetify & Co., geordnet danach, wer sie abdeckt.')}</p>
			<SegmentBar
				unit="Anforderungen"
				segments={[
					{ label: t('KoliBri deckt direkt'), value: coverage('kolibri'), tone: 'success' },
					{ label: t('Fink ergänzt'), value: coverage('fink'), tone: 'primary' },
					{ label: t('teilweise'), value: coverage('partial'), tone: 'warning' },
					{ label: t('fehlt'), value: coverage('missing'), tone: 'neutral' },
				]}
			/>

			<h2>{t('Einsatz der KoliBri-Komponenten')}</h2>
			<SegmentBar
				unit="Komponenten"
				segments={[
					{ label: t('in Doku, Patterns, Kompositionen oder Fink verbaut'), value: usedCount, tone: 'success' },
					{ label: t('noch nicht eingesetzt'), value: kolibriTags.length - usedCount, tone: 'neutral' },
				]}
			/>

			<h2>{t('Geladene Skripte nach Herkunft')}</h2>
			<SegmentBar
				totalDisplay={`${byteOrigin.reduce((sum, segment) => sum + segment.value, 0)} KB`}
				segments={byteOrigin.map((segment) => ({ ...segment, label: t(segment.label), display: `${segment.value} KB` }))}
			/>
			<p className="small muted">
				{t(
					'Das Fink-Paket bündelt KoliBri-Kern und übernommene KoliBri-Komponenten in kompilierter Form; ohne Source Maps sind seine Anteile nur über die Chunk-Namen zuordenbar, der KoliBri-Kern lässt sich darin nicht getrennt ausweisen. Davon über Chunk-Namen als KoliBri-Komponenten erkannt: 16 KB.',
				)}
			</p>
		</>
	);
}
