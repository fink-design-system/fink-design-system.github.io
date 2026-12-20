import type { FinkThemeTools } from '@fink-ui/components';

/*
 * Stil-Adaption „Tegel“ (Scania): Nachbildung der Komponenten, nicht nur der Farben. Maße, Abstände, Gewichte und
 * Zustände sind aus @scania/tegel 1.68.1 abgelesen (Komponenten-CSS der Web Components und im Browser gemessene
 * Werte, tds-mode-light/-dark), Farben aus dessen Farbsatz. Schriften, Logos und Icons des Vorbilds sind nicht
 * enthalten; statt Scania Sans läuft die Schrift aus tokens/tegel.json.
 *
 * Kennzeichen von Tegel, die hier nachgebaut sind:
 * - Kompakte Typografie 14/16 px; Buttons 56 px hoch (lg), Innenabstand 20 px, regulär, Radius 4 px.
 * - Eingabefelder als graue Fläche mit 1 px Linie unten, oben gerundet (4 px), 56 px hoch; Label 12 px darüber,
 *   Hilfetext 12 px darunter. Fokus: 2 px blauer Ring mit 1 px weißem Innenring, 1 px Abstand.
 * - Checkbox und Radio in Textfarbe; Toggle 44 × 24 px, aus graublau, an grün.
 * - Meldungen als graue Fläche mit 4 px Kante links in der Semantikfarbe, Fehler rot getönt.
 * - Karte weiß mit Schatten, Tabs mit 2 px Indikator, Akkordeon mit 1 px Linien, Tabelle mit grauem Kopf
 *   und grauen Zeilen.
 */

/** Tegel-Farben je Schema (tds-mode-light / tds-mode-dark). */
const palette = `
@layer kol-theme-global {
	:host {
		--tds-text: light-dark(#0e1013, #f6f7f9);
		--tds-text-subtle: light-dark(rgb(10 40 80 / 0.64), rgb(195 216 247 / 0.72));
		--tds-helper: light-dark(rgb(4 21 48 / 0.72), rgb(195 216 247 / 0.72));
		--tds-layer-01: light-dark(#f6f7f9, #15181d);
		--tds-layer-02: light-dark(#ffffff, #1c222b);
		--tds-header: light-dark(#e0e5eb, #3a4554);
		--tds-divider: light-dark(rgb(48 60 97 / 0.17), rgb(164 199 245 / 0.4));
		--tds-line: light-dark(rgb(7 39 88 / 0.5), rgb(170 201 246 / 0.6));
		--tds-input-border: light-dark(rgb(10 40 80 / 0.64), rgb(195 216 247 / 0.72));
		--tds-primary: light-dark(#16417f, #2a6ecf);
		--tds-primary-hovered: light-dark(#0f3263, #1d5ab6);
		--tds-primary-pressed: light-dark(#041e42, #16417f);
		--tds-link-hovered: light-dark(#16417f, #87afe8);
		--tds-on-primary: #ffffff;
		--tds-danger: #d1001b;
		--tds-danger-hovered: #ad0015;
		--tds-info: light-dark(#2a6ecf, #4a89f3);
		--tds-success: light-dark(#009e7e, #65bda5);
		--tds-warning: light-dark(#b87c14, #f1c21b);
		--tds-error: light-dark(#d1001b, #ff2340);
		--tds-error-text: light-dark(#d1001b, #ff7a8c);
		--tds-error-bg: light-dark(#ffdfe3, #4d0912);
		--tds-toggle-off: #7e90a9;
		--tds-shadow: 0 3px 3px rgb(0 0 0 / 0.15), 0 -1px 1px rgb(0 0 0 / 0.01);
		--tds-focus-outline: 2px solid var(--tds-info);
		--tds-focus-ring: 0 0 0 1px #ffffff;
	}
}`;

/** Fokus wie in Tegel: 2 px Ring in Info-Blau. Ohne Layer, weil KoliBri die Umrisse teils ungelayert setzt. */
const focus = `
:focus,
:focus *,
:focus-within {
	outline-color: var(--tds-info);
}`;

