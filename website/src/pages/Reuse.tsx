import { FinkGrid, FinkPageHeader, FinkStatCard } from '@fink-ui/react';
import { catalog } from '../catalog';
import { reuse } from '../catalog/reuse';
import { t } from '../i18n';
import { patterns } from '../patterns';
import { DocTable } from '../site/DocTable';
import { isKolibriTag, kolibriTags, kolibriUsage, usedCount } from '../site/kolibriUsage';
import { Wellen } from '../site/Wellen';

export function Reuse() {
	const fink = catalog.filter((entry) => entry.layer === 'fink');
	const kolUsedInPatterns = new Set(patterns.flatMap((p) => p.components.filter((c) => isKolibriTag(c))));
	const finkUsedInPatterns = new Set(patterns.flatMap((p) => p.components.filter((c) => !isKolibriTag(c))));
	const kolInFink = new Set(Object.values(reuse).flatMap((r) => r.buildsOn.filter((b) => isKolibriTag(b)).map((b) => b.split(' ')[0])));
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

			<Wellen />

			<section className="section" aria-labelledby="reports">
				<h2 id="reports">{t('Reports')}</h2>
				<p className="section-intro">
					{t(
						'Der Basisvergleich vom 30.12.2026 (Fink 0.11.0, KoliBri 5.1.0-rc.1) und die Abdeckung der Vergleichsmatrix als eigene Seiten, dazu der Developer-Experience-Report.',
					)}
				</p>
				<FinkGrid _min="17rem">
					<article className="catalog-card" aria-labelledby="report-composition">
						<h3 id="report-composition">{t('Zusammensetzung')}</h3>
						<p>{t('Anteile von KoliBri und Fink – in Komponenten, in der Abdeckung der Vergleichsmatrix und in den geladenen Bytes.')}</p>
						<a className="teaser-link" href="#/reuse/composition">
							{t('Report öffnen')}
						</a>
					</article>
					<article className="catalog-card" aria-labelledby="report-performance">
						<h3 id="report-performance">{t('Performance')}</h3>
						<p>{t('Einbindungsgröße, Renderzeit und JS-Speicher der KoliBri-Versionen von 4.0.3 bis 5.1.0-rc.1.')}</p>
						<a className="teaser-link" href="#/reuse/performance">
							{t('Report öffnen')}
						</a>
					</article>
					<article className="catalog-card" aria-labelledby="report-migration">
						<h3 id="report-migration">{t('Migration & Mapping')}</h3>
						<p>{t('Lösungskonzept: 50 Komponenten 1:1 unter dem Fink-Präfix, Umstiegsschritte für Anwendungen.')}</p>
						<a className="teaser-link" href="#/reuse/migration">
							{t('Report öffnen')}
						</a>
					</article>
					<article className="catalog-card" aria-labelledby="report-compare">
						<h3 id="report-compare">{t('Vergleich')}</h3>
						<p>{t('Die komplette Abdeckungsmatrix gegen MUI, Vuetify, Material 3, Carbon und Ant Design.')}</p>
						<a className="teaser-link" href="#/reuse/vergleich">
							{t('Report öffnen')}
						</a>
					</article>
					<article className="catalog-card" aria-labelledby="report-headless">
						<h3 id="report-headless">{t('Headless-Vergleich')}</h3>
						<p>{t('Fink auf KoliBri gegen React Aria, Lion, Ark UI und Base UI: Aufwand, Auslieferung und Empfehlung aus dem Experiment.')}</p>
						<a className="teaser-link" href="#/reuse/headless">
							{t('Report öffnen')}
						</a>
					</article>
					<article className="catalog-card" aria-labelledby="report-dx">
						<h3 id="report-dx">{t('Developer Experience')}</h3>
						<p>{t('Fink in React, Vue und Angular: Hürden, Punkte und gemessene Werte je Version.')}</p>
						<a className="teaser-link" href="https://github.com/deleonio/component-library/blob/develop/docs/dx-report-frameworks.md">
							{t('Report auf GitHub öffnen')}
						</a>
					</article>
				</FinkGrid>
			</section>

			<section className="section" aria-labelledby="rules">
				<h2 id="rules">{t('Regeln')}</h2>
				<ol className="prose">
					<li>Gibt es eine KoliBri-Komponente für die Aufgabe, wird sie direkt verwendet (z. B. Alerts, Dialoge, Tabellen, Tabs, Formularfelder).</li>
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
