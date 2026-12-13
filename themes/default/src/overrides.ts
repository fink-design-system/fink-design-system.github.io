/**
 * Marken-Overrides des Fink-Themes, angehängt an die Styles von @public-ui/theme-default.
 *
 * Farben, Schrift, Radius und Spacing kommen über die --kolibri-*-Hooks aus src/tokens.
 * Hier stehen nur Abweichungen, die sich nicht über Tokens ausdrücken lassen. Alle Regeln liegen
 * im Layer kol-theme-component und referenzieren ausschließlich Tokens (keine Literale, kein
 * color-scheme, kein !important).
 */
/*
 * Schmale Tabellen: Spalten werden nicht bis auf Silbenbreite gestaucht. Wörter bleiben ganz und
 * Kopfzellen einzeilig. Die Mindestbreite der Tabelle setzt die Anwendung über _minWidth
 * (KoliBri schreibt sie inline); den Rest übernimmt der Scroll-Container von KoliBri.
 */

const narrowTable = `
@layer kol-theme-component {
	/* Der Host darf in Grid- und Flex-Zeilen schmaler als die Tabelle werden; dann scrollt KoliBris Container
	   (Reflow bei 320 px, WCAG 1.4.10). Keine Größeneindämmung (container-type), sonst fiele die Tabelle in
	   fit-content-Umgebungen auf 0 px Breite. Deshalb Media statt Container Query. */
	:host {
		min-width: 0;
		max-width: 100%;
	}
	@media (max-width: 48rem) {
		.kol-table__cell {
			padding-inline: var(--fink-space-2) var(--fink-space-3);
			word-break: normal;
			overflow-wrap: normal;
			hyphens: manual;
		}
		.kol-table__cell--header {
			white-space: nowrap;
		}
	}
}`;

/*
 * Host ohne eigenen Hintergrund: KoliBris Basis-Stil malt jeden Host in --kol-a11y-background-color.
 * Die Fläche gehört dem umgebenden Container, nicht der Komponente. Die Regel liegt in
 * kol-theme-component, damit sie auch Theme-Regeln auf :host schlägt. KOL-NAV bekommt sie zusätzlich,
 * weil das Default-Theme dort den Host einfärbt und sein Komponentenstil nach GLOBAL greift.
 */
const transparentHost = `
@layer kol-theme-component {
	:host {
		background: transparent;
	}
}`;

/** Nur die Host-Regel, für ein KoliBri-Default-Theme zum Vergleich (base: 'kolibri', siehe hostOverrides). */
/**
 * KoliBri-Logo im Dunkelmodus: Das Standardblau rgb(0,60,120) erreicht auf dunkler Fläche nur 1,7:1 (WCAG 1.4.11
 * verlangt 3:1). Überschrieben wird nur der Standardwert (Präsentationsattribut fill); ein über _color gesetzter
 * Farbwert der Anwendung bleibt unverändert. #6fa8dc: 7,4:1 auf color.surface, 6,8:1 auf color.light (dunkel).
 */
export const kolibriLogo = `
@layer kol-theme-component {
	.kol-kolibri[fill='rgb(0,60,120)'],
	.kol-kolibri__text[fill='rgb(0,60,120)'] {
		fill: light-dark(rgb(0, 60, 120), #6fa8dc);
	}
}`;

/**
 * Tooltips sitzen im DOM innerhalb ihres Links oder Buttons und erben sonst dessen Textauszeichnung: Unterstreichung
 * (Hover), Fettschrift (aktiver Navigationseintrag), Kursiv oder Großbuchstaben. Der Tooltip ist reiner Text; die
 * Absicherung gilt für alle Komponenten. !important, weil die erbenden Regeln aus späteren Layern stammen.
 */