/*
 * Buttons (tds-button, size lg): 56 px hoch, Innenabstand 20 px, 14/16 px regulär, Radius 4 px, 1 px Rahmen.
 * Primär Scania-Blau, Sekundär als Kontur, Ghost ohne Rahmen, Danger rot. Deaktiviert mit 25 % Deckkraft.
 */
const buttons = (b: '.kol-button' | '.kol-link') => `
@layer kol-theme-component {
	${b}__text {
		gap: 8px;
		min-height: 56px;
		padding: 0 20px;
		border-width: 1px;
		border-radius: 4px;
		font-size: 0.875rem;
		line-height: 1rem;
		font-weight: 400;
		letter-spacing: -0.01em;
		box-shadow: none;
		transition: background-color 150ms ease-in-out, border-color 150ms ease-in-out;
	}
	${b}--primary {
		--text-background-color: var(--tds-primary);
		--text-border-color: transparent;
		--text-color: var(--tds-on-primary);
	}
	${b}--secondary,
	${b}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--tds-input-border);
		--text-color: var(--tds-text);
	}
	${b}--tertiary,
	${b}--ghost {
		--text-background-color: transparent;
		--text-border-color: transparent;
		--text-color: var(--tds-text);
	}
	${b}--danger {
		--text-background-color: var(--tds-danger);
		--text-border-color: transparent;
		--text-color: #ffffff;
	}
	${b}--hide-label ${b}__text {
		min-width: 56px;
		padding: 0 16px;
	}
	${b} ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover ${b}__text {
		outline: none;
		box-shadow: none;
	}
	${b}--primary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--tds-primary-hovered);
	}
	${b}--primary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active {
		--text-background-color: var(--tds-primary-pressed);
	}
	${b}--secondary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${b}--normal ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${b}--tertiary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${b}--ghost ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: transparent;
		--text-border-color: var(--tds-line);
		--text-color: var(--tds-text);
	}
	${b}--secondary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${b}--normal ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${b}--tertiary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${b}--ghost ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active {
		--text-border-color: var(--tds-text);
	}
	${b}--danger ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--tds-danger-hovered);
	}
	${b}__interactive-element:is(:disabled, [aria-disabled="true"]) {
		opacity: 0.25;
	}
	${b}__interactive-element:focus ${b}__text {
		outline: var(--tds-focus-outline);
		outline-offset: 1px;
		box-shadow: var(--tds-focus-ring);
	}
}`;

/*
 * Eingabefelder (tds-text-field, tds-textarea, tds-dropdown, size lg): graue Fläche, 1 px Linie unten, Radius
 * 4 4 0 0, 56 px hoch, Innenabstand 20 16 px, 14/16 px. Label 12/16 px darüber (8 px Abstand), Hilfetext 12/16 px
 * darunter (4 px Abstand). Fehler: rote Linie und roter Hilfetext.
 */
