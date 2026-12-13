import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'baloise',
	label: 'Baloise Design System',
	description:
		'Stil-Nachbau des Baloise Design Systems (Quelle: @baloise/design-system-tokens 15.2.4, dist/tokens.css). Die Schriften BaloiseCreateHeadline/Text sind lizenziert und werden durch Inter ersetzt.',
	source: 'https://github.com/baloise/design-system',
	brand: true,
} satisfies FinkThemeInfo;
