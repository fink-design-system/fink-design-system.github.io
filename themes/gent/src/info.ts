import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'gent',
	label: 'Styleguide Stadt Gent',
	description:
		'Stil-Adaption des Styleguides der Stadt Gent (Quelle: kompiliertes CSS aus gent_styleguide 7.2.6 — .button-primary #001823, Links #005ba9, Fira Sans, Danger #d30c2e). Gent arbeitet mit Farbwelt-Varianten (.cs--blue/.cs--green); hier die blaue Basisvariante.',
	source: 'https://stijlgids.stad.gent',
	brand: true,
} satisfies FinkThemeInfo;
