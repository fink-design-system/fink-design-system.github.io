import { FinkGrid, FinkPageHeader, FinkStatCard } from '@fink-ui/react';
import { catalog } from '../catalog';
import { benchmark, type Coverage } from '../catalog/benchmark';
import { reuse } from '../catalog/reuse';
import { t } from '../i18n';
import { patterns } from '../patterns';
import { DocTable } from '../site/DocTable';
import { isKolibriTag, kolibriTags, kolibriUsage, usedCount } from '../site/kolibriUsage';
import { SegmentBar } from '../site/SegmentBar';

/**
 * Geladene Skripte der Fink-Prüfseite nach Herkunft, gzip; Messstand des Basisvergleichs vom
 * 28.11.2026 (experiments/basis-vergleich/results/sourcemap.json). Das Fink-Paket liefert keine
 * Source Maps – seine Anteile sind über die Chunk-Namen zugeordnet.
 */
const byteOrigin = [
	{ label: 'Fink-Paket (Web-Components)', value: 446, tone: 'primary' },
	{ label: 'React (Adapter)', value: 59, tone: 'info' },
	{ label: 'übrige Abhängigkeiten', value: 37, tone: 'neutral' },
	{ label: 'KoliBri-Kern (JS-APIs)', value: 35, tone: 'success' },
] as const;