const field = `
@layer kol-theme-component {
	.kol-form-field {
		row-gap: 0;
		grid-template-columns: 1fr;
	}
	.kol-form-field__label {
		grid-row: 1;
		padding-bottom: 8px;
		color: var(--tds-text);
		font-size: 0.75rem;
		line-height: 1rem;
		font-weight: 400;
	}
	.kol-form-field__input {
		grid-row: 2;
	}
	.kol-form-field__msg {
		grid-row: 3;
		padding-top: 4px;
	}
	.kol-form-field__counter {
		grid-row: 4;
		padding-top: 4px;
	}
	.kol-form-field__hint {
		grid-row: 5;
		padding-top: 4px;
	}
	.kol-input-container {
		box-sizing: border-box;
		min-height: 56px;
		padding: 0;
		border: 0;
		border-bottom: 1px solid var(--tds-input-border);
		border-radius: 4px 4px 0 0;
		background-color: var(--tds-layer-01);
	}
	.kol-input-container:hover {
		border-bottom-color: var(--tds-text);
		background-color: var(--tds-layer-01);
	}
	.kol-input-container:focus-within {
		outline: var(--tds-focus-outline);
		outline-offset: 1px;
		box-shadow: var(--tds-focus-ring);
	}
	.kol-input-container .kol-input {
		display: block;
		min-height: 55px;
		padding: 20px 16px;
		color: var(--tds-text);
		font-size: 0.875rem;
		line-height: 1rem;
		letter-spacing: -0.01em;
	}
	.kol-input:focus {
		outline: none;
	}
	.kol-input::placeholder {
		color: var(--tds-text-subtle);
	}
	.kol-form-field__hint {
		color: var(--tds-helper);
		font-size: 0.75rem;
		line-height: 1rem;
		font-style: normal;
	}
	.kol-form-field--error:not(.kol-form-field--hide-msg) {
		padding-left: 0;
		border-left: 0;
	}
	.kol-form-field--error .kol-input-container,
	.kol-form-field--error .kol-input-container:hover {
		border-bottom-color: var(--tds-error);
	}
	.kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error,
	.kol-form-field__msg {
		gap: 8px;
		align-items: flex-start;
		color: var(--tds-error-text);
		background: transparent;
		font-size: 0.75rem;
		line-height: 1rem;
		font-weight: 400;
	}
	.kol-form-field__msg .kol-alert__icon {
		width: 16px;
		height: 16px;
		color: currentColor;
		font-size: 0.875rem;
	}
	.kol-form-field--disabled .kol-form-field__label,
	.kol-form-field--disabled .kol-input-container {
		opacity: 0.38;
	}
	.kol-form-field__counter {
		justify-self: end;
		color: var(--tds-helper);
		font-size: 0.75rem;
	}
}`;

/** Textarea (tds-textarea): Innenabstand 16 px. */
const textarea = `
@layer kol-theme-component {
	.kol-input-container .kol-input {
		padding: 16px;
	}
}`;

/** Dropdown (tds-dropdown): Chevron rechts, Liste als weiße Fläche mit Schatten, Optionen 48 px. */
const selectField = `
@layer kol-theme-component {
	.kol-custom-suggestions-toggle {
		color: var(--tds-text);
	}
	.kol-custom-suggestions-options-group {
		margin-top: 4px;
		padding: 0;
		border: 0;
		border-radius: 0 0 4px 4px;
		background-color: var(--tds-layer-02);
		box-shadow: var(--tds-shadow);
	}
	.kol-custom-suggestions-option {
		min-height: 48px;
		padding: 16px;
		border-bottom: 1px solid var(--tds-divider);
		color: var(--tds-text);
		font-size: 0.875rem;
	}
	.kol-custom-suggestions-option:hover,
	.kol-custom-suggestions-option--highlighted {
		background-color: var(--tds-layer-01);
	}
	.kol-custom-suggestions-option[aria-selected="true"] {
		font-weight: 700;
	}
	.kol-custom-suggestions-option:not(.kol-custom-suggestions-option--disabled):focus {
		color: var(--tds-text);
		background-color: var(--tds-layer-01);
		outline: var(--tds-focus-outline);
		outline-offset: -2px;
	}
}`;

/*
 * Checkbox (tds-checkbox): 16 × 16 px Kästchen, 1 px Rahmen in Textfarbe, Radius 2 px; gewählt Textfarbe als
 * Fläche mit hellem Haken. Toggle (tds-toggle): 44 × 24 px, aus graublau, an grün, weißer Knopf 16 px.
 */