export const plainTooltip = `
@layer kol-theme-global {
	.kol-tooltip__floating,
	.kol-tooltip__floating * {
		text-decoration: none !important;
		font-weight: var(--fink-font-weight-regular, 400) !important;
		font-style: normal !important;
		text-transform: none !important;
		letter-spacing: normal !important;
	}
	/*
	 * Ausgeblendete Tooltips nehmen wir sofort aus dem Rendering. KoliBri blendet nur per Opacity-Animation ab und
	 * setzt display erst am Animationsende; gerät der Zustand durcheinander (Klasse hide, Inline-Style
	 * visibility:visible), bleibt die Mini-Bubble samt Pfeil als Rest stehen und taucht in Screenshots auf.
	 * display:none gewinnt mit !important auch gegen die Animation; !important wie oben.
	 */
	.kol-tooltip__floating.hide {
		display: none !important;
	}
}`;

export const hostOverrides: Record<string, string> = {
	GLOBAL: `${transparentHost}
${plainTooltip}`,
	'KOL-NAV': transparentHost,
	'KOL-KOLIBRI': kolibriLogo,
};

/** Fügt Override-Sätze zusammen; CSS gleicher Komponenten wird in Reihenfolge angehängt. */
export const mergeOverrides = (...sets: Array<Record<string, string>>): Record<string, string> => {
	const merged: Record<string, string> = {};
	for (const set of sets) {
		for (const [key, css] of Object.entries(set)) {
			merged[key] = merged[key] ? `${merged[key]}\n${css}` : css;
		}
	}
	return merged;
};

/**
 * Overrides, die für jedes Fink-Theme gelten (Fink und Stil-Adaptionen als Theme-Module): Verhalten und Barrierefreiheit,
 * keine Markenoptik.
 */
export const sharedOverrides: Record<string, string> = {
	GLOBAL: `
@layer kol-theme-global {
	:host {
		--fink-focus-ring: 0 0 0 3px color-mix(in srgb, var(--fink-focus-color) 35%, transparent);
	}
}
${transparentHost}
${plainTooltip}`,
	'KOL-NAV': transparentHost,
	'KOL-KOLIBRI': kolibriLogo,
	'KOL-INPUT-CHECKBOX': `
@layer kol-theme-component {
	/*
	 * Variante „button“ als Filter-Chip (fink-chip): Pill-Form; die Icon-Spalte erscheint nur im
	 * gewählten Zustand (Haken), ungewählt bleibt ein schmaler Innenabstand.
	 */
	.kol-input-checkbox--variant-button .kol-field-control__input {
		border-radius: var(--fink-radius-pill) 0 0 var(--fink-radius-pill);
	}
	.kol-input-checkbox--variant-button .kol-field-control__label {
		border-radius: 0 var(--fink-radius-pill) var(--fink-radius-pill) 0;
	}
	.kol-input-checkbox--variant-button:not(:has(.kol-checkbox__input:checked)) .kol-field-control__input {
		width: var(--fink-space-4);
		min-width: 0;
	}
	.kol-input-checkbox--variant-button:not(:has(.kol-checkbox__input:checked)) .kol-checkbox {
		width: 0;
		min-width: 0;
		overflow: clip;
	}
}`,
	/* Dateiname und Hinweis brechen um, statt mit „…“ gekürzt zu werden (WCAG 1.4.4, 1.4.10, 1.4.12). */
	'KOL-INPUT-FILE': `
@layer kol-theme-component {
	.kol-input-container__filename {
		min-width: 0;
		overflow: visible;
		white-space: normal;
		text-overflow: clip;
		overflow-wrap: anywhere;
	}
}`,
	/*
	 * Drawer-Labels sind im Default-Theme translucent gefärbt (Schwarz mit ~45 % Alpha) und liegen
	 * damit unterhalb der 4,5:1 des axe-Kontrastchecks. Volle Textfarbe stattdessen (WCAG 1.4.3).
	 * Ausnahme von der Kein-!important-Regel: die Label-Regel des Default-Themes hat höhere
	 * Spezifität und es gibt keinen Token-Angriffspunkt auf die Transparenz.
	 */
	'KOL-DRAWER': `
@layer kol-theme-component {
	.kol-span,
	.kol-span__label {
		color: var(--fink-color-text) !important;
		opacity: 1 !important;
	}
}`,
	'KOL-TABLE-STATELESS': narrowTable,
	'KOL-TABLE-STATEFUL': narrowTable,
	/*
	 * Seit KoliBri 5.0.0-beta.5 ist die Vorschlagsliste `max-content` breit bis 90vw und beginnt an der
	 * linken Feldkante: bei 320 px ragt sie über den Viewport (WCAG 1.4.10). Feldbreite als Obergrenze,
	 * lange Vorschläge brechen um.
	 */
	'KOL-COMBOBOX': `
@layer kol-theme-component {
	.kol-custom-suggestions-options-group {
		max-width: 100%;
	}
}`,
};

