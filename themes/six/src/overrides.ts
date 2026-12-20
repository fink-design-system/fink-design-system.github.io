import type { FinkThemeTools } from '@fink-ui/components';

/** Buttons: normales Schriftgewicht, eckige Form (Radius 0 wie im Vorbild). */
const buttons = (b: '.kol-button' | '.kol-link') => `
@layer kol-theme-component {
	${b}__text {
		font-weight: var(--fink-font-weight-regular);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${b}--secondary,
	${b}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--fink-color-mute-variant);
		--text-color: var(--fink-color-text);
	}
	/* #2196f3 trägt weißen Text nur mit 3,1:1 — Primär-Button schemaabhängig dunkel. */
	${b}--primary {
		--text-color: light-dark(var(--fink-color-ink), var(--fink-color-light));
	}
}`;

/**
 * Stil-Adaption „SIX UI Library“: Action-Blau als Primärfarbe, eckige Formen (small/medium = 0),
 * 8 px für Karten und Dialoge, Konturen statt Schatten, Noto Sans (frei verfügbar). Werte aus
 * src/tokens/themes/six.json in src/tokens (Quelle: global/base/colors.css von six-group/six-webcomponents).
 */
export const sixOverrides = (tools: FinkThemeTools) => {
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
		--border-radius: var(--fink-radius-lg);
	}
	.kol-card {
		border-color: var(--fink-color-mute-variant);
		box-shadow: none;
	}
}`,
		'KOL-BADGE': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-sm);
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
