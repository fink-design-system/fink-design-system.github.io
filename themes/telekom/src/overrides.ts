import type { FinkThemeTools } from '@fink-ui/components';

/*
 * Stil-Adaption „Telekom Scale“: Nachbildung der Scale-Komponenten, nicht nur der Farben. Alle Maße, Abstände,
 * Gewichte und Zustände sind aus @telekom/scale-components 3.0.0-beta.162 abgelesen (Komponenten-CSS und im
 * Browser gemessene Werte), Farben aus dessen Token-Satz hell und dunkel (--telekom-color-*). Schriften, Logos
 * und Icons des Vorbilds sind nicht enthalten; statt TeleNeo läuft die Systemschrift aus tokens/telekom.json.
 *
 * Kennzeichen von Scale, die hier nachgebaut sind:
 * - Buttons 44 px hoch, 20 px Innenabstand, fett; Sekundär als graue Kontur, Ghost in Linkblau, Deaktiviert grau.
 * - Eingabefelder mit schwebendem Label im Feld; Hilfe- und Fehlertext 12 px fett unter dem Feld.
 * - Checkbox 20 px, Radio mit weißem Innenring, Switch 56 × 32 px mit Schatten-Knopf.
 * - Meldungen als getönte Fläche ohne Rahmen, Akzentfarbe nur im Icon.
 * - Tabs mit 2 px Unterstrich über die ganze Reiterbreite, Akkordeon ohne Kasten mit großer Überschrift.
 * - Tabelle kompakt mit grauer Kopfzeile in 12 px, Pagination als zusammenhängende Leiste.
 */

/** Scale-Farben, die es als Fink-Token nicht gibt, je Schema (Scale data-mode light/dark). */
const palette = `
@layer kol-theme-global {
	:host {
		--scale-text: light-dark(#000000, #ffffff);
		--scale-text-additional: light-dark(hsl(0 0% 0% / 0.65), hsl(0 0% 100% / 0.65));
		--scale-text-disabled: light-dark(hsl(0 0% 0% / 0.4), hsl(0 0% 100% / 0.3));
		--scale-link: light-dark(#2238df, #7d94f9);
		--scale-link-hovered: light-dark(#0819bd, #aabcfd);
		--scale-focus: light-dark(#2238df, #7d94f9);
		--scale-border: light-dark(hsl(0 0% 0% / 0.44), hsl(0 0% 100% / 0.4));
		--scale-border-hovered: light-dark(hsl(0 0% 0% / 0.71), hsl(0 0% 100% / 0.54));
		--scale-fill-hovered: light-dark(hsl(0 0% 0% / 0.07), hsl(0 0% 100% / 0.14));
		--scale-fill-pressed: light-dark(hsl(0 0% 0% / 0.21), hsl(0 0% 100% / 0.27));
		--scale-ui-disabled: light-dark(#d0d0d2, #2b2b2d);
		--scale-ui-faint: light-dark(#dfdfe1, #39393c);
		--scale-ui-subtle: light-dark(#efeff0, #1c1c1e);
		--scale-surface: light-dark(#ffffff, #151517);
		--scale-primary: light-dark(#e20074, #f61488);
		--scale-primary-hovered: light-dark(#c00063, #ec59a5);
		--scale-primary-pressed: light-dark(#9e0051, #f287bf);
		/* Scale setzt dunkel Weiß auf #f61488 (3,8:1); für WCAG 1.4.3 hier Schwarz (5,6:1). */
		--scale-on-primary: light-dark(#ffffff, #000000);
		--scale-danger: #e82010;
		--scale-danger-text: light-dark(#d91308, #f84934);
		--scale-info-text: light-dark(#2238df, #7d94f9);
		--scale-success-text: light-dark(#008653, #00b367);
		--scale-warning-text: light-dark(#b63d00, #f97012);
		--scale-info-subtle: light-dark(#d3d7f9, #131f7b);
		--scale-success-subtle: light-dark(#ccf0e1, #004829);
		--scale-warning-subtle: light-dark(#fee2d0, #642d07);
		--scale-danger-subtle: light-dark(#fad2cf, #5d0d06);
		--scale-radius: 8px;
		--scale-radius-small: 4px;
		--scale-radius-large: 12px;
		--scale-focus-outline: 2px solid var(--scale-focus);
	}
}`;

