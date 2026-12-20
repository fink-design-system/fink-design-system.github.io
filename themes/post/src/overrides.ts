import type { FinkThemeTools } from '@fink-ui/components';

/*
 * Stil-Adaption „Swiss Post Design System“: Nachbildung der Komponenten, nicht nur der Farben. Maße, Abstände,
 * Gewichte und Zustände sind aus @swisspost/design-system-styles 10.10.0 und @swisspost/design-system-components
 * 10.10.0 abgelesen (Komponenten-CSS und im Browser gemessene Werte, data-color-scheme light/dark). Schriften,
 * Logos und Icons des Vorbilds sind nicht enthalten; statt Swiss Post Sans läuft die Schrift aus tokens/post.json.
 *
 * Kennzeichen der Post-Komponenten (Version 10), die hier nachgebaut sind:
 * - Bedienelemente in Schwarz und Weiß, Postgelb bleibt der Marke vorbehalten; Grundschrift 20/30 px.
 * - Buttons als Pille, 48 px hoch, 2 px Rahmen, 20 px fett, leichter Schatten; Deaktiviert mit gestricheltem Rahmen.
 * - Eingabefelder 64 px mit schwebendem Label, 2 px schwarzer Rahmen, Radius 4 px; Hinweis und Fehler 14 px darunter.
 * - Checkbox und Radio 24 px mit 2 px Rahmen, gewählt mit schwarzem Haken bzw. Punkt; Switch 48 × 24 px, an in Grün.
 * - Meldungen mit 2 px Rahmen in der Semantikfarbe und getönter Fläche, Karte sandgrau mit 1 px Rahmen.
 * - Tabs 64 px mit 2 px Unterstrich, Akkordeon mit 2 px Linien und 24 px schwerer Überschrift,
 *   Pagination als runde 48-px-Felder, aktuelle Seite schwarz gefüllt.
 */

/** Post-Farben je Schema (data-color-scheme light/dark). */
const palette = `
@layer kol-theme-global {
	:host {
		--post-text: light-dark(#050400, #ffffff);
		--post-text-hovered: light-dark(#504f4b, #cdccc8);
		--post-on-text: light-dark(#ffffff, #050400);
		--post-disabled: light-dark(#696864, rgb(252 252 252 / 0.6));
		--post-hover-fill: light-dark(transparent, rgb(252 252 252 / 0.1));
		--post-line: light-dark(rgb(5 4 0 / 0.2), rgb(255 255 255 / 0.2));
		--post-control-bg: light-dark(#ffffff, transparent);
		--post-card-bg: light-dark(#f0efed, #050400);
		--post-card-border: #b4b3af;
		--post-success: #107800;
		--post-switch-on: light-dark(#107800, #c3ddbf);
		--post-switch-off: light-dark(#050400, #ffffff);
		--post-error: #b20000;
		--post-error-text: light-dark(#b20000, #ff7575);
		--post-info-border: #0050a1;
		--post-info-bg: #bfd3e7;
		--post-success-bg: #c3ddbf;
		--post-warning-border: #d93d00;
		--post-warning-bg: #f5cebf;
		--post-error-bg: #ebbfbf;
		--post-shadow: 0 1px 2px rgb(0 0 0 / 0.16), 0 0 2px rgb(0 0 0 / 0.16);
		--post-focus-outline: 2px solid var(--post-text);
	}
}`;

/** Fokus wie bei der Post: 2 px Kontur in Textfarbe, 2 px Abstand. Ohne Layer, weil KoliBri teils ungelayert setzt. */
const focus = `
:focus,
:focus *,
:focus-within {
	outline-color: var(--post-text);
}`;

/*
 * Buttons (.btn): Pille, 48 px hoch, Innenabstand 0 18 px, 2 px Rahmen, 20/30 px fett, Schatten elevation-200.
 * Primär Schwarz (dunkel: Weiß), Sekundär weiße Fläche mit schwarzem Rahmen, Tertiär ohne Fläche und Rahmen.
 * Hover hellt die Farbe auf (#504f4b), Deaktiviert grau mit gestricheltem Rahmen.
 */
