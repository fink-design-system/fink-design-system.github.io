import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'six',
	label: 'SIX UI Library',
	description:
		'Stil-Nachbau der SIX UI Library (Quelle: six-group/six-webcomponents, global/base/colors.css). SIX arbeitet mit rahmenlosen (Radius 0) Oberflächen; die Schrift Noto Sans ist frei verfügbar und bleibt erhalten.',
	source: 'https://github.com/six-group/six-webcomponents',
	brand: true,
} satisfies FinkThemeInfo;