/** Fokus wie in Scale: 2 px Linkblau, 1 px Abstand. Ohne Layer, weil KoliBri die Umrisse teils ungelayert setzt. */
const focus = `
:focus,
:focus *,
:focus-within {
	outline-color: var(--scale-focus);
}`;

/*
 * Buttons (scale-button): 44 px hoch, Innenabstand 0 20 px, 16/20 px fett, Radius 8 px. Hover und Pressed
 * ändern nur die Füllung, ohne KoliBris Hover-Kontur und Schatten.
 */
const buttons = (b: '.kol-button' | '.kol-link') => `
@layer kol-theme-component {
	${b}__text {
		min-height: 44px;
		padding: 0 20px;
		border-width: 1px;
		border-radius: var(--scale-radius);
		font-size: 1rem;
		line-height: 1.25rem;
		font-weight: 700;
		box-shadow: none;
		transition: background-color 200ms cubic-bezier(0.4, 0, 0.6, 1), border-color 200ms cubic-bezier(0.4, 0, 0.6, 1);
	}
	${b}--primary {
		--text-background-color: var(--scale-primary);
		--text-border-color: var(--scale-primary);
		--text-color: var(--scale-on-primary);
	}
	${b}--secondary,
	${b}--tertiary,
	${b}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--scale-border);
		--text-color: var(--scale-text);
	}
	${b}--ghost {
		--text-background-color: transparent;
		--text-border-color: transparent;
		--text-color: var(--scale-link);
	}
	${b}--ghost ${b}__text {
		padding: 0 8px;
	}
	${b}--danger {
		--text-background-color: var(--scale-danger-text);
		--text-border-color: var(--scale-danger-text);
		--text-color: var(--scale-on-primary);
	}
	${b}--hide-label ${b}__text {
		min-width: 44px;
		padding: 0 12px;
	}
	${b} ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover ${b}__text {
		outline: none;
		box-shadow: none;
	}
	${b}--primary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--scale-primary-hovered);
		--text-border-color: var(--scale-primary-hovered);
		--text-color: var(--scale-on-primary);
	}
	${b}--primary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active {
		--text-background-color: var(--scale-primary-pressed);
		--text-border-color: var(--scale-primary-pressed);
	}
	${b}--secondary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${b}--tertiary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${b}--normal ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--scale-fill-hovered);
		--text-border-color: var(--scale-border-hovered);
		--text-color: var(--scale-text);
	}
	${b}--secondary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${b}--tertiary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${b}--normal ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active {
		--text-background-color: var(--scale-fill-pressed);
	}
	${b}--ghost ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--scale-fill-hovered);
		--text-border-color: transparent;
		--text-color: var(--scale-link-hovered);
	}
	${b}--danger ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: color-mix(in srgb, var(--scale-danger-text) 85%, var(--scale-text));
		--text-border-color: color-mix(in srgb, var(--scale-danger-text) 85%, var(--scale-text));
	}
	${b}__interactive-element:is(:disabled, [aria-disabled="true"]) {
		opacity: 1;
		--text-background-color: var(--scale-ui-disabled);
		--text-border-color: var(--scale-ui-disabled);
		--text-color: var(--scale-text-disabled);
	}
	${b}--secondary ${b}__interactive-element:is(:disabled, [aria-disabled="true"]),
	${b}--normal ${b}__interactive-element:is(:disabled, [aria-disabled="true"]),
	${b}--ghost ${b}__interactive-element:is(:disabled, [aria-disabled="true"]) {
		--text-background-color: transparent;
	}
	${b}__interactive-element:focus ${b}__text {
		outline: var(--scale-focus-outline);
		outline-offset: 1px;
		border-radius: var(--scale-radius);
	}
}`;