const buttons = (b: '.kol-button' | '.kol-link') => `
@layer kol-theme-component {
	${b}__text {
		gap: 8px;
		min-height: 48px;
		padding: 0 18px;
		border-width: 2px;
		border-style: solid;
		border-radius: 24px;
		font-size: 1.25rem;
		line-height: 1.875rem;
		font-weight: 700;
		box-shadow: var(--post-shadow);
		transition: background-color 250ms ease, border-color 250ms ease, color 250ms ease;
	}
	${b}--primary {
		--text-background-color: var(--post-text);
		--text-border-color: var(--post-text);
		--text-color: var(--post-on-text);
	}
	${b}--secondary,
	${b}--normal {
		--text-background-color: var(--post-control-bg);
		--text-border-color: var(--post-text);
		--text-color: var(--post-text);
	}
	${b}--tertiary,
	${b}--ghost {
		--text-background-color: transparent;
		--text-border-color: transparent;
		--text-color: var(--post-text);
	}
	${b}--tertiary ${b}__text,
	${b}--ghost ${b}__text {
		box-shadow: none;
	}
	${b}--danger {
		--text-background-color: var(--post-error-text);
		--text-border-color: var(--post-error-text);
		--text-color: var(--post-on-text);
	}
	${b}--hide-label ${b}__text {
		min-width: 48px;
		padding: 0 10px;
	}
	${b} ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover ${b}__text {
		outline: none;
	}
	${b}--primary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: light-dark(#504f4b, #ffffff);
		--text-border-color: light-dark(#504f4b, #ffffff);
		--text-color: light-dark(#ffffff, #504f4b);
	}
	${b}--secondary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${b}--normal ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: light-dark(#ffffff, rgb(252 252 252 / 0.1));
		--text-border-color: var(--post-text-hovered);
		--text-color: var(--post-text-hovered);
	}
	${b}--tertiary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${b}--ghost ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--post-hover-fill);
		--text-color: var(--post-text-hovered);
	}
	${b}__interactive-element:is(:disabled, [aria-disabled="true"]) {
		opacity: 1;
		--text-background-color: var(--post-control-bg);
		--text-border-color: var(--post-disabled);
		--text-color: var(--post-disabled);
	}
	${b}__interactive-element:is(:disabled, [aria-disabled="true"]) ${b}__text {
		border-style: dashed;
	}
	${b}__interactive-element:focus ${b}__text {
		outline: var(--post-focus-outline);
		outline-offset: 2px;
	}
}`;

/*
 * Eingabefelder (.form-floating): 64 px hoch, 2 px Rahmen in Textfarbe, Radius 4 px, weiße Fläche (auch im
 * Dunkelmodus, wie im Original). Das Label sitzt im Feld (20/30 px) und rückt bei Fokus oder Wert nach oben
 * (14/21 px). Umsetzung ohne absolute Positionierung: Label und Eingabe bleiben untereinander im Fluss, den
 * Rahmen zeichnet ::before über beide Zeilen; ein langes Label bricht um (WCAG 1.4.4, 1.4.12). Die weiße
 * Fläche tragen Label und Eingabe selbst (2 px innerhalb des Rahmens), damit Kontrastprüfungen sie auch im
 * Dunkelmodus als Hintergrund des dunklen Labels erkennen.
 * Hinweis und Fehlermeldung 14/21 px unter dem Feld mit 6 px Abstand; Fehlermeldung in Rot.
 */