const checkbox = `
@layer kol-theme-component {
	.kol-checkbox--variant-default {
		width: 16px;
		min-width: 16px;
	}
	.kol-checkbox--variant-default .kol-input {
		width: 16px;
		height: 16px;
		min-width: 16px;
		min-height: 16px;
		border: 1px solid var(--tds-text);
		border-radius: 2px;
		background-color: transparent;
	}
	.kol-checkbox .kol-input:not(:disabled):hover {
		box-shadow: none;
	}
	.kol-checkbox--variant-default .kol-input:checked,
	.kol-checkbox--variant-default .kol-input:indeterminate,
	.kol-checkbox--variant-default .kol-input:checked:not(:disabled):hover {
		border-color: var(--tds-text);
		background-color: var(--tds-text);
	}
	.kol-checkbox--variant-default .kol-checkbox__icon {
		color: var(--tds-layer-01);
		font-size: 12px;
	}
	.kol-checkbox .kol-input:focus {
		outline: var(--tds-focus-outline);
		outline-offset: 1px;
		box-shadow: var(--tds-focus-ring);
	}
	.kol-form-field--error .kol-checkbox .kol-input:not(:checked) {
		border-color: var(--tds-error);
	}
	.kol-field-control--label-align-right:not(.kol-input-checkbox__field-control--variant-button) .kol-field-control__label {
		padding-left: 8px;
	}
	.kol-field-control__label {
		color: var(--tds-text);
		font-size: 0.875rem;
		line-height: 1rem;
	}
	.kol-checkbox--variant-switch {
		width: 44px;
		height: 24px;
	}
	.kol-checkbox--variant-switch .kol-input,
	.kol-checkbox--variant-switch .kol-input:focus {
		width: 44px;
		min-width: 44px;
		max-width: 44px;
		height: 24px;
		border: 1px solid transparent;
		border-radius: 9999px;
		background-color: var(--tds-toggle-off);
	}
	.kol-checkbox--variant-switch .kol-input:checked {
		background-color: #009e7e;
	}
	.kol-checkbox--variant-switch .kol-input::before {
		top: 3px;
		left: 3px;
		width: 16px;
		height: 16px;
		border: 0;
		border-radius: 50%;
		background-color: #ffffff;
		box-shadow: none;
	}
	.kol-checkbox--variant-switch .kol-input:checked::before {
		left: 23px;
		transform: none;
	}
	/* Tegel-Toggle ohne Symbol im Knopf; der Zustand ist an Knopfposition und Farbe erkennbar. */
	.kol-checkbox--variant-switch .kol-checkbox__icon {
		display: none;
	}
	.kol-checkbox--variant-switch .kol-input:focus {
		outline: var(--tds-focus-outline);
		outline-offset: 1px;
	}
}`;

/** Radio (tds-radio-button): 16 px, 1 px Rahmen; gewählt Textfarbe mit 6 px hellem Punkt. */
const radio = `
@layer kol-theme-component {
	.kol-form-field__label--legend {
		position: static;
		margin-bottom: 8px;
		color: var(--tds-text);
		font-size: 0.875rem;
		font-weight: 700;
		line-height: 1rem;
	}
	.kol-input-radio__input {
		width: 16px;
		height: 16px;
		min-width: 16px;
		min-height: 16px;
		border: 1px solid var(--tds-text);
		background-color: transparent;
	}
	.kol-input-radio__input:not(:disabled):hover {
		box-shadow: none;
	}
	.kol-input-radio__input:checked,
	.kol-input-radio__input:checked:not(:disabled):hover {
		border-color: var(--tds-text);
		background: radial-gradient(circle, var(--tds-layer-01) 0 3px, var(--tds-text) 3.5px);
	}
	.kol-input-radio__input:checked::before {
		display: none;
	}
	.kol-input-radio__input:focus {
		outline: var(--tds-focus-outline);
		outline-offset: 1px;
		box-shadow: var(--tds-focus-ring);
	}
	.kol-field-control--label-align-right .kol-field-control__label {
		padding-left: 8px;
	}
	.kol-field-control__label {
		color: var(--tds-text);
		font-size: 0.875rem;
	}
}`;

/*
 * Meldungen (tds-message): graue Fläche (Fehler rot getönt), Radius 4 px, 4 px Kante links in der Semantikfarbe,
 * Innenabstand 16 px; Icon 20 px, Überschrift 14/16 px fett, Text 14/16 px.
 */