/*
 * Eingabefelder (scale-text-field, scale-textarea, scale-dropdown-select): Rahmen 1 px, Radius 8 px, 44 px hoch.
 * Das Label sitzt im Feld (16 px, 65 % Textfarbe) und rückt bei Fokus oder Wert nach oben (12 px fett).
 * Umsetzung ohne absolute Positionierung: Label und Eingabe bleiben untereinander im Fluss, den Rahmen zeichnet
 * ::before über beide Zeilen. Ein langes Label bricht um und das Feld wächst mit (WCAG 1.4.4, 1.4.12).
 * KoliBri meldet einen Wert über die Klasse has-value. Fehler: 2 px Rahmen in Rot, Meldung 12 px fett darunter.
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
		border: 1px solid var(--scale-border);
		border-radius: var(--scale-radius);
		transition: border-color 200ms cubic-bezier(0.4, 0, 0.6, 1), background-color 200ms cubic-bezier(0.4, 0, 0.6, 1);
	}
	.kol-form-field:hover::before {
		border-color: var(--scale-border-hovered);
		background-color: var(--scale-fill-hovered);
	}
	.kol-form-field:focus-within::before {
		border-color: var(--scale-border-hovered);
		outline: var(--scale-focus-outline);
		outline-offset: 1px;
	}
	.kol-form-field__label {
		grid-row: 1;
		grid-column: 1;
		z-index: 1;
		margin: 0;
		padding: 14px 32px 0 12px;
		color: var(--scale-text-additional);
		font-size: 1rem;
		line-height: 1rem;
		font-weight: 500;
		overflow-wrap: anywhere;
		transition: padding 200ms cubic-bezier(0.4, 0, 0.6, 1), font-size 200ms cubic-bezier(0.4, 0, 0.6, 1);
	}
	.kol-form-field:focus-within .kol-form-field__label,
	.kol-form-field.has-value .kol-form-field__label,
	.kol-form-field--has-value .kol-form-field__label,
	.kol-form-field:has(.kol-input[placeholder]) .kol-form-field__label {
		padding-top: 5px;
		font-size: 0.75rem;
		font-weight: 700;
	}
	.kol-form-field__input {
		grid-row: 2;
		grid-column: 1;
		z-index: 1;
	}
	.kol-form-field__msg {
		grid-row: 3;
		grid-column: 1;
		margin-top: 4px;
	}
	.kol-form-field__counter {
		grid-row: 4;
		grid-column: 1;
		margin-top: 4px;
	}
	.kol-form-field__hint {
		grid-row: 5;
		grid-column: 1;
		margin-top: 4px;
	}
	/* Inline-Kinder (Eingabe, Select-Gruppe) ohne Unterlängen-Platz der Textzeile. */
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
	.kol-input {
		display: block;
		min-height: 0;
		height: auto;
		padding: 0 32px 3px 12px;
		border: 0;
		color: var(--scale-text);
		font-size: 1rem;
		line-height: 1.25rem;
	}
	.kol-form-field:not(:focus-within, .has-value, .kol-form-field--has-value, :has(.kol-input[placeholder])) .kol-input {
		height: 14px;
		padding-block: 0;
	}
	.kol-input:focus {
		outline: none;
	}
	.kol-form-field--disabled::before,
	.kol-form-field--disabled:hover::before {
		border-color: light-dark(hsl(0 0% 0% / 0.14), hsl(0 0% 100% / 0.14));
		background-color: transparent;
	}
	.kol-form-field--disabled .kol-form-field__label {
		opacity: 1;
		color: var(--scale-text-disabled);
	}
	.kol-form-field__hint {
		display: flex;
		gap: 4px;
		align-items: flex-start;
		color: var(--scale-link);
		font-size: 0.75rem;
		line-height: 1rem;
		font-style: normal;
		font-weight: 700;
	}
	.kol-form-field__hint::before {
		content: '';
		flex: none;
		width: 12px;
		height: 12px;
		margin-top: 2px;
		background-color: currentColor;
		mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21Zm0 1.75a8.75 8.75 0 1 0 0 17.5 8.75 8.75 0 0 0 0-17.5Zm1 7v7.5h-2v-7.5h2Zm-1-4a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z'/%3E%3C/svg%3E") center / contain no-repeat;
	}
	.kol-form-field--error:not(.kol-form-field--hide-msg) {
		padding-left: 0;
		border-left: 0;
	}
	.kol-form-field--error::before,
	.kol-form-field--error:hover::before {
		border: 2px solid var(--scale-danger);
	}
	.kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error,
	.kol-form-field__msg {
		gap: 4px;
		align-items: flex-start;
		color: var(--scale-danger-text);
		background: transparent;
		font-size: 0.75rem;
		line-height: 1rem;
		font-weight: 700;
	}
	.kol-form-field__msg .kol-alert__icon {
		width: 12px;
		height: 16px;
		color: currentColor;
		font-size: 0.75rem;
	}
	.kol-form-field__counter {
		justify-self: end;
		color: var(--scale-text-additional);
		font-size: 0.75rem;
		font-weight: 700;
	}
}`;

/** Textarea (scale-textarea): Label oben im Feld, Text darunter; leer bleibt die Zeile für den Text stehen. */
const textarea = `
@layer kol-theme-component {
	.kol-form-field:not(:focus-within, .has-value, .kol-form-field--has-value, :has(.kol-input[placeholder])) .kol-input {
		height: auto;
		padding-block: 6px;
	}
	.kol-input {
		padding: 6px 32px 6px 12px;
	}
}`;

/** Single-Select und Combobox: Chevron rechts im Feld wie bei scale-dropdown-select; Liste als Scale-Flyout. */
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
		width: 44px;
		height: 44px;
	}
	/* Der Löschen-Button (KoliBri 5.0.0-beta.7) sitzt am Ende der Gruppe; links neben dem Chevron halten, sonst verdeckt ihn der Chevron. */
	.kol-single-select__delete {
		margin-inline-end: 44px;
	}
	.kol-custom-suggestions-toggle {
		color: var(--scale-text);
	}
	.kol-custom-suggestions-options-group {
		margin-top: 4px;
		padding: 4px 0;
		border: 0;
		border-radius: var(--scale-radius);
		background-color: var(--scale-surface);
		box-shadow: 0 8px 32px hsl(0 0% 0% / 0.1), 0 4px 8px hsl(0 0% 0% / 0.1);
	}
	.kol-custom-suggestions-option {
		padding: 10px 12px;
		color: var(--scale-text);
	}
	.kol-custom-suggestions-option:hover,
	.kol-custom-suggestions-option--highlighted {
		background-color: var(--scale-fill-hovered);
	}
	.kol-custom-suggestions-option[aria-selected="true"] {
		color: var(--scale-primary);
		font-weight: 700;
	}
	.kol-custom-suggestions-option:not(.kol-custom-suggestions-option--disabled):focus {
		color: var(--scale-text);
		background-color: var(--scale-fill-hovered);
		outline: var(--scale-focus-outline);
		outline-offset: -2px;
	}
}`;