const floatingField = `
@layer kol-theme-component {
	.kol-form-field {
		row-gap: 0;
		grid-template-columns: 1fr;
	}
	.kol-form-field::before {
		content: '';
		grid-row: 1 / 3;
		grid-column: 1;
		border: 2px solid #050400;
		border-radius: 4px;
		background-color: #ffffff;
		transition: border-color 250ms ease;
	}
	.kol-form-field:hover::before {
		border-color: #504f4b;
	}
	.kol-form-field:focus-within::before {
		border-color: #050400;
		outline: var(--post-focus-outline);
		outline-offset: 2px;
	}
	.kol-form-field__label {
		grid-row: 1;
		grid-column: 1;
		z-index: 1;
		margin: 2px 2px 0;
		padding: 15px 10px 0 12px;
		border-radius: 2px 2px 0 0;
		background-color: #ffffff;
		color: #050400;
		font-size: 1.25rem;
		line-height: 1.875rem;
		font-weight: 400;
		overflow-wrap: anywhere;
		transition: padding 250ms ease, font-size 250ms ease;
	}
	.kol-form-field:focus-within .kol-form-field__label,
	.kol-form-field.has-value .kol-form-field__label,
	.kol-form-field--has-value .kol-form-field__label,
	.kol-form-field:has(.kol-input[placeholder]) .kol-form-field__label {
		padding-top: 4.5px;
		font-size: 0.875rem;
		line-height: 1.3125rem;
	}
	.kol-form-field__input {
		grid-row: 2;
		grid-column: 1;
		z-index: 1;
		margin: 0 2px 2px;
		border-radius: 0 0 2px 2px;
		background-color: #ffffff;
	}
	.kol-form-field__msg {
		grid-row: 3;
		grid-column: 1;
		margin-top: 6px;
	}
	.kol-form-field__counter {
		grid-row: 4;
		grid-column: 1;
		margin-top: 6px;
	}
	.kol-form-field__hint {
		grid-row: 5;
		grid-column: 1;
		margin-top: 6px;
	}
	.kol-input-container__container {
		display: flex;
		flex-direction: column;
	}
	.kol-input-container,
	.kol-input-container:hover,
	.kol-input-container--disabled {
		min-height: 0;
		padding: 0;
		border: 0;
		background-color: transparent;
	}
	.kol-input-container .kol-input {
		display: block;
		min-height: 0;
		height: auto;
		padding: 0 8px 4.5px 12px;
		border: 0;
		background: transparent;
		color: var(--post-text);
		font-size: 1.25rem;
		line-height: 1.875rem;
	}
	.kol-form-field:not(:focus-within, .has-value, .kol-form-field--has-value, :has(.kol-input[placeholder])) .kol-input-container .kol-input {
		height: 15px;
		padding-block: 0;
	}
	.kol-input:focus {
		outline: none;
	}
	.kol-form-field--disabled::before,
	.kol-form-field--disabled:hover::before {
		border-style: dashed;
		border-color: var(--post-disabled);
		background-color: transparent;
	}
	.kol-form-field--disabled .kol-form-field__label,
	.kol-form-field--disabled .kol-form-field__input {
		background-color: transparent;
	}
	.kol-form-field--disabled .kol-form-field__label,
	.kol-form-field--disabled .kol-input-container .kol-input {
		opacity: 1;
		color: var(--post-disabled);
	}
	.kol-form-field__hint {
		padding: 0 2px;
		color: var(--post-text);
		font-size: 0.875rem;
		line-height: 1.3125rem;
		font-style: normal;
	}
	.kol-form-field--error:not(.kol-form-field--hide-msg) {
		padding-left: 0;
		border-left: 0;
	}
	.kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error,
	.kol-form-field__msg {
		gap: 4px;
		align-items: flex-start;
		padding: 0 2px;
		color: var(--post-error-text);
		background: transparent;
		font-size: 0.875rem;
		line-height: 1.3125rem;
		font-weight: 400;
	}
	.kol-form-field__msg .kol-alert__icon {
		width: 16px;
		height: 21px;
		color: currentColor;
		font-size: 0.875rem;
	}
	.kol-form-field__counter {
		justify-self: end;
		color: var(--post-text);
		font-size: 0.875rem;
	}
}`;

/** Textarea (.form-floating > textarea): Label oben im Feld, Text darunter; leer bleibt eine Zeile stehen. */
const textarea = `
@layer kol-theme-component {
	.kol-form-field:not(:focus-within, .has-value, .kol-form-field--has-value, :has(.kol-input[placeholder])) .kol-input-container .kol-input {
		height: auto;
		padding-block: 0 10px;
	}
	.kol-input-container .kol-input {
		padding: 0 26px 10px 14px;
	}
}`;