const alert = `
@layer kol-theme-component {
	.kol-alert--variant-card {
		gap: 4px 16px;
		padding: 16px;
		border: 0;
		border-left: 4px solid var(--alert-accent-color);
		border-radius: 4px;
		filter: none;
		background-color: var(--alert-surface);
		--kol-surface: var(--alert-surface);
		grid-template: 'icon heading close' min-content 'icon content content' min-content / 20px 1fr min-content;
	}
	.kol-alert--variant-card.kol-alert--type-info,
	.kol-alert--variant-card.kol-alert--type-default {
		--alert-accent-color: var(--tds-info);
		--alert-surface: var(--tds-layer-01);
	}
	.kol-alert--variant-card.kol-alert--type-success {
		--alert-accent-color: var(--tds-success);
		--alert-surface: var(--tds-layer-01);
	}
	.kol-alert--variant-card.kol-alert--type-warning {
		--alert-accent-color: var(--tds-warning);
		--alert-surface: var(--tds-layer-01);
	}
	.kol-alert--variant-card.kol-alert--type-error {
		--alert-accent-color: var(--tds-error);
		--alert-surface: var(--tds-error-bg);
	}
	.kol-alert--variant-card .kol-alert__icon {
		grid-area: icon;
		align-self: start;
		padding: 0;
		width: 20px;
		height: 20px;
		font-size: 18px;
		color: var(--alert-accent-color);
		background: transparent;
	}
	.kol-alert--variant-card .kol-alert__heading {
		grid-area: heading;
		padding: 0;
		color: var(--tds-text);
		background: transparent;
		font-size: 0.875rem;
		line-height: 1rem;
		font-weight: 700;
	}
	.kol-alert--variant-card .kol-alert__content {
		grid-area: content;
		padding: 0;
		color: var(--tds-text);
		background: transparent;
		--kol-surface: transparent;
		font-size: 0.875rem;
		line-height: 1rem;
	}
	.kol-alert--variant-card .kol-alert__closer {
		--text-color: var(--tds-text);
	}
	.kol-alert--variant-msg .kol-alert__icon {
		color: var(--alert-accent-color);
	}
}`;

/** Karte (tds-card): Fläche layer-02, Radius 4 px, Schatten, ohne Rahmen, Innenabstand 16 px, Kopf 14/16 fett. */
const card = `
@layer kol-theme-component {
	.kol-card {
		border: 0;
		border-radius: 4px;
		background-color: var(--tds-layer-02);
		box-shadow: var(--tds-shadow);
		--kol-surface: var(--tds-layer-02);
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
		font-size: 0.875rem;
		line-height: 1rem;
		font-weight: 700;
	}
}`;

/** Tag (tds-tag): 24 px hoch, Innenabstand 0 8 px, Radius 4 px, 14/16 px regulär. */
const badge = `
@layer kol-theme-component {
	.kol-badge {
		min-height: 24px;
		padding: 0 8px;
		border-radius: 4px;
		font-size: 0.875rem;
		line-height: 1rem;
		font-weight: 400;
		align-items: center;
	}
	.kol-badge__label {
		padding: 0;
	}
}`;

/*
 * Tabs (tds-inline-tabs): Reiter 14/16 px fett, Innenabstand 20 8 px; nicht gewählt in gedämpftem Blaugrau,
 * gewählt in Textfarbe mit 2 px Indikator; unter der Leiste eine 1 px Linie.
 */
const tabs = `
@layer kol-theme-component {
	.kol-tabs--align-top,
	.kol-tabs--align-bottom {
		--button-group-gap: 8px;
	}
	.kol-tabs__button-group {
		border-bottom: 1px solid var(--tds-divider);
		background-color: transparent;
	}
	.kol-tabs .kol-button {
		color: var(--tds-text-subtle);
		font-size: 0.875rem;
		line-height: 1rem;
		font-weight: 700;
	}
	.kol-tabs .kol-button .kol-button__text {
		min-height: 56px;
		padding: 20px 8px;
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
		color: var(--tds-text);
	}
	.kol-tabs .kol-button.selected .kol-button__text {
		box-shadow: inset 0 -2px 0 var(--tds-info);
	}
	.kol-tabs .kol-button:not(.selected):hover {
		color: var(--tds-text);
	}
	.kol-tabs .kol-button:not(.selected):hover .kol-button__text {
		box-shadow: inset 0 -2px 0 var(--tds-text);
	}
	.kol-tabs__content {
		padding: 16px 0;
	}
}`;

