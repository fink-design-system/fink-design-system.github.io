import {
	INPUT_COMPONENTS,
	focusColor,
	forComponents,
	linkStyle,
	mergeOverrides,
	navStates,
	neutralTableHeader,
	sharedOverrides,
	slimInputs,
	switchShape,
	tintedAlert,
} from '@fink-ui/react';

/** Button-Stil für fink-button (.kol-button) und fink-link-button (.kol-link): gleiche Varianten, andere Klassen. */
const buttons = (b: '.kol-button' | '.kol-link') => `
@layer kol-theme-component {
	${b}__text {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-base) var(--fink-motion-easing);
	}
	${b}--secondary,
	${b}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--fink-color-text);
		--text-color: var(--fink-color-text);
	}
}`;

/**
 * Stil-Adaption „Telekom Scale“: Magenta für Primäraktionen, 8 px Radius, fette Button-Beschriftung,
 * Sekundär-Button als Kontur in Textfarbe, blauer Fokusring, neutraler Tabellenkopf, getönte Hinweise.
 * Werte aus src/tokens/themes/telekom.json in src/tokens.
 */
export const telekomOverrides = mergeOverrides(sharedOverrides, forComponents(INPUT_COMPONENTS, slimInputs('var(--fink-radius-md)')), {
	GLOBAL: focusColor,
	'KOL-INPUT-CHECKBOX': switchShape(),
	'KOL-TABLE-STATELESS': neutralTableHeader('var(--color-surface-current)'),
	'KOL-TABLE-STATEFUL': neutralTableHeader('var(--color-surface-current)'),
	'KOL-BUTTON': buttons('.kol-button'),
	'KOL-LINK-BUTTON': buttons('.kol-link'),
	/* Scale-Links sind dauerhaft unterstrichen; visited folgt violet.600 (color.visited). */
	'KOL-LINK': linkStyle('always'),
	/*
	 * Scale-Nav: Hover/Pressed als Magenta-state-fills, dokumentiert mit 0,07/0,21 (hell) bzw.
	 * 0,14/0,27 (dunkel) — je Schattenfarbe über light-dark(color-mix(…), color-mix(…)).
	 */
	'KOL-NAV': navStates(
		'var(--fink-color-primary)',
		'light-dark(color-mix(in srgb, var(--fink-color-primary) 7%, transparent), color-mix(in srgb, var(--fink-color-primary) 14%, transparent))',
		'light-dark(color-mix(in srgb, var(--fink-color-primary) 21%, transparent), color-mix(in srgb, var(--fink-color-primary) 27%, transparent))',
	),
	'KOL-ALERT': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
}
${tintedAlert}`,
	'KOL-CARD': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
	.kol-card {
		border-color: transparent;
		box-shadow: var(--fink-elevation-1);
	}
}`,
	'KOL-BADGE': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-sm);
	}
	.kol-badge {
		font-weight: var(--fink-font-weight-medium);
	}
}`,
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
});