/** Select und Combobox (.form-select, post-listbox): Chevron rechts im Feld, Liste weiß mit Schatten. */
const selectField = `
@layer kol-theme-component {
	.kol-form-field {
		position: relative;
	}
	.kol-input-container,
	.kol-single-select__group {
		position: static;
	}
	.kol-custom-suggestions-toggle {
		position: absolute;
		top: 0;
		right: 0;
		z-index: 2;
		display: grid;
		place-items: center;
		width: 48px;
		height: 64px;
		color: #050400;
	}
	/* Der Löschen-Button (KoliBri 5.0.0-beta.7) sitzt am Ende der Gruppe; links neben dem Chevron halten, sonst verdeckt ihn der Chevron. */
	.kol-single-select__delete {
		margin-inline-end: 48px;
	}
	.kol-custom-suggestions-options-group {
		margin-top: 4px;
		padding: 0;
		border: 2px solid #050400;
		border-radius: 4px;
		background-color: #ffffff;
		box-shadow: var(--post-shadow);
	}
	.kol-custom-suggestions-option {
		padding: 12px 14px;
		color: #050400;
		font-size: 1.25rem;
	}
	.kol-custom-suggestions-option:hover,
	.kol-custom-suggestions-option--highlighted {
		background-color: #f0efed;
	}
	.kol-custom-suggestions-option[aria-selected="true"] {
		font-weight: 700;
	}
	.kol-custom-suggestions-option:not(.kol-custom-suggestions-option--disabled):focus {
		color: #050400;
		background-color: #f0efed;
		outline: 2px solid #050400;
		outline-offset: -2px;
	}
}`;

/*
 * Checkbox (.form-check-input): 24 × 24 px, 2 px Rahmen, Radius 2 px; gewählt bleibt die Fläche, der Haken
 * erscheint in Textfarbe. Switch (.form-switch): 48 × 24 px, Spur in Textfarbe mit 18 px Knopf; an in Grün.
 */
const checkbox = `
@layer kol-theme-component {
	.kol-checkbox--variant-default {
		width: 24px;
		min-width: 24px;
	}
	.kol-checkbox--variant-default .kol-input {
		width: 24px;
		height: 24px;
		min-width: 24px;
		min-height: 24px;
		border: 2px solid var(--post-text);
		border-radius: 2px;
		background-color: var(--post-control-bg);
	}
	.kol-checkbox .kol-input:not(:disabled):hover {
		box-shadow: none;
		border-color: var(--post-text-hovered);
	}
	.kol-checkbox--variant-default .kol-input:checked,
	.kol-checkbox--variant-default .kol-input:indeterminate,
	.kol-checkbox--variant-default .kol-input:checked:not(:disabled):hover {
		border-color: var(--post-text);
		background-color: var(--post-control-bg);
	}
	.kol-checkbox--variant-default .kol-checkbox__icon {
		color: var(--post-text);
		font-size: 16px;
	}
	.kol-checkbox .kol-input:focus {
		outline: var(--post-focus-outline);
		outline-offset: 2px;
	}
	.kol-form-field--error .kol-checkbox .kol-input:not(:checked) {
		border-color: var(--post-error-text);
	}
	.kol-field-control--label-align-right:not(.kol-input-checkbox__field-control--variant-button) .kol-field-control__label {
		padding-left: 8px;
	}
	.kol-field-control__label {
		color: var(--post-text);
		font-size: 1.25rem;
		line-height: 1.875rem;
	}
	.kol-checkbox--variant-switch {
		width: 48px;
		height: 24px;
	}
	.kol-checkbox--variant-switch .kol-input,
	.kol-checkbox--variant-switch .kol-input:focus {
		width: 48px;
		min-width: 48px;
		max-width: 48px;
		height: 24px;
		border: 1px solid var(--post-switch-off);
		border-radius: 100px;
		background-color: var(--post-switch-off);
	}
	.kol-checkbox--variant-switch .kol-input:checked {
		border-color: var(--post-switch-on);
		background-color: var(--post-switch-on);
	}
	.kol-checkbox--variant-switch .kol-input::before {
		top: 2px;
		left: 2px;
		width: 18px;
		height: 18px;
		border: 0;
		border-radius: 50%;
		background-color: var(--post-on-text);
		box-shadow: none;
	}
	.kol-checkbox--variant-switch .kol-input:checked::before {
		left: 26px;
		transform: none;
		background-color: #ffffff;
	}
	.kol-checkbox--variant-switch .kol-checkbox__icon {
		color: var(--post-success);
		font-size: 11px;
	}
	.kol-checkbox--variant-switch .kol-input:focus {
		outline: var(--post-focus-outline);
		outline-offset: 2px;
	}
}`;