/*
 * Checkbox (scale-checkbox): 20 × 20 px, Rahmen 1 px, Radius 4 px; gewählt Magenta mit weißem Haken.
 * Label 16 px, Abstand 8 px. Switch (scale-switch): 56 × 32 px, Radius 16 px, weißer Knopf 28 px mit Schatten.
 */
const checkbox = `
@layer kol-theme-component {
	.kol-checkbox--variant-default {
		width: 20px;
		min-width: 20px;
	}
	.kol-checkbox--variant-default .kol-input {
		width: 20px;
		height: 20px;
		min-width: 20px;
		min-height: 20px;
		border: 1px solid var(--scale-border);
		border-radius: var(--scale-radius-small);
		background-color: transparent;
	}
	.kol-checkbox .kol-input:not(:disabled):hover {
		box-shadow: none;
		border-color: var(--scale-border-hovered);
		background-color: var(--scale-fill-hovered);
	}
	.kol-checkbox .kol-input:checked,
	.kol-checkbox .kol-input:indeterminate,
	.kol-checkbox .kol-input:checked:not(:disabled):hover {
		border-color: var(--scale-primary);
		background-color: var(--scale-primary);
	}
	.kol-checkbox .kol-input:checked:not(:disabled):hover {
		border-color: var(--scale-primary-hovered);
		background-color: var(--scale-primary-hovered);
	}
	.kol-checkbox--variant-default .kol-checkbox__icon {
		color: var(--scale-on-primary);
		font-size: 14px;
	}
	.kol-checkbox .kol-input:focus {
		outline: var(--scale-focus-outline);
		outline-offset: 1px;
	}
	.kol-form-field--error .kol-checkbox .kol-input:not(:checked) {
		border: 2px solid var(--scale-danger);
	}
	.kol-field-control--label-align-right:not(.kol-input-checkbox__field-control--variant-button) .kol-field-control__label {
		padding-left: 8px;
	}
	.kol-field-control__label {
		font-size: 1rem;
		line-height: 1.375rem;
		color: var(--scale-text);
	}
	.kol-checkbox--variant-switch {
		width: 56px;
		height: 32px;
	}
	.kol-checkbox--variant-switch .kol-input,
	.kol-checkbox--variant-switch .kol-input:focus {
		width: 56px;
		height: 32px;
		border: 0;
		border-radius: 16px;
		background-color: var(--scale-ui-faint);
	}
	.kol-checkbox--variant-switch .kol-input:checked {
		background-color: var(--scale-primary);
	}
	.kol-checkbox--variant-switch .kol-input::before {
		top: 2px;
		left: 2px;
		width: 28px;
		height: 28px;
		border: 1px solid hsl(0 0% 0% / 0.04);
		border-radius: 50%;
		background-color: #ffffff;
		box-shadow: 0 0 2px hsl(0 0% 0% / 0.24), 0 2px 4px hsl(0 0% 0% / 0.24), 0 4px 12px hsl(0 0% 0% / 0.26);
	}
	.kol-checkbox--variant-switch .kol-input:checked::before {
		left: 26px;
		transform: none;
	}
	.kol-checkbox--variant-switch .kol-checkbox__icon {
		color: var(--scale-primary);
		font-size: 12px;
	}
	.kol-checkbox--variant-switch .kol-input:focus {
		outline: var(--scale-focus-outline);
		outline-offset: 1px;
	}
}`;

