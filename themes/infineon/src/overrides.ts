import type { FinkThemeTools } from '@fink-ui/components';

/** Buttons: Semibold (600) wie über das Vorbild definiert, Sekundär/Normal als Kontur in Primary. */
const buttons = (b: '.kol-button' | '.kol-link') => `
@layer kol-theme-component {
	${b}__text {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${b}--secondary,
	${b}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--fink-color-primary);
		--text-color: var(--fink-color-primary);
	}
}`;

/**
 * Stil-Adaption „Infineon Design System“: Ocean-Palette als Primärfarbe, 8 px Radien für
 * Bedienelemente, 16 px für Karten, weiche 4/16-Schatten (ifxShadow100). Werte aus
 * src/tokens/themes/infineon.json in src/tokens (Quelle: @infineon/design-system-tokens);
 * Source Sans 3 ist frei verfügbar und bleibt erhalten.
 */
export const infineonOverrides = (tools: FinkThemeTools) => {
	const { INPUT_COMPONENTS, focusColor, forComponents, linkStyle, mergeOverrides, neutralTableHeader, sharedOverrides, slimInputs, switchShape, tintedAlert } =
		tools;
	return mergeOverrides(sharedOverrides, forComponents(INPUT_COMPONENTS, slimInputs('var(--fink-radius-md)')), {
		GLOBAL: focusColor,

		/*
		 * ifx-links sind standardmäßig nicht unterstrichen und unterstreichen bei Hover/Fokus
		 * (per CDN gemessen: text-decoration-line none → underline bei :hover).
		 */
		'KOL-LINK': linkStyle('hover'),
		'KOL-INPUT-CHECKBOX': switchShape(),
		'KOL-BUTTON': buttons('.kol-button'),
		'KOL-LINK-BUTTON': buttons('.kol-link'),
		'KOL-TABLE-STATELESS': neutralTableHeader('var(--fink-color-mute)'),
		'KOL-TABLE-STATEFUL': neutralTableHeader('var(--fink-color-mute)'),
		'KOL-ALERT': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}
${tintedAlert}`,
		'KOL-CARD': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
	.kol-card {
		border-color: var(--fink-color-mute-variant);
		box-shadow: var(--fink-elevation-2);
	}
}`,
		'KOL-BADGE': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-pill);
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
};
