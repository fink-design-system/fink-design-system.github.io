import { FinkAbbr, FinkGrid, FinkLinkButton, FinkPageHeader, FinkQuote, FinkStatCard, FinkVersion } from '@fink-ui/react';
import { tokens } from '@fink-ui/theme-default/info';
import { catalog } from '../catalog';
import { benchmark, coverageOf } from '../catalog/benchmark';
import { t } from '../i18n';
import { CodeBlock } from '../site/CodeBlock';
import { FINK_VERSION } from '../site/finkVersion';

const layers = [
	{ name: t('Anwendung'), pkg: 'React · Vue · Angular', text: t('Eure Fachanwendung. Nutzt nur die oberste Schicht.'), color: 'var(--fink-color-subtle)' },
	{
		name: '@fink-ui/react',
		pkg: t('Framework-Schicht'),
		text: t(
			'FinkProvider, useFink und generierte React-Wrapper: eigene Komponenten und alle KoliBri-Komponenten als Fink* (FinkButton). Dazu @fink-ui/vue und @fink-ui/angular.',
		),
		color: 'var(--fink-color-info)',
	},
	{
		name: '@fink-ui/components',
		pkg: t('Komposita (Stencil)'),
		text: t(
			'Registriert KoliBri als fink-* und liefert eigene Web Components wie App Shell, Stepper oder Stat Card, gebaut aus KoliBri-Bausteinen. Dazu fink.css.',
		),
		color: 'var(--fink-color-primary)',
	},
	{
		name: '@fink-ui/theme-default',
		pkg: t('Theme und Tokens'),
		text: t(
			'Eigenes npm-Paket mit derselben Version wie die Bibliothek: Design Tokens (Farben hell/dunkel, Typo, Spacing, Radien) und Theme FINK auf Basis von @public-ui/theme-default; Icons aus Kolicons und Codicons.',
		),
		color: 'var(--fink-color-success)',
	},
	{
		name: '@public-ui/components',
		pkg: t('KoliBri-Atome'),
		text: t('Barrierefreie Basiskomponenten (WCAG 2.2, BITV). Wird nur konsumiert, nie geforkt, und läuft unter dem Präfix fink-*.'),
		color: 'var(--fink-color-danger)',
	},
];