/** Radio (scale-radio-button): 20 px, Rahmen 1 px; gewählt Magenta-Füllung mit 3 px weißem Innenring. */
const radio = `
@layer kol-theme-component {
	.kol-form-field__label--legend {
		position: static;
		margin-bottom: 8px;
		color: var(--scale-text);
		font-size: 1rem;
		font-weight: 700;
		line-height: 1.375rem;
	}
	.kol-input-radio__input {
		width: 20px;
		height: 20px;
		min-width: 20px;
		min-height: 20px;
		border: 1px solid var(--scale-border);
		background-color: transparent;
	}
	.kol-input-radio__input:not(:disabled):hover {
		box-shadow: none;
		border-color: var(--scale-border-hovered);
		background-color: var(--scale-fill-hovered);
	}
	.kol-input-radio__input:checked,
	.kol-input-radio__input:checked:not(:disabled):hover {
		border: 3px solid var(--scale-surface);
		background-color: var(--scale-primary);
		box-shadow: 0 0 0 1px var(--scale-primary);
	}
	.kol-input-radio__input:checked::before {
		display: none;
	}
	.kol-input-radio__input:focus {
		outline: var(--scale-focus-outline);
		outline-offset: 2px;
	}
	.kol-field-control--label-align-right .kol-field-control__label {
		padding-left: 8px;
	}
	.kol-field-control__label {
		font-weight: 500;
		color: var(--scale-text);
	}
}`;

/*
 * Meldungen (scale-notification): getönte Fläche ohne Rahmen und Schatten, Radius 8 px; Icon 20 px in der
 * Akzentfarbe in einer 48 px breiten Spalte, Überschrift 16/20 px fett.
 */
const alert = `
@layer kol-theme-component {
	.kol-alert--variant-card {
		gap: 0;
		padding: 16px 48px 16px 0;
		border: 0;
		border-radius: var(--scale-radius);
		filter: none;
		background-color: var(--alert-surface);
		--kol-surface: var(--alert-surface);
		grid-template: 'icon heading close' min-content 'icon content content' min-content / 48px 1fr min-content;
	}
	.kol-alert--variant-card .kol-alert__heading,
	.kol-alert--variant-card .kol-alert__icon {
		min-height: 20px;
	}
	.kol-alert--variant-card.kol-alert--type-info,
	.kol-alert--variant-card.kol-alert--type-default {
		--alert-accent-color: var(--scale-info-text);
		--alert-surface: var(--scale-info-subtle);
	}
	.kol-alert--variant-card.kol-alert--type-success {
		--alert-accent-color: var(--scale-success-text);
		--alert-surface: var(--scale-success-subtle);
	}
	.kol-alert--variant-card.kol-alert--type-warning {
		--alert-accent-color: var(--scale-warning-text);
		--alert-surface: var(--scale-warning-subtle);
	}
	.kol-alert--variant-card.kol-alert--type-error {
		--alert-accent-color: var(--scale-danger-text);
		--alert-surface: var(--scale-danger-subtle);
	}
	.kol-alert--variant-card .kol-alert__icon {
		grid-area: icon;
		justify-self: center;
		align-self: start;
		padding: 0;
		width: 20px;
		height: 20px;
		font-size: 20px;
		color: var(--alert-accent-color);
		background: transparent;
	}
	.kol-alert--variant-card .kol-alert__heading {
		grid-area: heading;
		padding: 0;
		color: var(--scale-text);
		background: transparent;
		font-size: 1rem;
		line-height: 1.25rem;
		font-weight: 700;
	}
	.kol-alert--variant-card .kol-alert__content {
		grid-area: content;
		padding: 4px 0 0;
		color: var(--scale-text);
		background: transparent;
		--kol-surface: transparent;
		font-size: 1rem;
		line-height: 1.375rem;
	}
	.kol-alert--variant-card .kol-alert__closer {
		--text-color: var(--scale-text);
	}
	.kol-alert--variant-msg .kol-alert__icon {
		color: var(--alert-accent-color);
	}
}`;

