import type { FinkThemeDefinition, FinkThemeInfo } from '@fink-ui/react';

export interface ThemeEntry extends FinkThemeInfo {
	/** Lädt das Theme-Modul; erst dann kommen Tokens, Overrides und gegebenenfalls das fremde KoliBri-Theme ins Bundle. */
	load: () => Promise<{ default: FinkThemeDefinition }>;
}

/**
 * Alle Themes der Website außer Fink (das in @fink-ui/components eingebaut ist): je Theme ein Modul, geladen erst bei
 * Auswahl. Die Angaben hier reichen für Umschalter und Listen, ohne ein Modul zu laden.
 */
export const THEME_CATALOG: ThemeEntry[] = [
	{
		name: 'default',
		label: 'KoliBri Default',
		description: '',
		source: 'https://public-ui.github.io',
		brand: false,
		load: () => import('./kolibri-default'),
	},
	{
		name: 'amsterdam',
		label: 'Amsterdam Design System',
		description:
			"Stil-Adaption des Amsterdam Design Systems (Quelle: @amsterdam/design-system-tokens 4.4.0, dist/index.json). Eckige Formen (Radius 0), Amsterdam-Blau als Interaktionsfarbe, 2-px-Konturen. 'Amsterdam Sans' wird durch eine System-Schrift ersetzt; ein Dunkelschema ist im Original nicht definiert — Dark-Werte sind abgeleitet.",
		source: 'https://github.com/Amsterdam/design-system',
		brand: true,
		load: () => import('./amsterdam'),
	},
	{
		name: 'baloise',
		label: 'Baloise Design System',
		description:
			'Stil-Nachbau des Baloise Design Systems (Quelle: @baloise/design-system-tokens 15.2.4, dist/tokens.css). Die Schriften BaloiseCreateHeadline/Text sind lizenziert und werden durch Inter ersetzt.',
		source: 'https://github.com/baloise/design-system',
		brand: true,
		load: () => import('./baloise'),
	},
	{
		name: 'db',
		label: 'DB UX Design System',
		description:
			'Stil-Adaption des DB UX Design System, Generation 3: Farben, Maße und Komponentenformen nach @db-ux/core-components 6.6.0 und @db-ux/db-theme 7.3.1 nachgebildet (u. a. eckige 40-px-Bedienelemente, Auswahl in Textfarbe, Tabs mit rotem Balken, Akkordeon als Liste). Keine Schriften, Logos oder Icons des Vorbilds; keine Verbindung zum Unternehmen.',
		source: 'https://design-system.deutschebahn.com',
		brand: true,
		load: () => import('./db'),
	},
	{
		name: 'dyou',
		label: 'd-you (EUDI Wallet DE)',
		description:
			'Stil-Nachbau des d-you Design Systems für die EUDI Wallet DE (Quelle: PR public-ui/kolibri#10970, packages/themes/d-you). Mint-Beam-Grün auf neutraler Grauskala, 4-px-Raster, pillenförmige Buttons. Der Dark Mode ist im Original offen („Dark Mode (TBD)“); die Dark-Werte hier sind aus den dokumentierten Palettenwerten abgeleitet.',
		source: 'https://github.com/public-ui/kolibri/pull/10970',
		brand: true,
		load: () => import('./dyou'),
	},
	{
		name: 'gent',
		label: 'Styleguide Stadt Gent',
		description:
			'Stil-Adaption des Styleguides der Stadt Gent (Quelle: kompiliertes CSS aus gent_styleguide 7.2.6 — .button-primary #001823, Links #005ba9, Fira Sans, Danger #d30c2e). Gent arbeitet mit Farbwelt-Varianten (.cs--blue/.cs--green); hier die blaue Basisvariante.',
		source: 'https://stijlgids.stad.gent',
		brand: true,
		load: () => import('./gent'),
	},
	{
		name: 'infineon',
		label: 'Infineon Design System',
		description:
			'Stil-Nachbau des Infineon Design Systems (Quelle: @infineon/design-system-tokens 7.1.0, dist/_tokens.scss). Infineon setzt auf die Ocean-Palette; die Schrift Source Sans 3 ist frei verfügbar und bleibt erhalten.',
		source: 'https://github.com/Infineon/infineon-design-system-stencil',
		brand: true,
		load: () => import('./infineon'),
	},
	{
		name: 'kern',
		label: 'KERN UX',
		description:
			'Stil-Nachbau von KERN UX (Design-System Schleswig-Holstein, Quelle: @kern-ux/native 2.3.0, dist/kern.css Fallback-Werte). Die Schrift Fira Sans ist frei verfügbar und bleibt erhalten. KoliBri liefert zudem das fertige Paket @public-ui/theme-kern.',
		source: 'https://www.npmjs.com/package/@kern-ux/native',
		brand: true,
		load: () => import('./kern'),
	},
	{
		name: 'porsche',
		label: 'Porsche Design System',
		description:
			'Stil-Adaption des Porsche Design System v4 (Token-Quelle: @porsche-design-system/components-js 4.10, stylesheets/variables.css). Keine Schriften, Logos oder Icons des Vorbilds; keine Verbindung zum Unternehmen.',
		source: 'https://designsystem.porsche.com',
		brand: true,
		load: () => import('./porsche'),
	},
	{
		name: 'post',
		label: 'Swiss Post Design System',
		description:
			'Stil-Nachbau des Swiss Post Design Systems (Quelle: swisspost/design-system, packages/tokens Tokens-Studio-Export). Die Schweizerische Post arbeitet mit Postgelb als Markenkern. Die Schrift Swiss Post Sans ist lizenziert und wird durch Inter ersetzt. (Befund PR F: Post tokenisiert Radius/Space nicht — core kennt nur eine Roh-Dimensionsskala ohne semantische Radius-/Space-Tokens; die Fink-Defaults bleiben) Motion: im Post-Token-System nicht definiert (core kennt keine Motion-Gruppe).',
		source: 'https://github.com/swisspost/design-system',
		brand: true,
		load: () => import('./post'),
	},
	{
		name: 'siemens-ix',
		label: 'Siemens iX (Classic)',
		description:
			'Stil-Adaption von Siemens iX, Classic-Theme (Token-Quelle: @siemens/ix 5.3, MIT, theme/classic-light.css und classic-dark.css). Keine Schriften, Logos oder Icons des Vorbilds; keine Verbindung zum Unternehmen.',
		source: 'https://ix.siemens.io',
		brand: true,
		load: () => import('./siemens-ix'),
	},
	{
		name: 'six',
		label: 'SIX UI Library',
		description:
			'Stil-Nachbau der SIX UI Library (Quelle: six-group/six-webcomponents, global/base/colors.css). SIX arbeitet mit rahmenlosen (Radius 0) Oberflächen; die Schrift Noto Sans ist frei verfügbar und bleibt erhalten.',
		source: 'https://github.com/six-group/six-webcomponents',
		brand: true,
		load: () => import('./six'),
	},
	{
		name: 'tegel',
		label: 'Tegel (Scania)',
		description:
			'Stil-Nachbau des Tegel Design Systems von Scania (Quelle: scania-digital-design-system/tegel, color/_tokens.scss und _scania-color-primitives.scss). Die Schrift Scania Sans ist lizenziert und wird durch Inter ersetzt. Befund (23.11.2026): Tegel definiert nur Schatten-FARBEN (component/-shadow, base/hover/pressed/focus/dragged) und keine Motion-Dauern — komponierte Elevation- und Motion-Tokens fehlen im Export, daher keine Fink-Elevation für tegel.',
		source: 'https://github.com/scania-digital-design-system/tegel',
		brand: true,
		load: () => import('./tegel'),
	},
	{
		name: 'telekom',
		label: 'Telekom Scale',
		description:
			'Stil-Adaption von Telekom Scale / One Experience: Farben, Maße und Komponentenformen nach @telekom/scale-components 3.0.0-beta.162 nachgebildet (u. a. Floating-Label-Felder, Tab-Unterstreichung, Pagination, Switch). Keine Schriften, Logos oder Icons des Vorbilds; keine Verbindung zum Unternehmen.',
		source: 'https://github.com/telekom/scale',
		brand: true,
		load: () => import('./telekom'),
	},
	{
		name: 'thueringen',
		label: 'Thüringen (TMBWWDG)',
		description:
			'Stil-Nachbau des Freistaat-Thüringen-CD, getragen vom Thüringer Ministerium für Wirtschaft, Wissenschaft und Digitale Gesellschaft (TMBWWDG, KoliBri-Mitgründer): Petrol als Primärfarbe, Koralle als Signalrot, Gelb-Akzent, graue Seitenfläche mit weißen Komponenten, 2px-Radien, gestrichelter Fokusring, Source Sans Pro, schwarze besuchte Links. Quellen: der offizielle Styleguide (thueringen.de/styleguide, Pattern Lab mit dem --th-*-Token-Satz) und das Markenhandbuch des Freistaats (April 2022 — dokumentiert CD-Blau #0089c1, Warm Red #e53517, Gold #ffcc00 und Source Sans Pro); Werte bestätigt gegen das kompilierte CSS von wirtschaft.thueringen.de. Ein Dark-Theme ist nicht definiert — alle Dark-Werte sind abgeleitet.',
		source: 'https://thueringen.de/styleguide/?p=dokumentation-intro',
		brand: true,
		load: () => import('./thueringen'),
	},
	{
		name: 'bwst',
		label: 'Straßen Wasser Amt (bwst)',
		description: 'Offizielles KoliBri-Theme für das Straßen Wasser Amt (Styling 1:1 aus @public-ui/theme-bwst).',
		source: 'https://www.npmjs.com/package/@public-ui/theme-bwst',
		brand: true,
		load: () => import('./bwst'),
	},
	{
		name: 'desy',
		label: 'Zoll Design System',
		description: 'Offizielles KoliBri-Theme für das Design System der Deutschen Zollverwaltung (Styling 1:1 aus @public-ui/theme-desy).',
		source: 'https://www.npmjs.com/package/@public-ui/theme-desy',
		brand: true,
		load: () => import('./desy'),
	},
	{
		name: 'fink-forest',
		label: 'Fink Forest (abgeleitet)',
		description: 'Eigenes Theme, abgeleitet von Fink mit defineFinkTheme.',
		source: '',
		brand: false,
		extends: 'fink',
		load: () => import('./fink-forest'),
	},
];

/** Angaben eines Themes aus dem Katalog (ohne Laden). */
export const themeInfo = (name: string): FinkThemeInfo => {
	const entry = THEME_CATALOG.find((item) => item.name === name);
	if (!entry) throw new Error(`Theme „${name}“ fehlt im Katalog.`);
	const { load: _load, ...info } = entry;
	return info;
};
