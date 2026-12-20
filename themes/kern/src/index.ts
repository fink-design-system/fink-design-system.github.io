import '@fontsource/fira-sans/400.css';
import '@fontsource/fira-sans/500.css';
import '@fontsource/fira-sans/600.css';
import type { FinkThemeModule } from '@fink-ui/components';
import symbolsWoff from '@public-ui/theme-kern/assets/material-symbols-subset/fonts/material-symbols-subset.woff?url';
import { KERN_V2 } from '@public-ui/theme-kern';
import info from './info';

/*
 * KERN legt die KoliBri-Icons auf die Symbolschrift „material-symbols-subset“ (Apache 2.0). Ihr @font-face steht im
 * Theme-CSS und greift im Shadow DOM nicht; die Schrift wird deshalb am Dokument registriert.
 */
if (typeof document !== 'undefined' && ![...document.fonts].some((face) => face.family === 'material-symbols-subset')) {
	const face = new FontFace('material-symbols-subset', `url(${symbolsWoff}) format('woff')`, { display: 'block' });
	document.fonts.add(face);
	void face.load();
}

/*
 * KERN_V2 setzt nur die hellen Farbwerte. KERN UX definiert für jede dieser Variablen auch einen dunklen Wert
 * (@kern-ux/native 2.10.1, [data-kern-theme=dark]); hier per light-dark() ergänzt, damit das Theme dem Farbschema der
 * Seite folgt. Hell bleiben die Werte aus KERN_V2. Wo KERN UX keinen dunklen Wert vorgibt (Fokusrahmen, Ladeanzeige,
 * Hover-Tönungen), ist er an der Skala gespiegelt bzw. wie in KERN UX aus Aktionsfarbe und Deckkraft gemischt.
 */
const darkPalette = `
:host {
	--kern-color-action-default: light-dark(#2d47a3, #97afe1);
	--kern-color-action-on-default: light-dark(#ffffff, #000000);
	--kern-color-action-visited: light-dark(#74009e, #ce9ce8);
	--kern-color-action-focus-background: light-dark(#404464, #a6abc4);
	--kern-color-action-focus-border-outside: light-dark(#c2c6d6, #30344f);
	--kern-color-action-state-indicator-shade-hover: light-dark(#2f57c0, color-mix(in oklch, #97afe1, black 12%));
	--kern-color-action-state-indicator-shade-active: light-dark(#4671dd, color-mix(in oklch, #97afe1, black 24%));
	--kern-color-action-state-indicator-tint-hover: light-dark(#ebeff9, color-mix(in oklch, #97afe1 12%, black));
	--kern-color-action-state-indicator-tint-active: light-dark(#d7e0f4, color-mix(in oklch, #97afe1 24%, black));
	--kern-color-action-state-indicator-tint-hover-opacity: light-dark(rgb(45 71 163 / 0.08), rgb(151 175 225 / 0.12));
	--kern-color-action-state-indicator-tint-active-opacity: light-dark(rgb(45 71 163 / 0.16), rgb(151 175 225 / 0.24));
	--kern-color-feedback-danger: light-dark(#be0f09, #ea7060);
	--kern-color-feedback-danger-background: light-dark(#feebe7, #4c0000);
	--kern-color-feedback-info: light-dark(#00648f, #00a1cd);
	--kern-color-feedback-info-background: light-dark(#def4fc, #002533);
	--kern-color-feedback-success: light-dark(#006b50, #16a884);
	--kern-color-feedback-success-background: light-dark(#dff6ee, #00271b);
	--kern-color-feedback-warning: light-dark(#8a4e00, #d58100);
	--kern-color-feedback-warning-background: light-dark(#fff0d1, #351b00);
	--kern-color-feedback-loader: light-dark(#404464, #b2b6cc);
	--kern-color-feedback-loader-background: light-dark(#e0e2eb, #1d2034);
	--kern-color-form-input-background: light-dark(#f6f6f8, #1d2034);
	--kern-color-form-input-background-inverted: light-dark(#ffffff, #131525);
	--kern-color-form-input-border: light-dark(#171a2b, #e8e9ef);
	--kern-color-layout-border: light-dark(#a6abc4, #6e7597);
	--layout-border: light-dark(#a5aac3, #6e7597);
	--kern-color-layout-text-default: light-dark(#171a2b, #f3f4f7);
	--kern-color-layout-text-inverse: light-dark(#f6f6f8, #131525);
	--kern-color-layout-text-muted: light-dark(#404464, #b2b6cc);
	--kern-color-layout-background-default: light-dark(#ffffff, #000000);
	--kern-color-layout-background-hued: light-dark(#f6f6f8, #131525);
	/* KoliBris Basis-Stil färbt jeden Host schwarz auf weiß; Textfarbe aus KERN, die Fläche (hostOverrides) bleibt transparent. */
	--kol-a11y-font-color: var(--kern-color-layout-text-default);
	/*
	 * Das Primitiv Weiß füllt Sekundär-, Tertiär- und Ghost-Buttons und -Link-Buttons und färbt Badges in Buttons; im
	 * dunklen Schema Schwarz wie die Seitenfläche (Badges liegen dort auf der hellen Aktionsfarbe).
	 */
	--kern-neutral-000: light-dark(#ffffff, #000000);
}
`;

/*
 * Offizielles KoliBri-Theme KERN (KERN_V2), Styling 1:1; ergänzt um Fira Sans, die Symbolschrift und das dunkle Schema
 * aus KERN UX. Das Paket hängt nur an @fink-ui/components; die Werkzeuge zum Bauen reicht die Website beim Laden ein.
 */
export default (({ defineFinkTheme, hostOverrides, mergeOverrides }) =>
	defineFinkTheme({ ...info, base: KERN_V2, overrides: mergeOverrides(hostOverrides, { GLOBAL: darkPalette }) })) satisfies FinkThemeModule;