/*
 * Akkordeon (tds-accordion-item): 1 px Linien oben und unten, ohne Kasten; Kopf 48 px, Innenabstand 16 px,
 * 14/16 px fett, Chevron rechts; Inhalt mit Innenabstand 8 64 32 16 px.
 */
const accordion = `
@layer kol-theme-component {
	.kol-accordion {
		border-block: 1px solid var(--tds-line);
		border-radius: 0;
		box-shadow: none;
		background: transparent;
	}
	.kol-accordion:not(.kol-accordion--disabled):focus-within {
		outline: none;
	}
	.kol-accordion__heading {
		min-height: 48px;
		padding: 0;
		border-bottom: 0;
		align-items: center;
		border-radius: 0;
	}
	.kol-accordion__heading:hover {
		background-color: var(--tds-layer-01);
	}
	.kol-accordion__heading:focus-visible {
		outline: var(--tds-focus-outline);
		outline-offset: -2px;
	}
	.kol-accordion__heading .kol-span__container {
		gap: 16px;
		padding: 16px;
		width: 100%;
		color: var(--tds-text);
		font-size: 0.875rem;
		line-height: 1rem;
		font-weight: 700;
	}
	.kol-accordion__heading .kol-icon {
		order: 1;
		margin-left: auto;
		width: 16px;
		color: var(--tds-text);
		font-size: 0.875rem;
		transform: rotate(90deg);
		transition: transform 150ms ease-in-out;
	}
	/* KoliBri zeigt geschlossen chevron-right, offen chevron-down; Tegel zeigt geschlossen nach unten, offen nach oben. */
	.kol-accordion--open .kol-accordion__heading .kol-icon {
		transform: rotate(180deg);
	}
	.kol-accordion__content {
		padding: 8px 64px 32px 16px;
		background: transparent;
		--kol-surface: transparent;
		font-size: 0.875rem;
	}
}`;

/** Tabelle (tds-table): Kopf 48 px in grey-150, 14/16 fett; Zeilen in layer-01 mit 1 px Trennlinie, Innenabstand 16 px. */
const table = `
@layer kol-theme-component {
	.kol-table {
		border-collapse: collapse;
		border-spacing: 0;
	}
	.kol-table__cell {
		padding: 16px;
		border: 0;
		border-bottom: 1px solid var(--tds-divider);
		background-color: var(--tds-layer-01);
		color: var(--tds-text);
		font-size: 0.875rem;
		line-height: 1rem;
	}
	.kol-table__cell--header,
	.kol-table__head-row:nth-child(1 of .kol-table__head-row) .kol-table__cell {
		padding: 16px;
		border: 0;
		border-bottom: 1px solid var(--tds-divider);
		background-color: var(--tds-header);
		color: var(--tds-text);
		font-weight: 700;
	}
	/* KoliBri trennt Zellen mit 8 px Streifen in Flächenfarbe (::before/::after); Tegel hat keine. */
	.kol-table__cell::before,
	.kol-table__cell::after {
		display: none;
	}
	.kol-table__caption {
		font-weight: 700;
	}
}`;

/** Brotkrumen (tds-breadcrumbs): 14 px, Links in Textfarbe ohne Unterstrich, aktuelle Seite gedämpft. */
const breadcrumb = `
@layer kol-theme-component {
	.kol-breadcrumb__list {
		font-size: 0.875rem;
		align-items: center;
	}
	.kol-breadcrumb .kol-link__interactive-element,
	.kol-breadcrumb .kol-link__interactive-element .kol-span__label {
		color: var(--tds-text);
		text-decoration-line: none;
		font-size: 0.875rem;
	}
	.kol-breadcrumb .kol-link__interactive-element:hover .kol-span__label {
		text-decoration-line: underline;
	}
	.kol-breadcrumb__list-element-span {
		color: var(--tds-text-subtle);
	}
}`;