export function Home() {
	const finkCount = catalog.filter((entry) => entry.layer === 'fink').length;
	const kolibriCount = catalog.filter((entry) => entry.layer === 'kolibri').length;
	return (
		<>
			<section className="hero" aria-labelledby="hero-title">
				<span style={{ justifySelf: 'start' }}>
					<FinkVersion _label={`${FINK_VERSION} · ${t('Showcase')}`} />
				</span>
				<h1 id="hero-title">{t('Eine barrierefreie Komponentenbibliothek für jedes Design System, gebaut auf KoliBri.')}</h1>
				<p className="lead">
					{t(
						'Fink ergänzt die barrierefreien KoliBri-Atome um Tokens, ein eigenes Theme, zusammengesetzte Komponenten und eine React-Schicht – ähnlich wie MUI oder Vuetify, aber ohne die Barrierefreiheit neu erfinden zu müssen.',
					)}
				</p>
				<div className="hero-actions">
					<FinkLinkButton _label={t('Komponenten ansehen')} _href="#/components" _variant="primary" _icons="codicon codicon-symbol-misc" />
					<FinkLinkButton _label={t('Gesamtkomposition öffnen')} _href="#/compositions" _variant="secondary" _icons="codicon codicon-play" />
					<FinkLinkButton _label={t('Mit MUI & Co. vergleichen')} _href="#/reuse/vergleich" _variant="tertiary" _icons="codicon codicon-graph" />
				</div>
			</section>

			<section className="section" aria-labelledby="facts">
				<h2 id="facts" className="visually-hidden">
					{t('Kennzahlen')}
				</h2>
				<FinkGrid _min="9.5rem">
					<FinkStatCard _label={t('Fink-Komposita')} _value={String(finkCount)} _icons="codicon codicon-extensions" />
					<FinkStatCard _label={t('KoliBri-Atome im Katalog')} _value={String(kolibriCount)} _icons="codicon codicon-symbol-misc" _tone="success" />
					<FinkStatCard _label={t('Design Tokens')} _value={String(Object.keys(tokens).length)} _icons="codicon codicon-symbol-color" _tone="warning" />
					<FinkStatCard
						_label={t('Abdeckung ggü. MUI, Vuetify & Co.')}
						_value={`${coverageOf('fink')} / ${benchmark.length}`}
						_icons="codicon codicon-graph"
						_tone="brand"
					/>
					<FinkStatCard _label={t('Farbschemata')} _value={t('Hell + Dunkel')} _icons="codicon codicon-color-mode" _tone="info" />
				</FinkGrid>
			</section>

			<section className="section" aria-label={t('Leitbild')}>
				<FinkQuote
					_quote={t('Gemeinsam machen wir HTML mit wiederverwendbaren Web Components barrierefrei.')}
					_label={t('Vision von Public UI – KoliBri')}
					_href="https://github.com/public-ui/kolibri"
					_variant="block"
				/>
				<p className="muted small">
					{t('Grundlage sind')} <FinkAbbr _label="Web Content Accessibility Guidelines">WCAG</FinkAbbr> 2.2 {t('und')}{' '}
					<FinkAbbr _label={t('Barrierefreie-Informationstechnik-Verordnung')}>BITV</FinkAbbr> 2.0.
				</p>
			</section>

			<section className="section" aria-label={t('Architektur')}>
				<FinkPageHeader
					_heading={t('Architektur in Schichten')}
					_description={t('Jede Schicht hat genau eine Aufgabe. KoliBri bleibt unverändert und wird als Abhängigkeit eingebunden.')}
					_level={2}
				/>
				<ol className="layers">
					{layers.map((layer) => (
						<li key={layer.name} className="layer" style={{ ['--layer-color' as string]: layer.color }}>
							<span>
								<code>{layer.name}</code>
								<br />
								<span className="muted small">{layer.pkg}</span>
							</span>
							<p>{layer.text}</p>
						</li>
					))}
				</ol>
			</section>

			<section className="section" aria-labelledby="start">
				<h2 id="start" className="section-title">
					{t('Schnellstart')}
				</h2>
				<p className="section-intro">
					{t('Zwei Pakete, zwei Stylesheets, ein Provider: KoliBri wird mit dem Fink-Theme als fink-* registriert, alle Komponenten stehen bereit.')}
				</p>
				<CodeBlock
					code={{
						react: `import '@fink-ui/react/fink.css';
import '@fink-ui/theme-default/fink.css';
import '@fink-ui/theme-default/auto'; // ${t('meldet das Fink-Theme an')}
import { FinkButton, FinkPageHeader, FinkProvider } from '@fink-ui/react';
import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')!).render(
  <FinkProvider defaultColorScheme="system">
    <FinkPageHeader _heading="${t('Meine Anwendung')}">
      <FinkButton slot="actions" _label="${t('Speichern')}" _variant="primary" />
    </FinkPageHeader>
  </FinkProvider>,
);`,
						bash: 'pnpm add @fink-ui/react @fink-ui/theme-default',
					}}
				/>
			</section>

			<section className="teaser" aria-labelledby="teaser-title">
				<div>
					<h2 id="teaser-title">{t('Alles zusammen: die Gesamtkomposition')}</h2>
					<p>
						{t(
							'Eine interaktive Fachanwendung zur Antragsverwaltung – App Shell, Kennzahlen, filterbare Tabelle, Detail-Drawer, mehrstufiger Antragsdialog mit Validierung und Dark Mode.',
						)}
					</p>
					<a className="teaser-link" href="#/compositions">
						<span className="codicon codicon-play" aria-hidden="true"></span> {t('Komposition starten')}
					</a>
				</div>
				<div className="teaser-mock" aria-hidden="true">
					<div></div>
					<div className="mock-main">
						<span></span>
						<span></span>
						<span></span>
					</div>
				</div>
			</section>
		</>
	);
}
