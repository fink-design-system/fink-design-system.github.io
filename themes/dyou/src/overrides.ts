import type { FinkThemeTools } from '@fink-ui/components';

/** Buttons: pillenförmig wie im Original, mittleres Schriftgewicht. */
const buttons = (b: '.kol-button' | '.kol-link') => `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-pill);
	}
	${b}__text {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
}`;

/**
 * Stil-Adaption „d-you“ (EUDI Wallet DE): Mint-Beam-Grün auf neutraler Grauskala, 16 px Radien für
 * Karten, 24 px für Modals, pillenförmige Buttons, weiche Schatten. Werte aus src/tokens/themes/dyou.json
 * in src/tokens (Quelle: public-ui/kolibri#10970); der Dunkelmodus ist im Original offen (TBD).
 */
export const dyouOverrides = (tools: FinkThemeTools) => {
	const { INPUT_COMPONENTS, focusColor, forComponents, mergeOverrides, neutralTableHeader, sharedOverrides, slimInputs, switchShape, tintedAlert } = tools;
	return mergeOverrides(sharedOverrides, forComponents(INPUT_COMPONENTS, slimInputs('var(--fink-radius-md)')), {
		GLOBAL: focusColor,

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
		--border-radius: var(--fink-radius-md);
	}
	.kol-card {
		border-color: transparent;
		box-shadow: var(--fink-elevation-1);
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