/** Pagination (tds-table-footer): Pfeil- und Seitenbuttons ohne Rahmen, 40 px, aktuelle Seite fett unterstrichen. */
const pagination = `
@layer kol-theme-component {
	.kol-pagination .kol-button__text {
		min-width: 40px;
		min-height: 40px;
		padding: 0 8px;
		border: 0;
		border-radius: 4px;
		background-color: transparent;
		color: var(--tds-text);
		font-size: 0.875rem;
		font-weight: 400;
	}
	.kol-pagination .kol-button__interactive-element:not([disabled], [aria-disabled="true"]):hover .kol-button__text {
		background-color: var(--tds-layer-01);
		outline: none;
		box-shadow: none;
	}
	.kol-pagination__button--selected.kol-button .kol-button__text {
		background-color: transparent;
		color: var(--tds-text);
		font-weight: 700;
		box-shadow: inset 0 -2px 0 var(--tds-info);
	}
	.kol-pagination__entries {
		color: var(--tds-text);
		font-size: 0.875rem;
	}
}`;

/** Link (tds-link): Info-Blau, unterstrichen. */
const link = `
@layer kol-theme-component {
	.kol-link__interactive-element,
	.kol-link__interactive-element .kol-span__label {
		color: var(--tds-info);
		text-decoration-line: underline;
	}
	.kol-link__interactive-element:hover,
	.kol-link__interactive-element:hover .kol-span__label {
		color: var(--tds-link-hovered);
	}
	.kol-link__interactive-element:visited,
	.kol-link__interactive-element:visited .kol-span__label {
		color: light-dark(#5f36a8, #b49ae8);
	}
}`;

/** Fortschritt: 4 px Spur in grey-150, Füllung Info-Blau. */
const progress = `
@layer kol-theme-component {
	.kol-progress__bar svg {
		width: 100%;
		height: 4px;
	}
	.kol-progress__bar-background,
	.kol-progress__bar-border,
	.kol-progress__bar-progress {
		y: 0;
		height: 4px;
		rx: 2px;
	}
	.kol-progress__bar-background {
		fill: var(--tds-header);
		stroke: none;
	}
	.kol-progress__bar-border {
		fill: transparent;
		stroke: none;
	}
	.kol-progress__bar-progress {
		fill: var(--tds-info);
		stroke: none;
	}
}`;

/** Navigation (tds-side-menu): aktiver Eintrag mit blauer Kante, Hover als layer-01. */
const nav = `
@layer kol-theme-component {
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-link__interactive-element,
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-button__interactive-element {
		border-left-color: var(--tds-info);
	}
	.kol-nav__entry-wrapper:hover {
		background-color: var(--tds-layer-01);
	}
}`;

/** Modal (tds-modal): Radius 4 px. */
const overlay = `
@layer kol-theme-component {
	:host {
		--border-radius: 4px;
	}
}`;

const TEXT_FIELDS = ['KOL-INPUT-TEXT', 'KOL-INPUT-EMAIL', 'KOL-INPUT-PASSWORD', 'KOL-INPUT-NUMBER', 'KOL-INPUT-DATE'] as const;

export const tegelOverrides = (tools: FinkThemeTools) => {
	const { mergeOverrides, sharedOverrides } = tools;
	return mergeOverrides(sharedOverrides, {
		GLOBAL: `${palette}\n${focus}`,
		...Object.fromEntries(TEXT_FIELDS.map((key) => [key, field])),
		'KOL-TEXTAREA': `${field}\n${textarea}`,
		'KOL-SINGLE-SELECT': `${field}\n${selectField}`,
		'KOL-COMBOBOX': `${field}\n${selectField}`,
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