/** Radio (.form-check-input[type=radio]): 24 px, 2 px Rahmen; gewählt mit 12 px Punkt in Textfarbe. */
const radio = `
@layer kol-theme-component {
	.kol-form-field__label--legend {
		position: static;
		margin-bottom: 16px;
		color: var(--post-text);
		font-size: 1.25rem;
		font-weight: 700;
		line-height: 1.5rem;
	}
	.kol-input-radio__input {
		width: 24px;
		height: 24px;
		min-width: 24px;
		min-height: 24px;
		border: 2px solid var(--post-text);
		background-color: var(--post-control-bg);
	}
	.kol-input-radio__input:not(:disabled):hover {
		box-shadow: none;
		border-color: var(--post-text-hovered);
	}
	.kol-input-radio__input:checked,
	.kol-input-radio__input:checked:not(:disabled):hover {
		border: 2px solid var(--post-text);
		background: radial-gradient(circle, var(--post-text) 0 5.5px, transparent 6px), var(--post-control-bg);
	}
	.kol-input-radio__input:checked::before {
		display: none;
	}
	.kol-input-radio__input:focus {
		outline: var(--post-focus-outline);
		outline-offset: 2px;
	}
	.kol-field-control--label-align-right .kol-field-control__label {
		padding-left: 8px;
	}
	.kol-field-control__label {
		color: var(--post-text);
		font-size: 1.25rem;
		line-height: 1.875rem;
	}
}`;

/*
 * Meldungen (.inline-notification): 2 px Rahmen in der Semantikfarbe, getönte Fläche (in beiden Schemata gleich,
 * wie im Original), Radius 4 px, Innenabstand 11 14 px; Icon 32 px links, Überschrift 20/30 fett.
 */
const alert = `
@layer kol-theme-component {
	.kol-alert--variant-card {
		gap: 2px 12px;
		padding: 11px 14px;
		border: 2px solid var(--alert-border);
		border-radius: 4px;
		filter: none;
		background-color: var(--alert-surface);
		--kol-surface: var(--alert-surface);
		grid-template: 'icon heading close' min-content 'icon content content' min-content / 32px 1fr min-content;
	}
	.kol-alert--variant-card.kol-alert--type-info,
	.kol-alert--variant-card.kol-alert--type-default {
		--alert-accent-color: var(--post-info-border);
		--alert-border: var(--post-info-border);
		--alert-surface: var(--post-info-bg);
	}
	.kol-alert--variant-card.kol-alert--type-success {
		--alert-accent-color: var(--post-success);
		--alert-border: var(--post-success);
		--alert-surface: var(--post-success-bg);
	}
	.kol-alert--variant-card.kol-alert--type-warning {
		--alert-accent-color: var(--post-warning-border);
		--alert-border: var(--post-warning-border);
		--alert-surface: var(--post-warning-bg);
	}
	.kol-alert--variant-card.kol-alert--type-error {
		--alert-accent-color: var(--post-error);
		--alert-border: var(--post-error);
		--alert-surface: var(--post-error-bg);
	}
	.kol-alert--variant-card .kol-alert__icon {
		grid-area: icon;
		align-self: start;
		padding: 0;
		width: 32px;
		height: 32px;
		font-size: 28px;
		color: var(--alert-accent-color);
		background: transparent;
	}
	.kol-alert--variant-card .kol-alert__heading {
		grid-area: heading;
		padding: 0;
		color: #050400;
		background: transparent;
		font-size: 1.25rem;
		line-height: 1.875rem;
		font-weight: 700;
	}
	.kol-alert--variant-card .kol-alert__content {
		grid-area: content;
		padding: 0;
		color: #050400;
		background: transparent;
		--kol-surface: transparent;
		font-size: 1.25rem;
		line-height: 1.875rem;
	}
	.kol-alert--variant-card .kol-alert__closer {
		--text-color: #050400;
	}
	.kol-alert--variant-msg .kol-alert__icon {
		color: var(--alert-accent-color);
	}
}`;

