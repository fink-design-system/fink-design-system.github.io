import {
	INPUT_COMPONENTS,
	controlHeights,
	focusColor,
	focusForm,
	forComponents,
	linkStyle,
	mergeOverrides,
	neutralTableHeader,
	sharedOverrides,
	slimInputs,
	switchShape,
	tintedAlert,
} from '@fink-ui/react';

/**
 * Buttons: normales Schriftgewicht (Fira Sans Regular), Sekundär/Normal als Kontur in Textfarbe.
 * Padding 0/16px mit Zentrierung über die 48px-Mindesthöhe — wie .kern-btn (kern.css).
 */
const buttons = (b: '.kol-button' | '.kol-link') => `
@layer kol-theme-component {
	${b}__text {
		font-weight: var(--fink-font-weight-regular);
		padding: 0 var(--fink-space-4);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${b}--secondary,
	${b}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--fink-color-text);
		--text-color: var(--fink-color-text);
	}
}`;

/**
 * Stil-Adaption „KERN UX“ (Schleswig-Holstein): Action-Blau, kompakte 2/4/8-px-Radien, Kontur-Buttons,
 * neutraler Tabellenkopf, getönte Hinweise. Werte aus src/tokens/themes/kern.json in src/tokens (Quelle:
 * @kern-ux/native 2.3.0 und kern-ux.de/komponenten); Fira Sans ist frei verfügbar und bleibt erhalten.
 * Der Fokus ist im Original ein dreistufiger Box-Shadow (weiße Innenkante, Action-Stufe, helle
 * Außenkante — kern.css `.kern-btn:focus`), hier 1:1 als focusForm-Ring nachgebaut; hell/dunkel über
 * light-dark() je Schattenfarbe. Links sind dauerhaft unterstrichen (kern-link: 1px, Offset 2px).
 */
export const kernOverrides = mergeOverrides(sharedOverrides, forComponents(INPUT_COMPONENTS, slimInputs('var(--fink-radius-md)') + controlHeights('md')), {
	GLOBAL: `${focusColor}${focusForm({
		ring: '0 0 0 2px light-dark(#ffffff, #000000), 0 0 0 4px oklch(56.84% 0.0521 275.8), 0 0 0 6px light-dark(oklch(82.73% 0.0236 275.8), oklch(30.72% 0.0459 276.7))',
	})}`,
	'KOL-INPUT-CHECKBOX': switchShape(),
	'KOL-BUTTON': buttons('.kol-button') + controlHeights('md'),
	'KOL-LINK-BUTTON': buttons('.kol-link') + controlHeights('md'),
	/* Inhaltslinks: dauerhaft unterstrichen, 1px (kern-link, --kern-1). */
	'KOL-LINK': linkStyle('always', '1px'),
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
		--border-radius: var(--fink-radius-md);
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