export function Reuse() {
	const fink = catalog.filter((entry) => entry.layer === 'fink');
	const kolUsedInPatterns = new Set(patterns.flatMap((p) => p.components.filter((c) => isKolibriTag(c))));
	const finkUsedInPatterns = new Set(patterns.flatMap((p) => p.components.filter((c) => !isKolibriTag(c))));
	const kolInFink = new Set(Object.values(reuse).flatMap((r) => r.buildsOn.filter((b) => isKolibriTag(b)).map((b) => b.split(' ')[0])));
	const finkWithKolibri = fink.filter((entry) => (reuse[entry.tag]?.buildsOn.length ?? 0) > 0).length;
	const coverage = (c: Coverage) => benchmark.filter((row) => row.coverage === c).length;
	return (
		<>
			<FinkPageHeader
				_heading={t('KoliBri-Nachnutzung')}
				_description={t(
					'Fink ergänzt KoliBri, statt es nachzubauen. Wo KoliBri eine Komponente hat, wird sie direkt oder als Innenleben genutzt. Eigene Fink-Komponenten schließen nur echte Lücken.',
				)}
			/>
			<FinkGrid _min="9.5rem">
				<FinkStatCard
					_level={2}
					_label={t('KoliBri-Komponenten genutzt')}
					_value={`${usedCount} / ${kolibriTags.length}`}
					_icons="codicon codicon-pass"
					_tone="success"
				/>
				<FinkStatCard
					_level={2}
					_label={t('KoliBri-Komponenten direkt in Patterns')}
					_value={String(kolUsedInPatterns.size)}
					_icons="codicon codicon-symbol-misc"
					_tone="success"
				/>
				<FinkStatCard
					_level={2}
					_label={t('KoliBri-Komponenten in Fink verbaut')}
					_value={String(kolInFink.size)}
					_icons="codicon codicon-references"
					_tone="info"
				/>
				<FinkStatCard _level={2} _label={t('Fink-Komponenten')} _value={String(fink.length)} _icons="codicon codicon-extensions" />
				<FinkStatCard
					_level={2}
					_label={t('davon in Patterns genutzt')}
					_value={String(finkUsedInPatterns.size)}
					_icons="codicon codicon-graph"
					_tone="warning"
				/>
			</FinkGrid>

			<section className="section" aria-labelledby="composition">
				<h2 id="composition">{t('Zusammensetzung')}</h2>
				<p className="section-intro">
					{t(
						'Anteile von KoliBri und Fink: KoliBri stellt das Innenleben – Semantik, Verhalten, Barrierefreiheit –, Fink legt Gestaltung und Anwendungsbausteine obendrauf. Komponentenzählungen entstehen bei jedem Build; die Byte-Herkunft stammt aus dem Basisvergleich vom 28.11.2026.',
					)}
				</p>

				<h3>{t('Komponenten-Herkunft')}</h3>
				<SegmentBar
					unit="Komponenten"
					segments={[
						{ label: t('KoliBri-Komponenten (direkt übernommen)'), value: kolibriTags.length, tone: 'success' },
						{ label: t('Fink-Komponenten mit KoliBri-Innenleben'), value: finkWithKolibri, tone: 'primary' },
						{ label: t('Fink-Komponenten ohne KoliBri-Bausteine'), value: fink.length - finkWithKolibri, tone: 'primary-soft' },
					]}
				/>

				<h3>{t('Abdeckung der Vergleichsmatrix')}</h3>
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

				<h3>{t('Einsatz der KoliBri-Komponenten')}</h3>
				<SegmentBar
					unit="Komponenten"
					segments={[
						{ label: t('in Doku, Patterns, Kompositionen oder Fink verbaut'), value: usedCount, tone: 'success' },
						{ label: t('noch nicht eingesetzt'), value: kolibriTags.length - usedCount, tone: 'neutral' },
					]}
				/>

				<h3>{t('Geladene Skripte nach Herkunft')}</h3>
				<SegmentBar
					totalDisplay={`${byteOrigin.reduce((sum, segment) => sum + segment.value, 0)} KB`}
					segments={byteOrigin.map((segment) => ({ ...segment, label: t(segment.label), display: `${segment.value} KB` }))}
				/>
				<p className="small muted">
					{t(
						'Das Fink-Paket enthält die übernommenen KoliBri-Komponenten in kompilierter Form; ohne Source Maps sind seine Anteile über die Chunk-Namen zugeordnet.',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="rules">
				<h2 id="rules">{t('Regeln')}</h2>
				<ol className="prose">
					<li>Gibt es eine KoliBri-Komponente für die Aufgabe, wird sie direkt verwendet (z. B. Alerts, Dialoge, Tabellen, Tabs, Formularfelder, Toasts).</li>
					<li>{t('Fehlt nur Optik, wird das Fink-Theme erweitert – keine neue Komponente.')}</li>
					<li>Eine Fink-Komponente entsteht nur für eine Lücke (Muster oder Komposition) und nutzt intern so viele KoliBri-Bausteine wie möglich.</li>
					<li>{t('Jede Fink-Komponente dokumentiert, worauf sie aufbaut und warum es sie gibt.')}</li>
				</ol>
			</section>

			<section className="section" aria-labelledby="matrix">
				<h2 id="matrix">{t('Matrix')}</h2>
				<DocTable
					label={t('Fink-Komponenten und genutzte KoliBri-Komponenten')}
					columns={[
						{ key: 'tag', label: t('Fink-Komponente'), link: true },
						{ key: 'kind', label: t('Art') },
						{ key: 'buildsOn', label: t('Baut auf (KoliBri)'), code: true },
						{ key: 'reason', label: t('Warum eine eigene Komponente?') },
					]}
					rows={fink.map((entry) => ({
						tag: `<${entry.tag}>|#/components/${entry.id}`,
						kind: reuse[entry.tag]?.kind ?? '–',
						buildsOn: reuse[entry.tag]?.buildsOn.join(', ') || t('– (reines Layout/Markup)'),
						reason: reuse[entry.tag]?.reason ?? '–',
					}))}
				/>
			</section>

			<section className="section" aria-labelledby="usage">
				<h2 id="usage">{t('Nutzung aller KoliBri-Komponenten')}</h2>
				<p className="section-intro">{t('Automatisch zur Build-Zeit aus dem Quellcode ermittelt: wo jede KoliBri-Komponente verwendet wird.')}</p>
				<DocTable
					label={t('Nutzung aller KoliBri-Komponenten')}
					columns={[
						{ key: 'tag', label: t('KoliBri-Komponente'), code: true },
						{ key: 'areas', label: t('Verwendet in') },
					]}
					rows={kolibriUsage.map((u) => ({ tag: `<${u.tag}>`, areas: u.areas.length ? u.areas.map((a) => t(a)).join(', ') : t('– noch nicht genutzt') }))}
				/>
			</section>
		</>
	);
}