/** Karte (.card): Sandgrau (dunkel: Schwarz), 1 px Rahmen #b4b3af, Radius 8 px, Innenabstand 16 px, ohne Schatten. */
const card = `
@layer kol-theme-component {
	.kol-card {
		border: 1px solid var(--post-card-border);
		border-radius: 8px;
		background-color: var(--post-card-bg);
		box-shadow: none;
		--kol-surface: var(--post-card-bg);
	}
	.kol-card__header,
	.kol-card__content,
	.kol-card__footer {
		padding-inline: 16px;
	}
	.kol-card__header {
		padding-top: 16px;
	}
	.kol-card__content:last-child,
	.kol-card__footer {
		padding-bottom: 16px;
	}
	.kol-card .kol-headline {
		font-size: 2rem;
		line-height: 2.4rem;
		font-weight: 900;
	}
}`;

/** Tag (.tag): 32 px hoch, Innenabstand 0 8 px, 2 px Rahmen, Radius 4 px, 16/24 px regulär. */
const badge = `
@layer kol-theme-component {
	.kol-badge {
		min-height: 32px;
		padding: 0 8px;
		border: 2px solid color-mix(in srgb, currentColor 80%, transparent);
		border-radius: 4px;
		font-size: 1rem;
		line-height: 1.5rem;
		font-weight: 400;
		align-items: center;
	}
	.kol-badge__label {
		padding: 0;
	}
}`;

/* Tabs (post-tabs): Reiter 64 px hoch, Innenabstand 17 24 px, 20/30 px fett; gewählt mit 2 px Unterstrich. */
const tabs = `
@layer kol-theme-component {
	.kol-tabs--align-top,
	.kol-tabs--align-bottom {
		--button-group-gap: 0;
	}
	.kol-tabs__button-group {
		background-color: transparent;
	}
	.kol-tabs .kol-button {
		color: var(--post-text);
		font-size: 1.25rem;
		line-height: 1.875rem;
		font-weight: 700;
	}
	.kol-tabs .kol-button .kol-button__text {
		min-height: 64px;
		padding: 17px 24px;
		border: 0;
		border-radius: 0;
		background: transparent;
		box-shadow: inset 0 -2px 0 transparent;
	}
	.kol-tabs .kol-button:not(.kol-tabs .kol-button.selected) .kol-span__container,
	.kol-tabs .kol-button.selected .kol-span__container {
		padding-bottom: 0;
		border-bottom: 0;
	}
	.kol-tabs .kol-button.selected {
		color: var(--post-text);
	}
	.kol-tabs .kol-button.selected .kol-button__text {
		box-shadow: inset 0 -2px 0 var(--post-text);
	}
	.kol-tabs .kol-button:not(.selected):hover {
		color: var(--post-text-hovered);
	}
	.kol-tabs__content {
		padding: 16px 0;
	}
}`;

/*
 * Akkordeon (post-accordion-item): Linien 2 px in Textfarbe oben und unten, ohne Kasten; Kopf 64 px mit
 * Innenabstand 16 px, 24/28.8 px extrafett, Chevron rechts; Inhalt mit Innenabstand 8 16 24 px.
 */