/** Karte (scale-card): weiße Fläche, Radius 12 px, Schatten raised-standard, Innenabstand 24 px, ohne Rahmen. */
const card = `
@layer kol-theme-component {
	.kol-card {
		border: 0;
		border-radius: var(--scale-radius-large);
		background-color: var(--scale-surface);
		box-shadow: 0 8px 32px hsl(0 0% 0% / 0.1), 0 4px 8px hsl(0 0% 0% / 0.1);
	}
	.kol-card__header,
	.kol-card__content,
	.kol-card__footer {
		padding-inline: 24px;
	}
	.kol-card__header {
		padding-top: 24px;
	}
	.kol-card__content:last-child,
	.kol-card__footer {
		padding-bottom: 24px;
	}
	.kol-card .kol-headline {
		font-size: 1.25rem;
		line-height: 1.75rem;
		font-weight: 800;
	}
}`;

/** Tag (scale-tag): 24 px hoch, Fläche ui-faint, 14 px fett, Radius 4 px, Innenabstand 0 8 px. */
const badge = `
@layer kol-theme-component {
	.kol-badge {
		min-height: 24px;
		padding: 0 8px;
		border-radius: var(--scale-radius-small);
		font-size: 0.875rem;
		line-height: 0.875rem;
		font-weight: 700;
		align-items: center;
	}
	.kol-badge__label {
		padding: 0;
	}
}`;

/*
 * Tabs (scale-tab-nav): Reiter 16 px fett, Innenabstand 16 12 px, Textfarbe; gewählt Magenta mit 2 px
 * Unterstrich über die ganze Reiterbreite. Unter der Leiste eine 1 px Linie in ui-faint.
 */
const tabs = `
@layer kol-theme-component {
	.kol-tabs--align-top,
	.kol-tabs--align-bottom {
		--button-group-gap: 0;
	}
	.kol-tabs__button-group {
		border-bottom: 1px solid var(--scale-ui-faint);
		background-color: transparent;
	}
	.kol-tabs .kol-button {
		color: var(--scale-text);
		font-size: 1rem;
		line-height: 1rem;
		font-weight: 700;
	}
	.kol-tabs .kol-button .kol-button__text {
		min-height: 48px;
		padding: 16px 12px;
		border: 0;
		border-radius: var(--scale-radius-small) var(--scale-radius-small) 0 0;
		background: transparent;
		box-shadow: inset 0 -2px 0 transparent;
	}
	.kol-tabs .kol-button:not(.kol-tabs .kol-button.selected) .kol-span__container,
	.kol-tabs .kol-button.selected .kol-span__container {
		padding-bottom: 0;
		border-bottom: 0;
	}
	.kol-tabs .kol-button.selected {
		color: var(--scale-primary);
	}
	.kol-tabs .kol-button.selected .kol-button__text {
		box-shadow: inset 0 -2px 0 var(--scale-primary);
	}
	.kol-tabs .kol-button:not([class*="--disabled"]):not(:has(:disabled, [aria-disabled="true"])):hover {
		color: var(--scale-primary-hovered);
	}
	.kol-tabs .kol-button:not(.selected):hover .kol-button__text {
		box-shadow: inset 0 -1px 0 var(--scale-border-hovered);
	}
	.kol-tabs__content {
		padding: 16px 0;
	}
}`;

/*
 * Akkordeon (scale-collapsible): kein Kasten und keine Trennlinie; Chevron 24 px in Textfarbe links,
 * Überschrift 20/28 px extrafett, Inhalt eingerückt (34 px) mit 16 px Abstand oben und 24 px unten.
 */
