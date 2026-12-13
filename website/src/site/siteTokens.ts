import type { FinkThemeDefinition } from '@fink-ui/react';

/*
 * App-Layer (ADR-15): Theme und Bibliothek legen keine Tokens ins Dokument, sie stehen auf :host jeder Komponente. Die
 * Website nutzt die Tokens aber auch in ihrem eigenen CSS (Light DOM, site.css) und setzt sie deshalb selbst auf :root:
 * das Grundtheme auf :root, jedes geladene Theme auf [data-theme='<name>'] (auch Teilbäume, z. B. der Theme-Vergleich).
 * Erlaubt, aber nicht empfohlen.
 */

const ATTRIBUTE = 'data-site-tokens';

/** Hängt den :host-Block eines Themes als Regel für `selector` an <head>; je Name einmal. */
const append = (name: string, css: string, selector: string): void => {
	if (document.head.querySelector(`style[${ATTRIBUTE}="${name}"]`)) return;
	const style = document.createElement('style');
	style.setAttribute(ATTRIBUTE, name);
	// Nur die Regel ersetzen; der Kommentar davor nennt :host ebenfalls.
	style.textContent = css.replace(/:host\s*\{/, `${selector} {`);
	document.head.append(style);
};

/** Tokens des Grundthemes auf :root und auf [data-theme='<name>'] (Teilbaum mit Grundtheme unter einem anderen Theme). */
export const applyBaseSiteTokens = (name: string, css: string): void => append(name, css, `:root, [data-theme='${name}']`);

/** Tokens eines geladenen Themes auf [data-theme='<name>']; nach dem Grundtheme angehängt, gewinnt bei gleicher Spezifität. */
export const applySiteTokens = (definition: FinkThemeDefinition): void =>
	append(definition.info.name, definition.css, `[data-theme='${definition.info.name}']`);
