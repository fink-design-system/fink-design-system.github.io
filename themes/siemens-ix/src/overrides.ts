import type { FinkThemeTools } from '@fink-ui/components';

/** Button-Stil für fink-button (.kol-button) und fink-link-button (.kol-link): gleiche Varianten, andere Klassen. */
const buttons = (b: '.kol-button' | '.kol-link') => `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-sm);
	}
	${b}__text {
		font-weight: var(--fink-font-weight-bold);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${b}--secondary,
	${b}--tertiary {
		--text-background-color: transparent;
		--text-border-color: var(--fink-color-primary);
		--text-color: var(--fink-color-primary);
	}
}`;

/**
 * Stil-Adaption „Siemens iX (Classic)“: dichte Oberfläche für Industrie-Software mit 32 px hohen
 * Bedienelementen (statt KoliBris 44 px; WCAG 2.2 AA verlangt 24 px), 2 px Radius für Buttons und Felder,
 * 4 px für Flächen, Sekundär-Button als Kontur in Primärfarbe, blauer Fokusring, Tabellenkopf auf
 * gedämpfter Fläche. Werte aus src/tokens/themes/siemens-ix.json in src/tokens.
 */
export const siemensIxOverrides = (tools: FinkThemeTools) => {
	const {
		INPUT_COMPONENTS,
		controlHeights,
		focusColor,
		forComponents,
		linkStyle,
		mergeOverrides,
		neutralTableHeader,
		sharedOverrides,
		slimInputs,
		switchShape,
	} = tools;
	return mergeOverrides(sharedOverrides, forComponents(INPUT_COMPONENTS, slimInputs('var(--fink-radius-sm)') + controlHeights('sm')), {
		GLOBAL: `
@layer kol-theme-global {
	:host {
		--a11y-min-size: 2rem;
	}
}
${focusColor}`,
		/* IX: das Theme setzt keine Link-Dekoration — der Browser-Default (unterstrichen) gilt (ix.css, classic-light). */
		'KOL-LINK': linkStyle('always'),
		'KOL-INPUT-CHECKBOX': switchShape(),
		'KOL-TABLE-STATELESS': neutralTableHeader('var(--fink-color-mute)'),
		'KOL-TABLE-STATEFUL': neutralTableHeader('var(--fink-color-mute)'),
		'KOL-BUTTON': buttons('.kol-button') + controlHeights('sm'),
		'KOL-LINK-BUTTON': buttons('.kol-link') + controlHeights('sm'),
		'KOL-CARD': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
	.kol-card {
		border-color: var(--fink-color-mute-variant);
		box-shadow: var(--fink-elevation-1);
	}
}`,
		'KOL-BADGE': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-pill);
	}
}`,
	});
};