const accordion = `
@layer kol-theme-component {
	.kol-accordion {
		border-radius: 0;
		box-shadow: none;
		background: transparent;
	}
	.kol-accordion:not(.kol-accordion--disabled):focus-within {
		outline: none;
	}
	.kol-accordion__heading {
		min-height: 44px;
		padding: 0;
		border-bottom: 0;
		align-items: center;
		border-radius: var(--scale-radius-small);
	}
	.kol-accordion__heading:focus-visible {
		outline: var(--scale-focus-outline);
	}
	.kol-accordion__heading .kol-span__container {
		gap: 8px;
		color: var(--scale-text);
		font-size: 1.25rem;
		line-height: 1.75rem;
		font-weight: 800;
	}
	.kol-accordion__heading .kol-icon {
		width: 24px;
		color: var(--scale-text);
		font-size: 1rem;
	}
	.kol-accordion__content {
		padding: 16px 48px 24px 34px;
		background: transparent;
		--kol-surface: transparent;
	}
}`;

/** Tabelle (scale-table): Kopf 12 px fett in ui-subtle, 32 px Zeilenhöhe; Zellen 8 px Innenabstand, 1 px Linie. */
const table = `
@layer kol-theme-component {
	.kol-table__cell {
		padding: 8px;
		border: 0;
		border-bottom: 1px solid var(--scale-ui-faint);
		color: var(--scale-text);
		font-size: 1rem;
	}
	.kol-table__cell--header {
		padding: 0 8px;
		border: 0;
		background-color: var(--scale-ui-subtle);
		color: var(--scale-text);
		font-size: 0.75rem;
		line-height: 2rem;
		font-weight: 700;
	}
	.kol-table {
		border-collapse: collapse;
		border-spacing: 0;
	}
	/* KoliBri trennt Zellen mit 8 px Streifen in Flächenfarbe (::before/::after); Scale hat keine. */
	.kol-table__cell::before,
	.kol-table__cell::after {
		display: none;
	}
	.kol-table__head-row:nth-child(1 of .kol-table__head-row) .kol-table__cell {
		padding: 0 8px;
	}
	.kol-table__caption {
		font-weight: 800;
	}
}`;

/** Brotkrumen (scale-breadcrumb): 14 px, Links ohne Unterstrich in 65 % Textfarbe, aktuelle Seite fett. */
const breadcrumb = `
@layer kol-theme-component {
	.kol-breadcrumb__list {
		gap: 0;
		font-size: 0.875rem;
		align-items: center;
	}
	.kol-breadcrumb__list-element {
		gap: 0;
		align-items: center;
	}
	.kol-breadcrumb .kol-link__interactive-element,
	.kol-breadcrumb .kol-link__interactive-element .kol-span__label {
		color: var(--scale-text-additional);
		text-decoration-line: none;
		font-size: 0.875rem;
	}
	.kol-breadcrumb .kol-link__interactive-element {
		padding: 4px 8px;
		border-radius: var(--scale-radius);
	}
	.kol-breadcrumb .kol-link__interactive-element:hover,
	.kol-breadcrumb .kol-link__interactive-element:hover .kol-span__label {
		color: var(--scale-text);
	}
	.kol-breadcrumb__list-element-span {
		padding: 4px 8px;
		color: var(--scale-text);
		font-weight: 700;
	}
	.kol-breadcrumb__separator {
		color: var(--scale-text-additional);
		font-size: 0.625rem;
	}
}`;

/*
 * Pagination (scale-pagination): eine zusammenhängende Leiste aus 44 px Feldern mit 1 px Rahmen in ui-faint,
 * außen Radius 8 px; Pfeile in 65 % Textfarbe, aktuelle Seite in Magenta.
 */
