import type { FinkThemeInfo } from '@fink-ui/theme-default/info';

/** Angaben für Umschalter und Listen, ohne das Theme zu laden. */
export default {
	name: 'dyou',
	label: 'd-you (EUDI Wallet DE)',
	description:
		'Stil-Nachbau des d-you Design Systems für die EUDI Wallet DE (Quelle: PR public-ui/kolibri#10970, packages/themes/d-you). Mint-Beam-Grün auf neutraler Grauskala, 4-px-Raster, pillenförmige Buttons. Der Dark Mode ist im Original offen („Dark Mode (TBD)“); die Dark-Werte hier sind aus den dokumentierten Palettenwerten abgeleitet.',
	source: 'https://github.com/public-ui/kolibri/pull/10970',
	brand: true,
} satisfies FinkThemeInfo;