const accordion = `
@layer kol-theme-component {
	.kol-accordion {
		border-block: 2px solid var(--post-text);
		border-radius: 0;
		box-shadow: none;
		background: transparent;
	}
	.kol-accordion:not(.kol-accordion--disabled):focus-within {
		outline: none;
	}
	.kol-accordion__heading {
		min-height: 64px;
		padding: 0;
		border-bottom: 0;
		align-items: center;
		border-radius: 0;
	}
	.kol-accordion__heading:focus-visible {
		outline: var(--post-focus-outline);
		outline-offset: -2px;
	}
	.kol-accordion__heading .kol-span__container {
		gap: 16px;
		padding: 16.5px 16px;
		width: 100%;
		color: var(--post-text);
		font-size: 1.5rem;
		line-height: 1.8rem;
		font-weight: 900;
	}
	.kol-accordion__heading .kol-icon {
		order: 1;
		margin-left: auto;
		width: 24px;
		color: var(--post-text);
		font-size: 1.25rem;
	}
	.kol-accordion__content {
		padding: 8px 16px 24px;
		background: transparent;
		--kol-surface: transparent;
	}
}`;

/** Tabelle (.table): Zellen 12 4 px, 20/30 px, 1 px Linie in 20 % Textfarbe; Kopf fett ohne Fläche. */
const table = `
@layer kol-theme-component {
	.kol-table {
		border-collapse: collapse;
		border-spacing: 0;
	}
	.kol-table__cell,
	.kol-table__cell--header,
	.kol-table__head-row:nth-child(1 of .kol-table__head-row) .kol-table__cell {
		padding: 12px 4px;
		border: 0;
		border-bottom: 1px solid var(--post-line);
		background-color: transparent;
		color: var(--post-text);
		font-size: 1.25rem;
		line-height: 1.875rem;
	}
	.kol-table__cell--header,
	.kol-table__head-row:nth-child(1 of .kol-table__head-row) .kol-table__cell {
		font-weight: 700;
	}
	/* KoliBri trennt Zellen mit 8 px Streifen in Flächenfarbe (::before/::after); die Post hat keine. */
	.kol-table__cell::before,
	.kol-table__cell::after {
		display: none;
	}
	.kol-table__caption {
		font-weight: 700;
	}
}`;

/** Brotkrumen (post-breadcrumbs): 20 px, Links in Textfarbe ohne Unterstrich, aktuelle Seite fett. */
const breadcrumb = `
@layer kol-theme-component {
	.kol-breadcrumb__list {
		font-size: 1.25rem;
		align-items: center;
	}
	.kol-breadcrumb .kol-link__interactive-element,
	.kol-breadcrumb .kol-link__interactive-element .kol-span__label {
		color: var(--post-text);
		text-decoration-line: none;
		font-size: 1.25rem;
	}
	.kol-breadcrumb .kol-link__interactive-element:hover .kol-span__label {
		color: var(--post-text-hovered);
		text-decoration-line: underline;
	}
	.kol-breadcrumb__list-element-span {
		color: var(--post-text);
		font-weight: 700;
	}
	.kol-breadcrumb__separator {
		color: var(--post-text);
	}
}`;

/*
 * Pagination (post-pagination): runde 48-px-Felder, 20 px fett; Seitenzahlen ohne Rahmen, aktuelle Seite in
 * Textfarbe gefüllt; Pfeile als Sekundär-Button mit 2 px Rahmen und Schatten.
 */
const pagination = `
@layer kol-theme-component {
	.kol-pagination__navigation-list {
		gap: 4px;
	}
	.kol-pagination .kol-button__text {
		min-width: 48px;
		min-height: 48px;
		padding: 0 8px;
		border: 2px solid transparent;
		border-radius: 100px;
		background-color: transparent;
		color: var(--post-text);
		font-size: 1.25rem;
		font-weight: 700;
		box-shadow: none;
	}
	.kol-pagination .kol-button--hide-label .kol-button__text {
		border-color: var(--post-text);
		background-color: var(--post-control-bg);
		box-shadow: var(--post-shadow);
	}
	.kol-pagination .kol-button__interactive-element:not([disabled], [aria-disabled="true"]):hover .kol-button__text {
		color: var(--post-text-hovered);
		outline: none;
	}
	.kol-pagination__button--selected.kol-button .kol-button__text {
		border-color: var(--post-text);
		background-color: var(--post-text);
		color: var(--post-on-text);
	}
	.kol-pagination__entries {
		color: var(--post-text);
	}
}`;