const pagination = `
@layer kol-theme-component {
	.kol-pagination__navigation-list {
		gap: 0;
	}
	.kol-pagination .kol-button__text {
		min-width: 44px;
		min-height: 44px;
		padding: 0 8px;
		margin-right: -1px;
		border: 1px solid var(--scale-ui-faint);
		border-radius: 0;
		background-color: transparent;
		color: var(--scale-text-additional);
		font-size: 0.75rem;
		font-weight: 500;
	}
	.kol-pagination__navigation-list > :first-child .kol-button__text {
		border-radius: var(--scale-radius) 0 0 var(--scale-radius);
	}
	.kol-pagination__navigation-list > :last-child .kol-button__text {
		border-radius: 0 var(--scale-radius) var(--scale-radius) 0;
	}
	.kol-pagination .kol-button__interactive-element:not([disabled], [aria-disabled="true"]):hover .kol-button__text {
		background-color: var(--scale-fill-hovered);
		color: var(--scale-text);
		outline: none;
		box-shadow: none;
	}
	.kol-pagination__button--selected.kol-button .kol-button__text {
		border: 1px solid var(--scale-ui-faint);
		background-color: transparent;
		color: var(--scale-primary);
		font-weight: 700;
	}
	.kol-pagination__button.kol-button--disabled .kol-button__text {
		color: var(--scale-text-disabled);
	}
	.kol-pagination__entries {
		color: var(--scale-text);
		font-size: 0.75rem;
		font-weight: 500;
	}
}`;

/** Link (scale-link): Linkblau, dauerhaft unterstrichen; Hover dunkleres Blau. */
const link = `
@layer kol-theme-component {
	.kol-link__interactive-element,
	.kol-link__interactive-element .kol-span__label {
		color: var(--scale-link);
		text-decoration-line: underline;
	}
	.kol-link__interactive-element:hover,
	.kol-link__interactive-element:hover .kol-span__label {
		color: var(--scale-link-hovered);
	}
	.kol-link__interactive-element:visited,
	.kol-link__interactive-element:visited .kol-span__label {
		color: light-dark(#7e2bb9, #c38bf0);
	}
}`;

/** Fortschritt (scale-progress-bar): Label links, Prozent rechts darüber; 6 px Balken mit runden Enden. */
const progress = `
@layer kol-theme-component {
	.kol-progress__bar {
		grid-template-areas: 'LABEL VALUE UNIT' 'BAR BAR BAR';
		grid-template-columns: 1fr auto auto;
		row-gap: 0;
		font-size: 1rem;
		font-weight: 500;
	}
	.kol-progress__bar-label,
	.kol-progress__bar-value,
	.kol-progress__bar-unit {
		padding-block: 12px;
		line-height: 1rem;
	}
	.kol-progress__bar svg {
		width: 100%;
		height: 6px;
	}
	.kol-progress__bar-background,
	.kol-progress__bar-border,
	.kol-progress__bar-progress {
		y: 0;
		height: 6px;
		rx: 3px;
	}
	.kol-progress__bar-background {
		fill: var(--scale-ui-faint);
		stroke: none;
	}
	.kol-progress__bar-border {
		fill: transparent;
		stroke: none;
	}
	.kol-progress__bar-progress {
		fill: var(--scale-primary);
		stroke: none;
	}
}`;

/** Navigation (scale-sidebar-nav): Hover/Pressed als state-fill, aktiver Eintrag mit Magenta-Kante. */
const nav = `
@layer kol-theme-component {
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-link__interactive-element,
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-button__interactive-element {
		border-left-color: var(--scale-primary);
	}
	.kol-nav__entry-wrapper:hover {
		background-color: var(--scale-fill-hovered);
	}
	.kol-nav__entry-wrapper:active {
		background-color: var(--scale-fill-pressed);
	}
}`;

/** Dialog und Drawer (scale-modal): Radius 12 px, Schatten overlay, Überschrift 20 px extrafett. */
const overlay = `
@layer kol-theme-component {
	:host {
		--border-radius: var(--scale-radius-large);
	}
}`;

const FLOATING_FIELDS = ['KOL-INPUT-TEXT', 'KOL-INPUT-EMAIL', 'KOL-INPUT-PASSWORD', 'KOL-INPUT-NUMBER', 'KOL-INPUT-DATE'] as const;

export const telekomOverrides = (tools: FinkThemeTools) => {
	const { mergeOverrides, sharedOverrides } = tools;
	return mergeOverrides(sharedOverrides, {
		GLOBAL: `${palette}\n${focus}`,
		...Object.fromEntries(FLOATING_FIELDS.map((key) => [key, floatingField])),
		'KOL-TEXTAREA': `${floatingField}\n${textarea}`,
		'KOL-SINGLE-SELECT': `${floatingField}\n${selectField}`,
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
