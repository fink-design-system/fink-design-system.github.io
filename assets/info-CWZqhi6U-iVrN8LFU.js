var e=`fink`,t=()=>{let e=globalThis,t=Symbol.for(`fink.themes`),n=e[t]??={defined:new Map,added:new Map};return n.listeners??=new Set,n.usable??=new Set(n.registrar?[]:n.added.keys()),n},n=e=>{t().defined.set(e.info.name,e)},r=e=>t().defined.get(e),i={"color.primary":{cssVar:`--fink-color-primary`,description:`Markenfarbe, Primäraktionen, Fokus`,light:`#3b2fc9`,dark:`#b7b0ff`},"color.primary-variant":{cssVar:`--fink-color-primary-variant`,description:`Hover/aktiv der Markenfarbe`,light:`#2a1f9e`,dark:`#d6d2ff`},"color.secondary":{cssVar:`--fink-color-secondary`,description:`Getönte Fläche zur Markenfarbe`,light:`#e9e7ff`,dark:`#2a2659`},"color.success":{cssVar:`--fink-color-success`,description:`Erfolg, abgeschlossen`,light:`#0b6b4f`,dark:`#6fd6b3`},"color.warning":{cssVar:`--fink-color-warning`,description:`Warnung, Aufmerksamkeit`,light:`#9a4500`,dark:`#ffb27a`},"color.danger":{cssVar:`--fink-color-danger`,description:`Fehler, destruktive Aktion`,light:`#b4232c`,dark:`#ff9aa0`},"color.info":{cssVar:`--fink-color-info`,description:`Neutrale Information`,light:`#0b5cad`,dark:`#8cc4ff`},"color.text":{cssVar:`--fink-color-text`,description:`Fließtext`,light:`#1c1b29`,dark:`#ecebf5`},"color.subtle":{cssVar:`--fink-color-subtle`,description:`Sekundärtext, Hilfetexte`,light:`#5b5970`,dark:`#a9a7bd`},"color.ink":{cssVar:`--fink-color-ink`,description:`Höchster Kontrast`,light:`#000000`,dark:`#ecebf5`},"color.surface":{cssVar:`--fink-color-surface`,description:`Seitenhintergrund (Ebene 0)`,light:`#f7f6fb`,dark:`#121120`},"color.light":{cssVar:`--fink-color-light`,description:`Komponentenfläche (Ebene 1)`,light:`#ffffff`,dark:`#1b1a2c`},"color.overlay":{cssVar:`--fink-color-overlay`,description:`Overlays, Dialoge (Ebene 2)`,light:`#ffffff`,dark:`#24233a`},"color.mute":{cssVar:`--fink-color-mute`,description:`Gedämpfte Fläche`,light:`#efeef6`,dark:`#25243a`},"color.mute-variant":{cssVar:`--fink-color-mute-variant`,description:`Linien, Rahmen`,light:`#c9c7d8`,dark:`#3f3d57`},"color.edge":{cssVar:`--fink-color-edge`,description:`Kante statt Schatten im Dark Mode`,light:`transparent`,dark:`#4b4966`},"color.visited":{cssVar:`--fink-color-visited`,description:`Besuchte Links`,light:`#6a2fb0`,dark:`#d3b4ff`},"color.focus":{cssVar:`--fink-color-focus`,description:`Fokus-Outline-Farbe (--fink-color-focus, über den ungelayerten focusColor-Override). Semantik: color.focus = Outline, focus.color = Ring. Fink nutzt primary-variant; Marken setzen beide Pfade je Original.`,light:`#2a1f9e`,dark:`#d6d2ff`},"color.shadow":{cssVar:`--fink-color-shadow`,description:`Schattenfarbe`,light:`rgb(28 23 80 / 0.14)`,dark:`transparent`},"color.backdrop":{cssVar:`--fink-color-backdrop`,description:`Abdunklung hinter Modals`,light:`rgb(18 17 32 / 0.35)`,dark:`rgb(0 0 0 / 0.6)`},"font.family":{cssVar:`--fink-font-family`,description:``,value:`"Inter", "Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif`},"font.family-mono":{cssVar:`--fink-font-family-mono`,description:``,value:`"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`},"font.size":{cssVar:`--fink-font-size`,description:`Basis-Schriftgröße; wird über --kolibri-font-size an das Default-Theme übergeben`,value:`1rem`},"font.weight-regular":{cssVar:`--fink-font-weight-regular`,description:``,value:`400`},"font.weight-medium":{cssVar:`--fink-font-weight-medium`,description:``,value:`500`},"font.weight-bold":{cssVar:`--fink-font-weight-bold`,description:``,value:`650`},"type-scale.xs":{cssVar:`--fink-type-scale-xs`,description:``,value:`0.75rem`},"type-scale.sm":{cssVar:`--fink-type-scale-sm`,description:``,value:`0.875rem`},"type-scale.md":{cssVar:`--fink-type-scale-md`,description:``,value:`1rem`},"type-scale.lg":{cssVar:`--fink-type-scale-lg`,description:``,value:`1.25rem`},"type-scale.xl":{cssVar:`--fink-type-scale-xl`,description:``,value:`1.5rem`},"type-scale.2xl":{cssVar:`--fink-type-scale-2xl`,description:``,value:`2rem`},"type-scale.3xl":{cssVar:`--fink-type-scale-3xl`,description:``,value:`2.5rem`},"space.1":{cssVar:`--fink-space-1`,description:``,value:`0.25rem`},"space.2":{cssVar:`--fink-space-2`,description:``,value:`0.5rem`},"space.3":{cssVar:`--fink-space-3`,description:``,value:`0.75rem`},"space.4":{cssVar:`--fink-space-4`,description:``,value:`1rem`},"space.5":{cssVar:`--fink-space-5`,description:``,value:`1.5rem`},"space.6":{cssVar:`--fink-space-6`,description:``,value:`2rem`},"space.7":{cssVar:`--fink-space-7`,description:``,value:`3rem`},"space.8":{cssVar:`--fink-space-8`,description:``,value:`4rem`},"space.base":{cssVar:`--fink-space-base`,description:`4px-Raster, an KoliBri --kolibri-spacing übergeben`,value:`0.25rem`},"radius.sm":{cssVar:`--fink-radius-sm`,description:``,value:`6px`},"radius.md":{cssVar:`--fink-radius-md`,description:``,value:`10px`},"radius.lg":{cssVar:`--fink-radius-lg`,description:``,value:`16px`},"radius.pill":{cssVar:`--fink-radius-pill`,description:``,value:`999px`},"border.width":{cssVar:`--fink-border-width`,description:``,value:`1px`},"elevation.1":{cssVar:`--fink-elevation-1`,description:``,value:`0 1px 2px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)`},"elevation.2":{cssVar:`--fink-elevation-2`,description:``,value:`0 4px 12px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)`},"elevation.3":{cssVar:`--fink-elevation-3`,description:``,value:`0 12px 32px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)`},"control.height-sm":{cssVar:`--fink-control-height-sm`,description:`Kompakte Kontrollhöhe (32 px), z. B. Dichte-Varianten`,value:`2rem`},"control.height-md":{cssVar:`--fink-control-height-md`,description:`Kontrollhöhe (44 px) für Button/Input/Switch; per Theme überschreibbar, sobald dokumentierte Maße vorliegen (z. B. Siemens iX 32 px)`,value:`2.75rem`},"control.height-lg":{cssVar:`--fink-control-height-lg`,description:`Große Kontrollhöhe (52 px), z. B. Hero-Aktionen`,value:`3.25rem`},"control.switch-track":{cssVar:`--fink-control-switch-track`,description:`Switch-Track-Radius (Fink-Basis: Feld-Radius); Marken je Original (Dyou/Porsche pill, SIX/Amsterdam eckig)`,value:`var(--fink-radius-md)`},"control.switch-thumb":{cssVar:`--fink-control-switch-thumb`,description:`Switch-Knob-Radius (Fink-Basis: Kreis)`,value:`999px`},"focus.color":{cssVar:`--fink-focus-color`,description:`Fokusring-Farbe (--fink-focus-color, Box-Shadow-Ring der Stil-Adaptionen). Semantik: focus.color = Ring, color.focus = Outline.`,value:`var(--fink-color-primary-variant)`},"motion.duration-fast":{cssVar:`--fink-motion-duration-fast`,description:``,value:`120ms`},"motion.duration-base":{cssVar:`--fink-motion-duration-base`,description:``,value:`200ms`},"motion.easing":{cssVar:`--fink-motion-easing`,description:``,value:`cubic-bezier(0.2, 0, 0, 1)`},"breakpoint.md":{cssVar:`--fink-breakpoint-md`,description:``,value:`768px`},"breakpoint.lg":{cssVar:`--fink-breakpoint-lg`,description:``,value:`1024px`}},a=`/* stylelint-disable fink/no-custom-properties -- Tokens des Themes, nur auf :host (ADR-15) */
:host {
	--fink-color-primary: light-dark(#3b2fc9, #b7b0ff);
	--fink-color-primary-variant: light-dark(#2a1f9e, #d6d2ff);
	--fink-color-secondary: light-dark(#e9e7ff, #2a2659);
	--fink-color-success: light-dark(#0b6b4f, #6fd6b3);
	--fink-color-warning: light-dark(#9a4500, #ffb27a);
	--fink-color-danger: light-dark(#b4232c, #ff9aa0);
	--fink-color-info: light-dark(#0b5cad, #8cc4ff);
	--fink-color-text: light-dark(#1c1b29, #ecebf5);
	--fink-color-subtle: light-dark(#5b5970, #a9a7bd);
	--fink-color-ink: light-dark(#000000, #ecebf5);
	--fink-color-surface: light-dark(#f7f6fb, #121120);
	--fink-color-light: light-dark(#ffffff, #1b1a2c);
	--fink-color-overlay: light-dark(#ffffff, #24233a);
	--fink-color-mute: light-dark(#efeef6, #25243a);
	--fink-color-mute-variant: light-dark(#c9c7d8, #3f3d57);
	--fink-color-edge: light-dark(transparent, #4b4966);
	--fink-color-visited: light-dark(#6a2fb0, #d3b4ff);
	--fink-color-focus: light-dark(#2a1f9e, #d6d2ff);
	--fink-color-shadow: light-dark(rgb(28 23 80 / 0.14), transparent);
	--fink-color-backdrop: light-dark(rgb(18 17 32 / 0.35), rgb(0 0 0 / 0.6));
	--fink-font-family: "Inter", "Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif;
	--fink-font-family-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
	--fink-font-size: 1rem;
	--fink-font-weight-regular: 400;
	--fink-font-weight-medium: 500;
	--fink-font-weight-bold: 650;
	--fink-type-scale-xs: 0.75rem;
	--fink-type-scale-sm: 0.875rem;
	--fink-type-scale-md: 1rem;
	--fink-type-scale-lg: 1.25rem;
	--fink-type-scale-xl: 1.5rem;
	--fink-type-scale-2xl: 2rem;
	--fink-type-scale-3xl: 2.5rem;
	--fink-space-1: 0.25rem;
	--fink-space-2: 0.5rem;
	--fink-space-3: 0.75rem;
	--fink-space-4: 1rem;
	--fink-space-5: 1.5rem;
	--fink-space-6: 2rem;
	--fink-space-7: 3rem;
	--fink-space-8: 4rem;
	--fink-space-base: 0.25rem;
	--fink-radius-sm: 6px;
	--fink-radius-md: 10px;
	--fink-radius-lg: 16px;
	--fink-radius-pill: 999px;
	--fink-border-width: 1px;
	--fink-elevation-1: 0 1px 2px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge);
	--fink-elevation-2: 0 4px 12px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge);
	--fink-elevation-3: 0 12px 32px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge);
	--fink-control-height-sm: 2rem;
	--fink-control-height-md: 2.75rem;
	--fink-control-height-lg: 3.25rem;
	--fink-control-switch-track: var(--fink-radius-md);
	--fink-control-switch-thumb: 999px;
	--fink-focus-color: var(--fink-color-primary-variant);
	--fink-motion-duration-fast: 120ms;
	--fink-motion-duration-base: 200ms;
	--fink-motion-easing: cubic-bezier(0.2, 0, 0, 1);
	--fink-breakpoint-md: 768px;
	--fink-breakpoint-lg: 1024px;
	--kolibri-border-radius: var(--fink-radius-md);
	--kolibri-border-width: var(--fink-border-width);
	--kolibri-font-family: var(--fink-font-family);
	--kolibri-font-size: var(--fink-font-size);
	--kolibri-spacing: var(--fink-space-base);
	--kolibri-color-backdrop: var(--fink-color-backdrop);
	--kolibri-color-danger: var(--fink-color-danger);
	--kolibri-color-edge: var(--fink-color-edge);
	--kolibri-color-ink: var(--fink-color-ink);
	--kolibri-color-light: var(--fink-color-light);
	--kolibri-color-mute: var(--fink-color-mute);
	--kolibri-color-mute-variant: var(--fink-color-mute-variant);
	--kolibri-color-overlay: var(--fink-color-overlay);
	--kolibri-color-primary: var(--fink-color-primary);
	--kolibri-color-primary-variant: var(--fink-color-primary-variant);
	--kolibri-color-secondary: var(--fink-color-secondary);
	--kolibri-color-shadow: var(--fink-color-shadow);
	--kolibri-color-subtle: var(--fink-color-subtle);
	--kolibri-color-success: var(--fink-color-success);
	--kolibri-color-surface: var(--fink-color-surface);
	--kolibri-color-text: var(--fink-color-text);
	--kolibri-color-visited: var(--fink-color-visited);
	--kolibri-color-warning: var(--fink-color-warning);
}`,o={"--kolibri-border-radius":`var(--fink-radius-md)`,"--kolibri-border-width":`var(--fink-border-width)`,"--kolibri-font-family":`var(--fink-font-family)`,"--kolibri-font-size":`var(--fink-font-size)`,"--kolibri-spacing":`var(--fink-space-base)`,"--kolibri-color-backdrop":`var(--fink-color-backdrop)`,"--kolibri-color-danger":`var(--fink-color-danger)`,"--kolibri-color-edge":`var(--fink-color-edge)`,"--kolibri-color-ink":`var(--fink-color-ink)`,"--kolibri-color-light":`var(--fink-color-light)`,"--kolibri-color-mute":`var(--fink-color-mute)`,"--kolibri-color-mute-variant":`var(--fink-color-mute-variant)`,"--kolibri-color-overlay":`var(--fink-color-overlay)`,"--kolibri-color-primary":`var(--fink-color-primary)`,"--kolibri-color-primary-variant":`var(--fink-color-primary-variant)`,"--kolibri-color-secondary":`var(--fink-color-secondary)`,"--kolibri-color-shadow":`var(--fink-color-shadow)`,"--kolibri-color-subtle":`var(--fink-color-subtle)`,"--kolibri-color-success":`var(--fink-color-success)`,"--kolibri-color-surface":`var(--fink-color-surface)`,"--kolibri-color-text":`var(--fink-color-text)`,"--kolibri-color-visited":`var(--fink-color-visited)`,"--kolibri-color-warning":`var(--fink-color-warning)`},s={"FINK-APP-SHELL":`
@layer kol-theme-component {
	:host {
		background: transparent;
		color: var(--fink-color-text);
		font-family: var(--fink-font-family);
	}

	.skip-link {
		border-radius: var(--fink-radius-md);
		background: var(--fink-color-primary);
		color: var(--fink-color-light);
		font-weight: var(--fink-font-weight-medium);
	}

	.header {
		background: var(--fink-color-light);
		border-bottom: var(--fink-border-width) solid var(--fink-color-mute-variant);
	}

	.brand {
		font-size: var(--fink-type-scale-lg);
		font-weight: var(--fink-font-weight-bold);
		letter-spacing: -0.01em;
	}

	.label {
		line-height: 1.2;
	}

	.nav {
		background: var(--fink-color-light);
		border-inline-end: var(--fink-border-width) solid var(--fink-color-mute-variant);
	}

	.main {
		outline: none;
	}

	.footer {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}

	@media (max-width: 959px) {

		.nav {
			box-shadow: var(--fink-elevation-3);
		}

		.backdrop {
			background: var(--fink-color-backdrop);
		}
	}

	@media (max-width: 599px) {

		.brand {
			font-size: var(--fink-type-scale-md);
		}
	}
}`,"FINK-AVATAR-GROUP":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
	}

	.more {
		background: var(--fink-color-mute);
		color: var(--fink-color-text);
		font-size: calc(var(--fink-avatar-size) * 0.36);
		font-weight: var(--fink-font-weight-bold);
	}
}`,"FINK-BACK-TO-TOP":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
	}
}`,"FINK-BAR-CHART":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.chart {
		font-size: var(--fink-type-scale-sm);
	}

	.caption {
		font-size: var(--fink-type-scale-md);
		font-weight: var(--fink-font-weight-bold);
	}

	.label {
		font-weight: var(--fink-font-weight-medium);
	}

	.track {
		border-radius: var(--fink-radius-sm);
		background: var(--fink-color-mute);
	}

	.bar {
		border-radius: var(--fink-radius-sm);
		background: var(--tone);
	}

	.value {
		font-variant-numeric: tabular-nums;
		font-weight: var(--fink-font-weight-bold);
	}
}`,"FINK-BOTTOM-NAV":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
	}

	.bar {
		border-top: var(--fink-border-width) solid var(--fink-color-mute-variant);
		background: var(--fink-color-light);
	}

	.item {
		border: 0;
		background: none;
		color: var(--fink-color-subtle);
		font: inherit;
		font-size: var(--fink-type-scale-xs);
		font-weight: var(--fink-font-weight-medium);
		text-decoration: none;
	}

	.indicator {
		border-radius: var(--fink-radius-pill);
		font-size: 1.25rem;
	}

	.item:hover .indicator {
		background: var(--fink-color-mute);
	}

	.item--active {
		color: var(--fink-color-primary);
		font-weight: var(--fink-font-weight-bold);
	}

	.item--active .indicator {
		background: var(--fink-color-secondary);
	}

	.item:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: -3px;
		border-radius: var(--fink-radius-md);
	}

	.badge {
		border-radius: var(--fink-radius-pill);
		background: var(--fink-color-danger);
		color: var(--fink-color-light);
		font-size: 0.6875rem;
		font-weight: var(--fink-font-weight-bold);
		line-height: 1.125rem;
	}
}`,"FINK-CALENDAR":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.calendar {
		border: var(--fink-border-width) solid var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-lg);
		background: var(--fink-color-light);
	}

	.title {
		font-size: var(--fink-type-scale-md);
		font-weight: var(--fink-font-weight-bold);
	}

	th {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-xs);
		font-weight: var(--fink-font-weight-medium);
	}

	.day {
		border: 0;
		border-radius: 50%;
		background: none;
		color: inherit;
		font: inherit;
		font-variant-numeric: tabular-nums;
	}

	.day:hover {
		background: var(--fink-color-mute);
	}

	.day:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: 1px;
	}

	.day--outside {
		color: var(--fink-color-subtle);
	}

	.day--today {
		box-shadow: inset 0 0 0 2px var(--fink-color-primary);
		font-weight: var(--fink-font-weight-bold);
	}

	.day--selected,
	.day--selected:hover {
		background: var(--fink-color-primary);
		color: var(--fink-color-light);
		font-weight: var(--fink-font-weight-bold);
	}

	.day[aria-disabled='true'] {
		color: var(--fink-color-subtle);
		text-decoration: line-through;
	}

	.day[aria-disabled='true']:hover {
		background: none;
	}

	.day--marked::after,
	.dot {
		border-radius: 50%;
		background: var(--fink-color-success);
	}

	.day--selected.day--marked::after {
		background: var(--fink-color-light);
	}

	.legend {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}
}`,"FINK-CAROUSEL":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.counter {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
		font-variant-numeric: tabular-nums;
	}

	.viewport {
		border-radius: var(--fink-radius-lg);
	}

	.viewport:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: 2px;
	}

	.dot {
		border: 0;
		background: none;
	}

	.dot::before {
		border-radius: var(--fink-radius-pill);
		background: var(--fink-color-mute-variant);
	}

	.dot--active::before {
		background: var(--fink-color-primary);
	}

	.dot:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		border-radius: var(--fink-radius-pill);
	}
}`,"FINK-CODE-BLOCK":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
	}

	.block {
		border-radius: var(--fink-radius-md);
		background: var(--code-bg);
		color: var(--code-fg);
	}

	.bar {
		border-bottom: 1px solid var(--code-line);
	}

	.tab {
		border: 0;
		background: none;
		color: var(--code-muted);
		font: inherit;
		font-size: var(--fink-type-scale-sm);
		font-weight: var(--fink-font-weight-medium);
	}

	.tab:hover {
		color: var(--code-fg);
	}

	.tab--active {
		color: var(--code-fg);
	}

	.tab--active::after {
		border-radius: 2px;
		background: #b7b0ff;
	}

	.filename {
		color: var(--code-muted);
		font-family: var(--fink-font-family-mono);
		font-size: var(--fink-type-scale-xs);
	}

	.tab:focus-visible,
	.pre:focus-visible {
		outline: 2px solid #b7b0ff;
		outline-offset: -2px;
	}

	.pre {
		font-family: var(--fink-font-family-mono);
		font-size: 0.8125rem;
		line-height: 1.65;
	}

	code {
		font: inherit;
	}

	.numbers {
		border-inline-end: 1px solid var(--code-line);
		color: #5f5c80;
	}

	.tok-comment {
		color: #8d8aa8;
		font-style: italic;
	}
	.tok-string {
		color: #a5e3b7;
	}
	.tok-keyword {
		color: #c9a7ff;
	}
	.tok-tag {
		color: #8cc4ff;
	}
	.tok-attr {
		color: #ffd58a;
	}
	.tok-type {
		color: #7fe3e0;
	}
	.tok-number {
		color: #ffab91;
	}
	.tok-function {
		color: #9fb7ff;
	}
}`,"FINK-CONSENT-BANNER":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	:host([_position='fixed']) {
		border-radius: var(--fink-radius-lg);
	}

	.banner {
		border: var(--fink-border-width) solid var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-lg);
		background: var(--fink-color-overlay);
		box-shadow: var(--fink-elevation-3);
	}

	.description {
		color: var(--fink-color-subtle);
		line-height: 1.5;
	}

	.categories {
		border: 0;
		border-radius: var(--fink-radius-md);
		background: var(--fink-color-mute);
	}
}`,"FINK-DIVIDER":`
@layer kol-theme-component {
	:host {
		color: var(--fink-color-subtle);
		font-family: var(--fink-font-family);
		font-size: var(--fink-type-scale-sm);
	}

	.divider::before,
	.divider::after {
		border-top: var(--fink-border-width) solid var(--fink-divider-color);
	}

	.divider--vertical::before,
	.divider--vertical::after {
		border-top: 0;
		border-inline-start: var(--fink-border-width) solid var(--fink-divider-color);
	}
}`,"FINK-EMPTY-STATE":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.empty {
		border: 2px dashed var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-lg);
	}

	.icon {
		border-radius: 50%;
		background: var(--fink-color-secondary);
		color: var(--fink-color-primary);
		font-size: 1.75rem;
	}

	.description {
		color: var(--fink-color-subtle);
		line-height: 1.5;
	}
}`,"FINK-FAB":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
	}
}`,"FINK-FEEDBACK":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.feedback {
		border-radius: var(--fink-radius-lg);
		background: var(--fink-color-mute);
	}

	.question {
		font-weight: var(--fink-font-weight-bold);
	}

	.thanks {
		color: var(--fink-color-success);
		font-weight: var(--fink-font-weight-bold);
	}
}`,"FINK-FILE-UPLOAD":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.label {
		font-weight: var(--fink-font-weight-medium);
	}

	.hint {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}

	.upload--error {
		border-inline-start: 4px solid var(--fink-color-danger);
	}

	.zone {
		border: 2px dashed var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-lg);
		background: var(--fink-color-light);
	}

	.zone--active {
		border-color: var(--fink-color-primary);
		background: var(--fink-color-secondary);
	}

	.zone-icon {
		color: var(--fink-color-primary);
		font-size: 2rem;
	}

	.zone-text {
		color: var(--fink-color-subtle);
	}

	.file {
		border: var(--fink-border-width) solid var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-md);
		background: var(--fink-color-light);
	}

	.file--error {
		border-color: var(--fink-color-danger);
	}

	.file-meta {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}
}`,"FINK-FOOTER":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.footer {
		border-top: 4px solid var(--fink-color-primary);
		background: var(--fink-color-light);
	}

	.heading {
		font-weight: var(--fink-font-weight-bold);
	}

	a {
		color: var(--fink-color-text);
	}

	a:hover {
		color: var(--fink-color-primary);
	}

	a:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: 2px;
		border-radius: 2px;
	}

	.bottom {
		border-top: var(--fink-border-width) solid var(--fink-color-mute-variant);
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}

	.legal a {
		color: var(--fink-color-subtle);
	}
}`,"FINK-IMAGE-LIST":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.open {
		border: 0;
		border-radius: var(--fink-radius-md);
		background: none;
		color: inherit;
		font: inherit;
	}

	.open:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: -3px;
	}

	.figure {
		border-radius: var(--fink-radius-md);
		background: var(--fink-color-mute);
	}

	.caption {
		background: linear-gradient(rgb(0 0 0 / 0.55), rgb(0 0 0 / 0.82));
		color: #fff;
	}

	.title {
		font-weight: var(--fink-font-weight-bold);
	}

	.subtitle {
		font-size: var(--fink-type-scale-sm);
	}

	.counter {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}
}`,"FINK-INFINITE-SCROLL":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.end {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}
}`,"FINK-KBD":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family-mono);
		font-size: 0.8125em;
		color: var(--fink-color-text);
	}

	.combo {
		font: inherit;
	}

	.key {
		border: var(--fink-border-width) solid var(--fink-color-mute-variant);
		border-bottom-width: 2px;
		border-radius: var(--fink-radius-sm);
		background: var(--fink-color-light);
		font: inherit;
		line-height: 1.4;
		box-shadow: 0 1px 0 var(--fink-color-mute-variant);
	}

	.plus {
		color: var(--fink-color-subtle);
	}
}`,"FINK-LIST":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.list--dividers .row + .row {
		border-top: var(--fink-border-width) solid var(--fink-color-mute-variant);
	}

	.item {
		border: 0;
		border-radius: var(--fink-radius-md);
		background: none;
		color: inherit;
		font: inherit;
		text-decoration: none;
	}

	.list--dividers .item {
		border-radius: 0;
	}

	.item--interactive:hover {
		background: var(--fink-color-mute);
	}

	.item--interactive:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: -3px;
	}

	.item--selected,
	.item--selected:hover {
		background: var(--fink-color-secondary);
		color: var(--fink-color-primary);
	}

	.item--selected .label {
		font-weight: var(--fink-font-weight-bold);
	}

	.lead--icon {
		border-radius: var(--fink-radius-md);
		background: var(--fink-color-secondary);
		color: var(--fink-color-primary);
		font-size: 1.25rem;
	}

	.list--dense .lead--icon {
		background: none;
	}

	.label {
		font-weight: var(--fink-font-weight-medium);
	}
	.description {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}

	.item--selected .description {
		color: inherit;
	}

	.meta {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
		font-variant-numeric: tabular-nums;
	}

	.badge {
		border-radius: var(--fink-radius-pill);
		background: var(--fink-color-primary);
		color: var(--fink-color-light);
		font-size: var(--fink-type-scale-xs);
		font-weight: var(--fink-font-weight-bold);
	}
}`,"FINK-LOGO":`
@layer kol-theme-component {
	.logo-badge {
		border-radius: var(--fink-radius-md);
		background: var(--fink-color-primary);
		color: var(--fink-color-light);
	}

	.logo-word {
		font-family: var(--fink-font-family);
		font-size: 1.6em;
		font-weight: var(--fink-font-weight-bold);
		letter-spacing: -0.03em;
		line-height: 1;
	}

	.logo-subtitle {
		font-size: 0.45em;
		font-weight: var(--fink-font-weight-medium);
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--fink-color-subtle);
	}
}`,"FINK-MENU":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.menu {
		border: var(--fink-border-width) solid var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-md);
		background: var(--fink-color-overlay);
		box-shadow: var(--fink-elevation-2);
	}

	.item {
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
	}

	.item:hover,
	.item:focus-visible {
		background: var(--fink-color-mute);
	}

	.item:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: -3px;
	}

	.item--danger {
		color: var(--fink-color-danger);
	}

	.icon {
		color: var(--fink-color-subtle);
	}

	.item--danger .icon {
		color: inherit;
	}

	.description {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-xs);
	}

	.shortcut {
		color: var(--fink-color-subtle);
		font-family: var(--fink-font-family-mono);
		font-size: var(--fink-type-scale-xs);
	}

	.divider {
		border-top: var(--fink-border-width) solid var(--fink-color-mute-variant);
	}

	.heading {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-xs);
		font-weight: var(--fink-font-weight-bold);
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
}`,"FINK-OTP-INPUT":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.otp {
		border: 0;
	}

	.legend {
		font-weight: var(--fink-font-weight-medium);
	}

	.hint {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}
	.cell {
		border: 2px solid var(--fink-color-subtle);
		border-radius: var(--fink-radius-md);
		background: var(--fink-color-light);
		color: inherit;
		font-family: var(--fink-font-family-mono);
		font-size: var(--fink-type-scale-xl);
		font-weight: var(--fink-font-weight-bold);
		caret-color: var(--fink-color-primary);
	}

	.cell:focus-visible {
		border-color: var(--fink-color-primary);
		outline: none;
		box-shadow: 0 0 0 3px color-mix(in srgb, var(--fink-color-primary) 30%, transparent);
	}

	.otp--error .cell {
		border-color: var(--fink-color-danger);
	}
}`,"FINK-PAGE-HEADER":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.breadcrumb {
		font-size: var(--fink-type-scale-sm);
	}

	.description {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-md);
		line-height: 1.5;
	}
}`,"FINK-PANEL":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.description {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}

	.footer {
		border-top: var(--fink-border-width) solid var(--fink-color-mute-variant);
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}
}`,"FINK-POPCONFIRM":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.confirm {
		border: var(--fink-border-width) solid var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-md);
		background: var(--fink-color-overlay);
		box-shadow: var(--fink-elevation-2);
	}

	.question {
		font-weight: var(--fink-font-weight-bold);
	}

	.description {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}
}`,"FINK-RANGE-SLIDER":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.range {
		border: 0;
	}

	.legend {
		font-weight: var(--fink-font-weight-medium);
	}

	.readout {
		color: var(--fink-color-primary);
		font-weight: var(--fink-font-weight-bold);
		font-variant-numeric: tabular-nums;
	}

	.track::before,
	.fill {
		border-radius: var(--fink-radius-pill);
	}

	.track::before {
		background: var(--fink-color-mute-variant);
	}

	.fill {
		background: var(--fink-color-primary);
	}
	.thumb {
		background: none;
	}

	.thumb::-webkit-slider-thumb {
		border: 3px solid var(--fink-color-primary);
		border-radius: 50%;
		background: var(--fink-color-light);
		box-shadow: var(--fink-elevation-1);
	}

	.thumb::-moz-range-thumb {
		border: 3px solid var(--fink-color-primary);
		border-radius: 50%;
		background: var(--fink-color-light);
	}

	.thumb:focus-visible {
		outline: none;
	}

	.thumb:focus-visible::-webkit-slider-thumb {
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--fink-color-primary) 35%, transparent);
	}

	.thumb:focus-visible::-moz-range-thumb {
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--fink-color-primary) 35%, transparent);
	}

	.scale {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-xs);
	}

	.hint {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}
}`,"FINK-RATING":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.rating {
		border: 0;
	}

	.legend {
		font-weight: var(--fink-font-weight-medium);
	}

	.star {
		border-radius: var(--fink-radius-md);
		color: var(--fink-color-mute-variant);
		font-size: 1.5rem;
	}

	.rating--readonly .star {
		font-size: 1.125rem;
	}

	.star--on {
		color: var(--fink-color-warning);
	}

	.star:has(input:focus-visible) {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: 1px;
	}

	.value {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
		font-variant-numeric: tabular-nums;
	}
}`,"FINK-RESULT":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.icon {
		border-radius: 50%;
		background: color-mix(in srgb, var(--tone) 14%, var(--fink-color-light));
		color: var(--tone);
		font-size: 2.25rem;
	}
	.result--success .panel {
		border-radius: var(--fink-radius-lg);
		background: var(--tone);
		color: var(--fink-color-light);
	}

	.result--success .icon {
		background: color-mix(in srgb, var(--fink-color-light) 20%, transparent);
		color: var(--fink-color-light);
	}

	.reference {
		font-size: var(--fink-type-scale-lg);
	}

	.reference strong {
		font-size: var(--fink-type-scale-xl);
		letter-spacing: 0.02em;
	}

	.description {
		color: var(--fink-color-subtle);
		line-height: 1.55;
	}
}`,"FINK-SEGMENTED":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.legend {
		font-weight: var(--fink-font-weight-medium);
	}
	.segments {
		border: var(--fink-border-width) solid var(--fink-color-subtle);
		border-radius: 1.375rem;
	}

	.segment {
		border: 0;
		border-inline-start: var(--fink-border-width) solid var(--fink-color-subtle);
		background: var(--fink-color-light);
		color: var(--fink-color-text);
		font: inherit;
		font-size: var(--fink-type-scale-sm);
		font-weight: var(--fink-font-weight-medium);
	}

	.segment:first-child {
		border-inline-start: 0;
	}

	.segment:hover {
		background: var(--fink-color-mute);
	}

	.segment--checked,
	.segment--checked:hover {
		background: var(--fink-color-secondary);
		color: var(--fink-color-primary);
	}

	.segment:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: -3px;
	}
}`,"FINK-SELECTION-BAR":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
	}

	.bar {
		border: var(--fink-border-width) solid color-mix(in srgb, var(--fink-color-primary) 30%, transparent);
		border-radius: var(--fink-radius-lg);
		background: var(--fink-color-secondary);
		color: var(--fink-color-text);
	}

	.count {
		color: var(--fink-color-primary);
	}
}`,"FINK-SKELETON":`
@layer kol-theme-component {

	.bone {
		border-radius: var(--fink-radius-sm);
		background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--fink-color-light) 60%, transparent) 50%, transparent 100%)
			var(--fink-color-mute);
		background-size: 200% 100%;
	}

	.bone--rect {
		border-radius: var(--fink-radius-md);
	}

	.bone--circle {
		border-radius: 50%;
	}
}`,"FINK-SPARKLINE":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
	}

	.spark {
		color: var(--tone);
	}

	.line {
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.area {
		fill: color-mix(in srgb, currentColor 16%, transparent);
		stroke: none;
	}

	.bar {
		fill: currentColor;
	}

	.value {
		color: var(--fink-color-text);
		font-size: var(--fink-type-scale-sm);
		font-weight: var(--fink-font-weight-bold);
		font-variant-numeric: tabular-nums;
	}
}`,"FINK-SPLITTER":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.splitter {
		border: var(--fink-border-width) solid var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-lg);
		background: var(--fink-color-light);
	}

	.handle {
		background: var(--fink-color-mute);
	}

	.handle:hover,
	.splitter--dragging .handle {
		background: var(--fink-color-secondary);
	}

	.handle:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: -3px;
	}

	.grip {
		border-radius: var(--fink-radius-pill);
		background: var(--fink-color-subtle);
	}
	@container (max-width: 34rem) {

		.pane + .pane {
			border-top: var(--fink-border-width) solid var(--fink-color-mute-variant);
		}
	}
}`,"FINK-STAT-CARD":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.card {
		border: var(--fink-border-width) solid var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-lg);
		background: var(--fink-color-light);
		box-shadow: var(--fink-elevation-1);
	}

	.label {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
		font-weight: var(--fink-font-weight-medium);
	}

	.icon {
		border-radius: var(--fink-radius-md);
		font-size: 1.25rem;
	}

	.tone--brand {
		background: var(--fink-color-secondary);
		color: var(--fink-color-primary);
	}
	.tone--info {
		background: color-mix(in srgb, var(--fink-color-info) 14%, transparent);
		color: var(--fink-color-info);
	}
	.tone--success {
		background: color-mix(in srgb, var(--fink-color-success) 14%, transparent);
		color: var(--fink-color-success);
	}
	.tone--warning {
		background: color-mix(in srgb, var(--fink-color-warning) 14%, transparent);
		color: var(--fink-color-warning);
	}
	.tone--danger {
		background: color-mix(in srgb, var(--fink-color-danger) 14%, transparent);
		color: var(--fink-color-danger);
	}
	.tone--neutral {
		background: var(--fink-color-mute);
		color: var(--fink-color-subtle);
	}

	.value {
		font-size: var(--fink-type-scale-2xl);
		font-weight: var(--fink-font-weight-bold);
		font-variant-numeric: tabular-nums;
		letter-spacing: -0.02em;
		line-height: 1.1;
	}

	.trend {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
		font-weight: var(--fink-font-weight-medium);
	}

	.trend--good {
		color: var(--fink-color-success);
	}
	.trend--bad {
		color: var(--fink-color-danger);
	}

	.trend-label {
		color: var(--fink-color-subtle);
		font-weight: var(--fink-font-weight-regular);
	}

	@container (max-width: 15rem) {

		.icon {
			font-size: 1rem;
		}

		.value {
			font-size: var(--fink-type-scale-xl);
		}
	}
}`,"FINK-STEPPER":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.step:not(:last-child)::after {
		border-radius: 1px;
		background: var(--fink-color-mute-variant);
	}

	.step--done:not(:last-child)::after {
		background: var(--fink-color-primary);
	}

	.step-inner,
	.step-button {
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
	}

	.step-button {
		border-radius: var(--fink-radius-md);
	}

	.step-button:hover .label {
		text-decoration: underline;
	}

	.step-button:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: 2px;
	}

	.marker {
		border: 2px solid var(--fink-color-mute-variant);
		border-radius: 50%;
		background: var(--fink-color-light);
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
		font-weight: var(--fink-font-weight-bold);
	}

	.step--current .marker {
		border-color: var(--fink-color-primary);
		color: var(--fink-color-primary);
		box-shadow: 0 0 0 4px var(--fink-color-secondary);
	}

	.step--done .marker {
		border-color: var(--fink-color-primary);
		background: var(--fink-color-primary);
		color: var(--fink-color-light);
	}

	.label {
		font-size: var(--fink-type-scale-sm);
		font-weight: var(--fink-font-weight-medium);
	}

	.step--todo .label {
		color: var(--fink-color-subtle);
	}
}`,"FINK-SUMMARY-LIST":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.row {
		border-bottom: var(--fink-border-width) solid var(--fink-color-mute-variant);
	}

	.list--plain .row {
		border-bottom: 0;
	}

	.key {
		color: var(--fink-color-subtle);
		font-weight: var(--fink-font-weight-medium);
	}

	.link {
		border: 0;
		background: none;
		color: var(--fink-color-primary);
		font: inherit;
		text-decoration: underline;
	}

	.link:hover {
		text-decoration-thickness: 2px;
	}

	.link:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: 2px;
		border-radius: 2px;
	}
}`,"FINK-TAG-INPUT":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}
}`,"FINK-TASK-LIST":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.bar {
		border-radius: var(--fink-radius-pill);
		background: var(--fink-color-mute);
	}

	.bar-fill {
		border-radius: inherit;
		background: var(--fink-color-success);
	}

	.tasks {
		border-top: var(--fink-border-width) solid var(--fink-color-mute-variant);
	}

	.task {
		border-bottom: var(--fink-border-width) solid var(--fink-color-mute-variant);
	}

	.hint {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}

	.task--blocked .label {
		color: var(--fink-color-subtle);
	}
}`,"FINK-TIMELINE":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.item:not(:last-child)::before {
		background: var(--fink-color-mute-variant);
	}

	.marker {
		border-radius: 50%;
		background: color-mix(in srgb, var(--tone) 14%, var(--fink-color-light));
		color: var(--tone);
	}

	.dot {
		border-radius: 50%;
		background: currentColor;
	}

	.title {
		font-weight: var(--fink-font-weight-medium);
	}

	.date {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}

	.description {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}
}`,"FINK-TOC":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
		font-size: var(--fink-type-scale-sm);
	}

	.title {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-xs);
		font-weight: var(--fink-font-weight-bold);
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.items {
		border-inline-start: 2px solid var(--fink-color-mute-variant);
	}

	.link {
		border-inline-start: 2px solid transparent;
		color: var(--fink-color-subtle);
		text-decoration: none;
		line-height: 1.4;
	}

	.link:hover {
		color: var(--fink-color-text);
		text-decoration: underline;
	}

	.link--active {
		border-inline-start-color: var(--fink-color-primary);
		color: var(--fink-color-primary);
		font-weight: var(--fink-font-weight-bold);
	}

	.link:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: -1px;
		border-radius: var(--fink-radius-sm);
	}
}`,"FINK-TOUR":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}
	.spotlight {
		border-radius: var(--fink-radius-md);
		box-shadow:
			0 0 0 3px var(--fink-color-primary),
			0 0 0 9999px var(--fink-color-backdrop);
	}

	.backdrop {
		background: var(--fink-color-backdrop);
	}

	.card {
		border: var(--fink-border-width) solid var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-lg);
		background: var(--fink-color-overlay);
		box-shadow: var(--fink-elevation-3);
		outline: none;
	}

	.card:focus-visible {
		box-shadow:
			var(--fink-elevation-3),
			0 0 0 3px var(--fink-color-primary);
	}

	.progress {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-xs);
		font-weight: var(--fink-font-weight-bold);
		letter-spacing: 0.03em;
		text-transform: uppercase;
	}

	.title {
		font-size: var(--fink-type-scale-lg);
	}

	.text {
		color: var(--fink-color-subtle);
		line-height: 1.5;
	}

	.dot {
		border-radius: var(--fink-radius-pill);
		background: var(--fink-color-mute-variant);
	}

	.dot--active {
		background: var(--fink-color-primary);
	}
}`,"FINK-TRANSFER-LIST":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.side {
		border: var(--fink-border-width) solid var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-lg);
		background: var(--fink-color-light);
	}

	.side-head {
		border-bottom: var(--fink-border-width) solid var(--fink-color-mute-variant);
		background: var(--fink-color-mute);
	}

	.side-title {
		font-size: var(--fink-type-scale-md);
	}

	.count {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-xs);
		font-variant-numeric: tabular-nums;
	}

	.item {
		border-radius: var(--fink-radius-md);
	}

	.item:hover {
		background: var(--fink-color-mute);
	}

	.item--checked {
		background: var(--fink-color-secondary);
	}

	input[type='checkbox'] {
		accent-color: var(--fink-color-primary);
	}

	input[type='checkbox']:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: 2px;
	}

	.description {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}

	.empty {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}
}`,"FINK-VIRTUAL-LIST":`
@layer kol-theme-component {
	:host {
		font-family: var(--fink-font-family);
		color: var(--fink-color-text);
	}

	.viewport {
		border: var(--fink-border-width) solid var(--fink-color-mute-variant);
		border-radius: var(--fink-radius-lg);
		background: var(--fink-color-light);
	}

	.viewport:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: 2px;
	}

	.row {
		border-bottom: var(--fink-border-width) solid var(--fink-color-mute-variant);
	}

	.item {
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
	}

	.item:hover {
		background: var(--fink-color-mute);
	}

	.item:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: -3px;
	}

	.label {
		font-weight: var(--fink-font-weight-medium);
	}

	.description,
	.meta {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-sm);
	}

	.meta {
		font-variant-numeric: tabular-nums;
	}

	.footer {
		color: var(--fink-color-subtle);
		font-size: var(--fink-type-scale-xs);
	}
}`},c={"FINK-AVATAR-GROUP":`
@layer kol-theme-component {
	.avatar {
		width: var(--fink-avatar-size);
		height: var(--fink-avatar-size);
		margin-inline-start: calc(var(--fink-avatar-size) * -0.2);
		border-radius: 50%;
		box-shadow: 0 0 0 2px var(--kol-surface, var(--fink-color-light));
	}
}`,"FINK-BACK-TO-TOP":`
@layer kol-theme-component {
	.button {
		/* Schwebt über beliebigem Seiteninhalt und braucht deshalb in jedem Theme eine opake Fläche —
	   auch dort, wo die Sekundär-Variante als reine Kontur ohne Fläche kommt (Marken-Themes). Die
	   Fläche liegt auf dem Host hinter der Schaltfläche; Rahmen und Label-Farbe bleiben beim Theme. */
		background-color: var(--fink-color-surface);
		border-radius: var(--fink-radius-md);
		box-shadow: var(--fink-elevation-2);
	}
}`,"FINK-CODE-BLOCK":`
@layer kol-theme-component {
	.copy {
		flex: none;
		margin-inline-start: auto;
		/* fink-button liest seine Farben aus den KoliBri-Hooks; auf der dunklen Codefläche hell. */
		--kolibri-color-primary: #b7b0ff;
		--kolibri-color-primary-variant: #d6d2ff;
		--kolibri-color-light: var(--code-bg);
		--kolibri-color-text: var(--code-fg);
		color-scheme: dark;
	}
}`,"FINK-CONSENT-BANNER":`
@layer kol-theme-component {
	.heading {
		margin: 0 0 var(--fink-space-2);
		font-size: var(--fink-type-scale-lg);
	}
}`,"FINK-EMPTY-STATE":`
@layer kol-theme-component {
	.heading {
		font-size: var(--fink-type-scale-lg);
	}
}`,"FINK-FAB":`
@layer kol-theme-component {
	/* fink-button übernimmt Radius und Schrift über seine Hooks; Größe und Schatten liefert der FAB. */
	.main {
		--border-radius: var(--fink-radius-lg);
		border-radius: var(--fink-radius-lg);
		box-shadow: var(--fink-elevation-3);
		font-size: 1.25rem;
		transition: transform var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}

	.fab--extended .main {
		font-size: var(--fink-type-scale-md);
	}

	.fab--open .main {
		transform: rotate(0deg);
	}

	.action {
		--border-radius: var(--fink-radius-pill);
		border-radius: var(--fink-radius-pill);
		box-shadow: var(--fink-elevation-2);
	}

	@media (prefers-reduced-motion: reduce) {
		.actions,
		.main {
			animation: none;
			transition: none;
		}
	}
}`,"FINK-FILE-UPLOAD":`
@layer kol-theme-component {
	/* fink-input-file bringt Rahmen, Schaltfläche und Fokus selbst mit; hier nur die Breite in der Zone. */
	.pick {
		flex: 1 1 18rem;
		min-width: 0;
		max-width: 28rem;
		text-align: start;
	}

	.file-remove:focus-visible {
		outline: 3px solid var(--fink-color-primary);
		outline-offset: 2px;
	}

	@container (max-width: 30rem) {
		.pick {
			flex-basis: 100%;
			max-width: none;
		}
	}

	.file-remove {
		display: inline-grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 0;
		border-radius: var(--fink-radius-md);
		background: transparent;
		color: var(--fink-color-subtle);
		cursor: pointer;
	}

	.file-remove:hover {
		background: var(--fink-color-mute);
		color: var(--fink-color-danger);
	}
	.error {
		display: flex;
		align-items: center;
		gap: var(--fink-space-2);
		color: var(--fink-color-danger);
		font-weight: var(--fink-font-weight-bold);
	}

	.file-icon {
		color: var(--fink-color-primary);
	}

	.file--error .file-icon,
	.file--error .file-meta {
		color: var(--fink-color-danger);
	}
}`,"FINK-IMAGE-LIST":`
@layer kol-theme-component {
	.image {
		display: block;
		width: 100%;
		height: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		transition: transform var(--fink-motion-duration-base) var(--fink-motion-easing);
	}

	.grid--masonry .image {
		aspect-ratio: auto;
	}

	.grid--quilted .image {
		aspect-ratio: auto;
	}

	@media (hover: hover) {
		.open:hover .image {
			transform: scale(1.03);
		}
	}

	.large {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: min(70vh, 40rem);
		border-radius: var(--fink-radius-md);
		background: transparent;
		overflow: clip;
	}

	@media (prefers-reduced-motion: reduce) {
		.image {
			transition: none;
		}
	}
}`,"FINK-LIST":`
@layer kol-theme-component {
	.lead {
		flex: none;
	}

	.lead--avatar {
		width: 2.5rem;
	}

	.list--dense .lead--avatar {
		width: 2rem;
	}

	.check {
		flex: none;
	}
}`,"FINK-PAGE-HEADER":`
@layer kol-theme-component {
	.heading {
		font-size: var(--fink-type-scale-2xl);
		letter-spacing: -0.02em;
	}
}`,"FINK-POPCONFIRM":`
@layer kol-theme-component {
	.icon {
		flex: none;
		color: var(--fink-color-warning);
	}
}`,"FINK-RESULT":`
@layer kol-theme-component {
	.heading {
		font-size: var(--fink-type-scale-2xl);
		letter-spacing: -0.02em;
	}

	.result--success .heading {
		color: var(--fink-color-light);
	}
}`},l=`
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
}`,u=`
@layer kol-theme-component {
	:host {
		background: transparent;
	}
}`,d=`
@layer kol-theme-component {
	.kol-kolibri[fill='rgb(0,60,120)'],
	.kol-kolibri__text[fill='rgb(0,60,120)'] {
		fill: light-dark(rgb(0, 60, 120), #6fa8dc);
	}
}`,f=`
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
}`,p={GLOBAL:`${u}
${f}`,"KOL-NAV":u,"KOL-KOLIBRI":d},m=(...e)=>{let t={};for(let n of e)for(let[e,r]of Object.entries(n))t[e]=t[e]?`${t[e]}\n${r}`:r;return t},h={GLOBAL:`
@layer kol-theme-global {
	:host {
		--fink-focus-ring: 0 0 0 3px color-mix(in srgb, var(--fink-focus-color) 35%, transparent);
	}
}
${u}
${f}`,"KOL-NAV":u,"KOL-KOLIBRI":d,"KOL-INPUT-CHECKBOX":`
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
}`,"KOL-INPUT-FILE":`
@layer kol-theme-component {
	.kol-input-container__filename {
		min-width: 0;
		overflow: visible;
		white-space: normal;
		text-overflow: clip;
		overflow-wrap: anywhere;
	}
}`,"KOL-DRAWER":`
@layer kol-theme-component {
	.kol-span,
	.kol-span__label {
		color: var(--fink-color-text) !important;
		opacity: 1 !important;
	}
}`,"KOL-TABLE-STATELESS":l,"KOL-TABLE-STATEFUL":l,"KOL-COMBOBOX":`
@layer kol-theme-component {
	.kol-custom-suggestions-options-group {
		max-width: 100%;
	}
}`},g=`
:focus,
:focus *,
:focus-within {
	outline-color: var(--fink-color-focus);
}`,_=e=>`
@layer kol-theme-component {
	.kol-table__cell {
		border-color: var(--fink-color-mute-variant);
	}
	.kol-table__cell--header {
		color: var(--fink-color-text);
		background-color: ${e};
		font-weight: var(--fink-font-weight-bold);
		border-color: var(--fink-color-text);
	}
}`,v=`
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
}`,y=e=>`
@layer kol-theme-component {
	.kol-input-container {
		border-width: var(--fink-border-width);
		border-radius: ${e};
	}
}`,b=[`KOL-INPUT-COLOR`,`KOL-INPUT-DATE`,`KOL-INPUT-EMAIL`,`KOL-INPUT-FILE`,`KOL-INPUT-NUMBER`,`KOL-INPUT-PASSWORD`,`KOL-INPUT-TEXT`,`KOL-SELECT`,`KOL-SINGLE-SELECT`,`KOL-COMBOBOX`,`KOL-TEXTAREA`],x=(e,t)=>Object.fromEntries(e.map(e=>[e,t])),S=()=>`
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
}`,C=(e=`md`)=>`
@layer kol-theme-component {
	.kol-input {
		height: var(--fink-control-height-${e});
	}
	.kol-button__interactive-element {
		min-height: var(--fink-control-height-${e});
	}
}`,w=(e,t)=>`
@layer kol-theme-component {
	${e===`always`?`.kol-link__interactive-element .kol-span__label {
		text-decoration-line: underline;${t?`\n\t\ttext-decoration-thickness: ${t};`:``}
	}`:`.kol-link__interactive-element .kol-span__label {
		text-decoration-line: none;
	}
	.kol-link__interactive-element:hover:not([aria-disabled], [disabled]) .kol-span__label,
	.kol-link__interactive-element:focus-visible:not([aria-disabled], [disabled]) .kol-span__label {
		text-decoration-line: underline;${t?`\n\t\ttext-decoration-thickness: ${t};`:``}
	}`}
}`,T=(e,t,n)=>`
@layer kol-theme-component {
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-link__interactive-element,
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-button__interactive-element {
		border-left-color: ${e};
	}
	${t?`\n\t.kol-nav__entry-wrapper:hover {\n\t\tbackground-color: ${t};\n\t}`:``}
	${n?`\n\t.kol-nav__entry-wrapper:active {\n\t\tbackground-color: ${n};\n\t}`:``}
}`,E=({width:e,offset:t,style:n,ring:r}={})=>r?`:focus, :focus-within {\n\tbox-shadow: ${r};\n\toutline: none;\n}`:e||t||n?`:focus {\n\t${[e?`outline-width: ${e};`:null,n?`outline-style: ${n};`:null,t?`outline-offset: ${t};`:null].filter(Boolean).join(`
	`)}\n}`:``,D={"KOL-BUTTON":`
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
}`,"KOL-CARD":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
	.kol-card {
		border-color: var(--fink-color-mute-variant);
		box-shadow: var(--fink-elevation-1);
	}
}`,"KOL-ALERT":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}`,"KOL-BADGE":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
	.kol-badge {
		font-weight: var(--fink-font-weight-medium);
	}
}`,"KOL-INPUT-CHECKBOX":`
@layer kol-theme-component {
	.kol-input-checkbox--variant-button .kol-field-control__input {
		border-radius: var(--fink-radius-md) 0 0 var(--fink-radius-md);
	}
	.kol-input-checkbox--variant-button .kol-field-control__label {
		border-radius: 0 var(--fink-radius-md) var(--fink-radius-md) 0;
	}
}
${S()}`,"KOL-MODAL":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
}`,"KOL-DRAWER":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
	/* KoliBri 5.0.0-rc.0 setzt die Drawer-Karte hart auf Schwarz auf Weiß; im Dunkelschema wäre der Text unlesbar.
	   Im hellen Schema bleibt es bei Schwarz, damit die Visual-Snapshots stabil bleiben (WCAG 1.4.3). */
	.kol-drawer__wrapper .kol-card {
		color: light-dark(black, var(--fink-color-text));
	}
}`},O=m(s,c),k=m(O,h,D),A=[{name:e,label:`Fink`,description:``,source:``,brand:!1}],j=e=>e===`fink`?i:void 0,M=e=>[...Object.values(e).map(e=>[e.cssVar,e.light===void 0?e.value:`light-dark(${e.light}, ${e.dark})`]),...Object.entries(o)].map(([e,t])=>`\t${e}: ${t};`).join(`
`),N={defineFinkTheme:t=>{let{name:i,label:a,tokens:o={},overrides:s={},description:c=``,source:l=``,brand:u=!1}=t;if(!/^[a-z][a-z0-9-]*$/.test(i))throw Error(`defineFinkTheme: ungültiger Name „${i}“ (Kleinbuchstaben, Ziffern, Bindestriche).`);if(A.some(e=>e.name===i))throw Error(`defineFinkTheme: „${i}“ ist ein eingebautes Theme.`);if(t.base!==void 0&&t.extends!==void 0&&t.extends!==`fink`)throw Error(`defineFinkTheme: Theme „${i}“ kann nicht zugleich „${t.extends}“ erweitern und eine eigene Grundlage (base) haben.`);let d=t.base===void 0?t.extends??`fink`:e,f=r(d),p=j(d)??f?.tokens;if(!p)throw Error(`defineFinkTheme: Theme „${i}“ erweitert unbekanntes Theme „${d}“.`);let m=t.base??f?.base??`fink`,h=t.base===void 0||t.base===`fink`?d:void 0,g=structuredClone(p);for(let[e,t]of Object.entries(o))for(let[n,r]of Object.entries(t)){let t=`${e}.${n}`,a=g[t];if(!a)throw Error(`defineFinkTheme: Theme „${i}“ setzt unbekanntes Token ${t}.`);let{cssVar:o,description:s}=a;g[t]=typeof r==`string`?{cssVar:o,description:s,value:r}:`light`in r?{cssVar:o,description:s,light:r.light,dark:r.dark}:{cssVar:o,description:s,value:r.value}}let _={info:{name:i,label:a,description:c,source:l,brand:u,...h===void 0?{}:{extends:h},custom:!0},css:`/* stylelint-disable fink/no-custom-properties -- Tokens des Themes, nur auf :host (ADR-15) */\n:host {\n${M(g)}\n}`,tokens:g,overrides:s,base:m};return n(_),_},controlHeights:C,focusColor:g,focusForm:E,forComponents:x,hostOverrides:p,INPUT_COMPONENTS:b,linkStyle:w,mergeOverrides:m,navStates:T,neutralTableHeader:_,sharedOverrides:h,slimInputs:y,switchShape:S,tintedAlert:v};export{x as a,m as c,i as d,e as f,O as i,k as l,N as n,a as o,r as p,b as r,d as s,A as t,f as u};