/*
 * Bausteine für eigene Themes und Stil-Adaptionen (Theme-Module der Anwendung, z. B. website/src/themes). Sie
 * referenzieren nur Tokens.
 */

/**
 * Fokusfarbe aus color.focus. KoliBri setzt die Umrissfarbe in vielen Komponentenregeln mit höherer
 * Spezifität (outline: var(--color-primary-variant) …), die zugleich die Hover-Farbe ist. Die Regel steht
 * deshalb bewusst ohne Layer und ändert nur outline-color; ob und wie dick der Fokusring ist, bleibt bei KoliBri.
 */
export const focusColor = `
:focus,
:focus *,
:focus-within {
	outline-color: var(--fink-color-focus);
}`;

/** Neutraler Tabellenkopf statt der Primärfläche des KoliBri-Defaults; Zeilenlinien in Linienfarbe. */
export const neutralTableHeader = (background: string) => `
@layer kol-theme-component {
	.kol-table__cell {
		border-color: var(--fink-color-mute-variant);
	}
	.kol-table__cell--header {
		color: var(--fink-color-text);
		background-color: ${background};
		font-weight: var(--fink-font-weight-bold);
		border-color: var(--fink-color-text);
	}
}`;

/**
 * Alert-Karte als getönte Fläche mit Akzent-Icon statt farbigem Kopfbalken. Text bleibt in Textfarbe,
 * damit der Kontrast nicht von der Tonfarbe abhängt.
 */
export const tintedAlert = `
@layer kol-theme-component {
	.kol-alert--variant-card {
		--kol-surface: color-mix(in srgb, var(--alert-accent-color) 10%, var(--fink-color-light));
		background-color: var(--kol-surface);
		filter: none;
	}
	.kol-alert--variant-card .kol-alert__heading,
	.kol-alert--variant-card .kol-alert__closer.kol-button {
		color: var(--fink-color-text);
		--text-color: var(--fink-color-text);
	}
	.kol-alert--variant-card .kol-alert__icon {
		color: var(--alert-accent-color);
	}
	.kol-alert--variant-card .kol-alert__content {
		--kol-surface: transparent;
		background-color: transparent;
		color: var(--fink-color-text);
	}
}`;

/** Eingabefelder mit schmalem Rahmen (1 px statt KoliBris 2 px) und eigenem Radius. */
export const slimInputs = (radius: string) => `
@layer kol-theme-component {
	.kol-input-container {
		border-width: var(--fink-border-width);
		border-radius: ${radius};
	}
}`;

/** KoliBri-Komponenten mit Eingabefeld (.kol-input-container). */
export const INPUT_COMPONENTS = [
	'KOL-INPUT-COLOR',
	'KOL-INPUT-DATE',
	'KOL-INPUT-EMAIL',
	'KOL-INPUT-FILE',
	'KOL-INPUT-NUMBER',
	'KOL-INPUT-PASSWORD',
	'KOL-INPUT-TEXT',
	'KOL-SELECT',
	'KOL-SINGLE-SELECT',
	'KOL-COMBOBOX',
	'KOL-TEXTAREA',
] as const;