/** Link (a): Textfarbe, dauerhaft unterstrichen; Hover #504f4b. */
const link = `
@layer kol-theme-component {
	.kol-link__interactive-element,
	.kol-link__interactive-element .kol-span__label {
		color: var(--post-text);
		text-decoration-line: underline;
	}
	.kol-link__interactive-element:hover,
	.kol-link__interactive-element:hover .kol-span__label {
		color: var(--post-text-hovered);
	}
	.kol-link__interactive-element:visited,
	.kol-link__interactive-element:visited .kol-span__label {
		color: var(--post-text);
	}
}`;

/** Fortschritt: Spur in 20 % Textfarbe, Füllung in Textfarbe, runde Enden wie die übrigen Post-Formen. */
const progress = `
@layer kol-theme-component {
	.kol-progress__bar svg {
		width: 100%;
		height: 8px;
	}
	.kol-progress__bar-background,
	.kol-progress__bar-border,
	.kol-progress__bar-progress {
		y: 0;
		height: 8px;
		rx: 4px;
	}
	.kol-progress__bar-background {
		fill: var(--post-line);
		stroke: none;
	}
	.kol-progress__bar-border {
		fill: transparent;
		stroke: none;
	}
	.kol-progress__bar-progress {
		fill: var(--post-text);
		stroke: none;
	}
}`;

/** Navigation: aktiver Eintrag mit Kante in Textfarbe, Hover heller. */
const nav = `
@layer kol-theme-component {
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-link__interactive-element,
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-button__interactive-element {
		border-left-color: var(--post-text);
	}
	.kol-nav__entry-wrapper:hover {
		background-color: var(--post-hover-fill);
	}
}`;

/** Dialog und Drawer (.dialog): Radius 8 px wie die Karte. */
const overlay = `
@layer kol-theme-component {
	:host {
		--border-radius: 8px;
	}
}`;

const FLOATING_FIELDS = ['KOL-INPUT-TEXT', 'KOL-INPUT-EMAIL', 'KOL-INPUT-PASSWORD', 'KOL-INPUT-NUMBER', 'KOL-INPUT-DATE'] as const;

export const postOverrides = (tools: FinkThemeTools) => {
	const { mergeOverrides, sharedOverrides } = tools;
	return mergeOverrides(sharedOverrides, {
		GLOBAL: `${palette}\n${focus}`,
		...Object.fromEntries(FLOATING_FIELDS.map((key) => [key, floatingField])),
		'KOL-TEXTAREA': `${floatingField}\n${textarea}`,
		/* KoliBri ab 5.0.0-rc.0 zeigt den Wert des Single-Select in einem eigenen Span, der die Textfarbe des Felds nicht erbt. */
		'KOL-SINGLE-SELECT': `${floatingField}\n${selectField}\n@layer kol-theme-component {
	.kol-single-select__value,
	.kol-single-select__placeholder {
		color: inherit;
	}
}`,
		'KOL-COMBOBOX': `${floatingField}\n${selectField}`,
		'KOL-INPUT-CHECKBOX': checkbox,
		'KOL-INPUT-RADIO': radio,
		'KOL-BUTTON': buttons('.kol-button'),
		'KOL-LINK-BUTTON': buttons('.kol-link'),
		'KOL-LINK': link,
		'KOL-ALERT': alert,
		'KOL-CARD': card,
		'KOL-BADGE': badge,
		'KOL-TABS': tabs,
		'KOL-ACCORDION': accordion,
		'KOL-TABLE-STATELESS': table,
		'KOL-TABLE-STATEFUL': table,
		'KOL-BREADCRUMB': breadcrumb,
		'KOL-PAGINATION': pagination,
		'KOL-PROGRESS': progress,
		'KOL-NAV': nav,
		'KOL-MODAL': overlay,
		'KOL-DIALOG': overlay,
		'KOL-DRAWER': overlay,
	});
};