/** Wendet dasselbe CSS auf mehrere Komponenten an. */
export const forComponents = (keys: readonly string[], css: string): Record<string, string> => Object.fromEntries(keys.map((key) => [key, css]));

/**
 * Switch-Form je Theme (control.switch-track/-thumb): Track- und Knob-Radius aus Tokens statt der
 * hartcodierten 1.25em-Pill des Default-Themes. Fink-Basis: Feld-Radius + Kreis; Marken je Original
 * (Dyou/Porsche pill, SIX/Amsterdam/DB eckig). Ersetzt den Radius im finkLook. Die zweite, nicht
 * gelayerte Regel stellt den Fokus-Offset wieder her: KoliBris Komponentenbasis setzt outline-offset
 * außerhalb der Layer zurück (der Switch-Fokus klebte sonst an der Track-Kante).
 */
export const switchShape = () => `
@layer kol-theme-component {
	.kol-checkbox--variant-switch .kol-input,
	.kol-checkbox--variant-switch .kol-input:focus {
		border-radius: var(--fink-control-switch-track);
	}
	.kol-checkbox--variant-switch .kol-input::before {
		border-radius: var(--fink-control-switch-thumb);
	}
	.kol-checkbox--variant-switch .kol-input:focus {
		outline-offset: var(--kol-focus-outline-offset, 2px);
	}
	/* Das Icon im Knob rechnet in der Schrift des Eingabefelds wie der Knob selbst: Ohne das bemaß KoliBri es in
	   der kleineren Label-Schrift, sodass es beim Umschalten um 2em (Label) statt 2em (Feld) wanderte und neben dem
	   Knob stand. Die Glyphe behält ihre bisherige Größe. */
	.kol-checkbox--variant-switch .kol-icon {
		font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
	}
	.kol-checkbox--variant-switch .kol-icon::before {
		font-size: 0.85em;
	}
}`;

/**
 * Kontrollhöhen je Theme (control.height-*): KoliBri hardcodiert die Eingabefeld-Höhe (40px) und
 *(Button-Padding); dieser Baustein ersetzt beides durch das Token. Fink-Basis bleibt bei den
 * KoliBri-Defaults — Anwendung je Marke, sobald dokumentierte Maße vorliegen (z. B. Siemens iX 32px).
 */
export const controlHeights = (size: 'sm' | 'md' | 'lg' = 'md') => `
@layer kol-theme-component {
	.kol-input {
		height: var(--fink-control-height-${size});
	}
	.kol-button__interactive-element {
		min-height: var(--fink-control-height-${size});
	}
}`;

/**
 * Link-Stil je Theme (KOL-LINK): Unterstreichung dauerhaft („always", Fink- und GOV-artige Systeme)
 * oder erst bei Hover/Fokus („hover"), optionale Dicke. Farbe und visited kommen aus color.primary/-visited.
 */
export const linkStyle = (mode: 'always' | 'hover', thickness?: string) => `
@layer kol-theme-component {
	${
		mode === 'always'
			? `.kol-link__interactive-element .kol-span__label {
		text-decoration-line: underline;${thickness ? `\n\t\ttext-decoration-thickness: ${thickness};` : ''}
	}`
			: `.kol-link__interactive-element .kol-span__label {
		text-decoration-line: none;
	}
	.kol-link__interactive-element:hover:not([aria-disabled], [disabled]) .kol-span__label,
	.kol-link__interactive-element:focus-visible:not([aria-disabled], [disabled]) .kol-span__label {
		text-decoration-line: underline;${thickness ? `\n\t\ttext-decoration-thickness: ${thickness};` : ''}
	}`
	}
}`;

/**
 * Nav-Zustände je Theme (KOL-NAV): Kantenfarbe des aktiven Eintrags und optionale Hover-/Pressed-Fills
 * (dokumentierte state-fill-Werte, z. B. Telekom/Scale 0,07/0,21 bzw. 0,14/0,27 — als
 * light-dark(color-mix(…), color-mix(…)) schemaabhängig). Gewicht des aktiven Eintrags bleibt
 * KoliBri-Standard (bold), sofern das Original nichts anderes vorgibt.
 */
export const navStates = (activeColor: string, hoverFill?: string, pressedFill?: string) => `
@layer kol-theme-component {
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-link__interactive-element,
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-button__interactive-element {
		border-left-color: ${activeColor};
	}
	${hoverFill ? `\n\t.kol-nav__entry-wrapper:hover {\n\t\tbackground-color: ${hoverFill};\n\t}` : ''}
	${pressedFill ? `\n\t.kol-nav__entry-wrapper:active {\n\t\tbackground-color: ${pressedFill};\n\t}` : ''}
}`;

/**
 * Fokus-Form je Theme. outline: Stil/Dicke/Offset der Kontur auf dem fokussierten Element selbst
 * (Farbe kommt je Marke aus color.focus über focusColor; z. B. Thüringen: dashed 2px — das
 * Original umrandet nur das fokussierte Element, keine Ahnenkette); ring: vollständige
 * Box-Shadow-Serie, die Outline ersetzt (z. B. KERN dreistufig, Farbe aus focus.color). Ohne
 * Argumente ändert sie nichts — nur eine der beiden Weisen angeben.
 */
export const focusForm = ({ width, offset, style, ring }: { width?: string; offset?: string; style?: string; ring?: string } = {}) => {
	if (ring) return `:focus, :focus-within {\n\tbox-shadow: ${ring};\n\toutline: none;\n}`;
	if (width || offset || style) {
		const body = [width ? `outline-width: ${width};` : null, style ? `outline-style: ${style};` : null, offset ? `outline-offset: ${offset};` : null]
			.filter(Boolean)
			.join('\n\t');
		return `:focus {\n\t${body}\n}`;
	}
	return '';
};

/**
 * Formensprache der Fink-Basis: Bedienelemente (Button, Badge, Chip, Switch) folgen demselben
 * Radius wie Eingabefelder (--fink-radius-md); Container (Card, Modal, Drawer) bleiben lg.
 */
const finkLook: Record<string, string> = {
	'KOL-BUTTON': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
	.kol-button {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	/* KoliBri 5 zeichnet den runden Fokusring am inneren Text, der Halo liegt aber am <button>: gleicher Radius,
	   sonst schauen eckige Ecken hinter dem Ring hervor. */
	.kol-button__interactive-element {
		border-radius: var(--border-radius);
	}
	.kol-button:focus-visible,
	.kol-button__interactive-element:focus-visible {
		box-shadow: var(--fink-focus-ring);
	}
}`,
	'KOL-CARD': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
	.kol-card {
		border-color: var(--fink-color-mute-variant);
		box-shadow: var(--fink-elevation-1);
	}
}`,
	'KOL-ALERT': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}`,
	'KOL-BADGE': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
	.kol-badge {
		font-weight: var(--fink-font-weight-medium);
	}
}`,
	/*
	 * Chip in Feldform: Die Pill des Chips (sharedOverrides) folgt dem Feld-Radius. Die Switch-Form
	 * kommt token-getrieben aus switchShape() (control.switch-track/-thumb); die Regeln liegen nach
	 * denen aus sharedOverrides, gleiche Spezifität → später gewinnt.
	 */
	'KOL-INPUT-CHECKBOX': `
@layer kol-theme-component {
	.kol-input-checkbox--variant-button .kol-field-control__input {
		border-radius: var(--fink-radius-md) 0 0 var(--fink-radius-md);
	}
	.kol-input-checkbox--variant-button .kol-field-control__label {
		border-radius: 0 var(--fink-radius-md) var(--fink-radius-md) 0;
	}
}
${switchShape()}`,
	'KOL-MODAL': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
}`,
	'KOL-DRAWER': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
}`,
};

export const overrides: Record<string, string> = mergeOverrides(sharedOverrides, finkLook);
