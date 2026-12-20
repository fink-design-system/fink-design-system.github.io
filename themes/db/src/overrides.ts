import type { FinkThemeTools } from '@fink-ui/components';

/*
 * Stil-Adaption „DB UX Design System“ (Generation 3): Nachbildung der Komponenten, nicht nur der Farben. Maße,
 * Abstände, Gewichte und Zustände sind aus @db-ux/core-components 6.6.0 mit @db-ux/db-theme 7.3.1 abgelesen
 * (Komponenten-CSS und im Browser gemessene Werte), Farben aus dessen Farbsatz hell und dunkel (--db-*). Schriften,
 * Logos und Icons des Vorbilds sind nicht enthalten; statt DB Neo Screen läuft die Systemschrift aus tokens/db.json.
 *
 * Kennzeichen von DB UX, die hier nachgebaut sind:
 * - Alle Ecken eckig (Radius 0), nur Switch und Radio rund; Bedienelemente 40 px hoch.
 * - Buttons 16/24 px fett, Innenabstand 4 16 px; Primär Verkehrsrot, Sekundär als Kontur in Textfarbe, Tertiär
 *   als graue Fläche, Ghost ohne Fläche in Textfarbe. Hover und Pressed als dunklere Tönung.
 * - Eingabefelder als graue Fläche mit 1 px Rahmen, Label 12 px darüber, Info- und Fehlertext 12 px darunter.
 * - Checkbox, Radio und Switch in Textfarbe (nicht rot): 24 px, 2 px Rahmen; Radio gewählt als 6 px Ring.
 * - Meldungen mit 1 px Rahmen und heller Tönung je Semantik, Karte mit 1 px Rahmen ohne Schatten.
 * - Tabs mit 4 px rotem Balken unter dem gewählten Reiter, Akkordeon als Liste mit Trennlinien und Chevron rechts.
 * - Links in Textfarbe, dauerhaft unterstrichen; Fokus 3 px Kontur in Textfarbe.
 */

/** DB-Farben, die es als Fink-Token nicht gibt, je Schema (DB data-mode light/dark). */
const palette = `
@layer kol-theme-global {
	:host {
		--db-text: light-dark(#16181b, #edeef0);
		--db-text-subtle: light-dark(#5a5e68, #a6abb6);
		--db-border-strong: light-dark(#727782, #8a919e);
		--db-border: light-dark(#c3c7ce, #5a5e68);
		--db-level-1: light-dark(#ffffff, #16181b);
		--db-level-2: light-dark(#f3f3f5, #222428);
		--db-level-3: light-dark(#edeef0, #2e3036);
		--db-tint: light-dark(rgb(90 94 104 / 0.08), rgb(166 171 182 / 0.16));
		--db-tint-hovered: light-dark(rgb(90 94 104 / 0.24), rgb(166 171 182 / 0.24));
		--db-tint-pressed: light-dark(rgb(90 94 104 / 0.32), rgb(166 171 182 / 0.32));
		--db-inverted: light-dark(#16181b, #edeef0);
		--db-inverted-hovered: light-dark(#484b53, #a6abb6);
		--db-on-inverted: light-dark(#ffffff, #16181b);
		--db-brand: #ec0016;
		--db-brand-hovered: #7b0006;
		--db-brand-pressed: #bd000f;
		--db-brand-text: light-dark(#ef0016, #ff5357);
		--db-on-brand: #ffffff;
		--db-critical-text: light-dark(#c00010, #ff888a);
		--db-critical-icon: light-dark(#ef0016, #ff5357);
		--db-critical-border: light-dark(#ffb3b4, #c00010);
		--db-critical-bg: light-dark(#fff0f0, #500003);
		--db-critical-tint: light-dark(rgb(192 0 16 / 0.08), rgb(255 136 138 / 0.16));
		--db-informational-icon: light-dark(#257fa8, #2e9acb);
		--db-informational-border: light-dark(#89cffa, #1b6586);
		--db-informational-bg: light-dark(#ebf5fe, #062736);
		--db-successful-icon: light-dark(#4e850f, #60a114);
		--db-successful-border: light-dark(#85dd20, #3d6a09);
		--db-successful-bg: light-dark(#d9ffc4, #142901);
		--db-warning-icon: light-dark(#ad6600, #d17d00);
		--db-warning-border: light-dark(#ffb782, #8a5100);
		--db-warning-bg: light-dark(#fff1ea, #381d00);
		--db-focus-outline: 3px solid var(--db-text);
		/* DB-Bedienelemente sind 40 px hoch (KoliBri-Standard 44 px); 40 px erfüllt WCAG 2.5.8 weiterhin. */
		--a11y-min-size: 40px;
	}
}`;

/** Fokus wie in DB UX: 3 px Kontur in Textfarbe. Ohne Layer, weil KoliBri die Umrisse teils ungelayert setzt. */
const focus = `
:focus,
:focus *,
:focus-within {
	outline-color: var(--db-text);
}`;

/*
 * Buttons (db-button): 40 px hoch, Innenabstand 4 16 px, 16/24 px fett, eckig, Abstand Icon–Text 8 px.
 * Hover und Pressed ändern nur die Fläche; Deaktiviert mit 40 % Deckkraft wie im Original.
 */
const buttons = (b: '.kol-button' | '.kol-link') => `
@layer kol-theme-component {
	${b}__text {
		gap: 8px;
		min-height: 40px;
		padding: 4px 16px;
		border-width: 1px;
		border-radius: 0;
		font-size: 1rem;
		line-height: 1.5rem;
		font-weight: 700;
		box-shadow: none;
		transition: background-color 150ms cubic-bezier(0.25, 0.1, 0.25, 1);
	}
	${b}--primary {
		--text-background-color: var(--db-brand);
		--text-border-color: var(--db-brand);
		--text-color: var(--db-on-brand);
	}
	${b}--secondary,
	${b}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--db-text);
		--text-color: var(--db-text);
	}
	${b}--tertiary {
		--text-background-color: var(--db-tint);
		--text-border-color: transparent;
		--text-color: var(--db-text);
	}
	${b}--ghost {
		--text-background-color: transparent;
		--text-border-color: transparent;
		--text-color: var(--db-text);
	}
	${b}--danger {
		--text-background-color: var(--db-critical-text);
		--text-border-color: var(--db-critical-text);
		--text-color: light-dark(#ffffff, #16181b);
	}
	${b}--hide-label ${b}__text {
		min-width: 40px;
		padding: 4px 8px;
	}
	${b} ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover ${b}__text {
		outline: none;
		box-shadow: none;
	}
	${b}--primary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--db-brand-hovered);
		--text-color: var(--db-on-brand);
	}
	${b}--primary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active {
		--text-background-color: var(--db-brand-pressed);
	}
	${b}--secondary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${b}--normal ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${b}--tertiary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${b}--ghost ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--db-tint-hovered);
		--text-color: var(--db-text);
	}
	${b}--secondary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${b}--normal ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${b}--tertiary ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${b}--ghost ${b}__interactive-element:not([disabled], [aria-disabled="true"]):active {
		--text-background-color: var(--db-tint-pressed);
	}
	${b}--danger ${b}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: color-mix(in srgb, var(--db-critical-text) 80%, var(--db-text));
		--text-border-color: color-mix(in srgb, var(--db-critical-text) 80%, var(--db-text));
	}
	${b}__interactive-element:is(:disabled, [aria-disabled="true"]) {
		opacity: 0.4;
	}
	${b}__interactive-element:focus ${b}__text {
		outline: var(--db-focus-outline);
		outline-offset: 2px;
		border-radius: 0;
	}
}`;

/*
 * Eingabefelder (db-input, db-textarea, db-select): Label 12/16 px über dem Feld mit 8 px Abstand; Feld 40 px,
 * graue Fläche, 1 px Rahmen in emphasis-70, eckig, Innenabstand 0 12 px. Info- und Fehlertext 12/16 px unter
 * dem Feld (4 px Abstand), Fehler mit rotem Rahmen und roter Tönung.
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
		color: var(--db-text);
		font-size: 0.75rem;
		line-height: 1rem;
		font-weight: 400;
	}
	.kol-form-field__input {
		grid-row: 2;
	}
	.kol-form-field__msg {
		grid-row: 3;
		margin-top: 4px;
	}
	.kol-form-field__counter {
		grid-row: 4;
		margin-top: 4px;
	}
	.kol-form-field__hint {
		grid-row: 5;
		margin-top: 4px;
	}
	.kol-input-container {
		box-sizing: border-box;
		min-height: 40px;
		padding: 0 12px;
		border: 1px solid var(--db-border-strong);
		border-radius: 0;
		background-color: var(--db-tint);
		transition: background-color 150ms cubic-bezier(0.25, 0.1, 0.25, 1);
	}
	.kol-input-container:hover {
		border-color: var(--db-border-strong);
		background-color: var(--db-tint-hovered);
	}
	.kol-input-container:focus-within {
		outline: var(--db-focus-outline);
		outline-offset: 2px;
	}
	.kol-input-container .kol-input {
		display: block;
		min-height: 38px;
		height: 38px;
		padding: 0;
		color: var(--db-text);
		font-size: 1rem;
		line-height: 1.5rem;
	}
	.kol-input:focus {
		outline: none;
	}
	.kol-input::placeholder {
		color: var(--db-text-subtle);
		font-style: italic;
	}
	.kol-form-field__hint {
		display: flex;
		gap: 4px;
		align-items: flex-start;
		color: var(--db-text-subtle);
		font-size: 0.75rem;
		line-height: 1rem;
		font-style: normal;
	}
	.kol-form-field__hint::before {
		content: '';
		flex: none;
		width: 16px;
		height: 16px;
		background-color: var(--db-border-strong);
		mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm1 8h-2v7h2v-7Zm-1-4a1.25 1.25 0 1 0 0 2.5A1.25 1.25 0 0 0 12 6Z'/%3E%3C/svg%3E") center / contain no-repeat;
	}
	.kol-form-field--error:not(.kol-form-field--hide-msg) {
		padding-left: 0;
		border-left: 0;
	}
	.kol-form-field--error .kol-input-container,
	.kol-form-field--error .kol-input-container:hover {
		border-color: var(--db-critical-icon);
		background-color: var(--db-critical-tint);
	}
	.kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error,
	.kol-form-field__msg {
		gap: 4px;
		align-items: flex-start;
		color: var(--db-critical-text);
		background: transparent;
		font-size: 0.75rem;
		line-height: 1rem;
		font-weight: 400;
	}
	.kol-form-field__msg .kol-alert__icon {
		width: 16px;
		height: 16px;
		color: var(--db-critical-icon);
		font-size: 0.875rem;
	}
	.kol-form-field--disabled .kol-form-field__label,
	.kol-form-field--disabled .kol-input-container {
		opacity: 0.4;
	}
	.kol-form-field__counter {
		justify-self: end;
		color: var(--db-text-subtle);
		font-size: 0.75rem;
	}
}`;

/** Textarea (db-textarea): Innenabstand 8 12 px, Zeilenhöhe 24 px. */
const textarea = `
@layer kol-theme-component {
	.kol-input-container {
		padding: 0;
	}
	.kol-input-container .kol-input {
		height: auto;
		padding: 8px 12px;
	}
}`;

/** Select und Combobox (db-select, db-custom-select): Chevron rechts, Liste mit Ebene-1-Fläche und Schatten. */
const selectField = `
@layer kol-theme-component {
	.kol-custom-suggestions-toggle {
		color: var(--db-text);
	}
	.kol-custom-suggestions-options-group {
		margin-top: 4px;
		padding: 0;
		border: 0;
		border-radius: 0;
		background-color: var(--db-level-1);
		box-shadow: 0 0 2px -1px #00000033, 0 0 8px 1px #0000001f, 0 0 4px #00000024;
	}
	.kol-custom-suggestions-option {
		padding: 8px 12px;
		color: var(--db-text);
	}
	.kol-custom-suggestions-option:hover,
	.kol-custom-suggestions-option--highlighted {
		background-color: var(--db-tint-hovered);
	}
	.kol-custom-suggestions-option[aria-selected="true"] {
		font-weight: 700;
	}
	.kol-custom-suggestions-option:not(.kol-custom-suggestions-option--disabled):focus {
		color: var(--db-text);
		background-color: var(--db-tint-hovered);
		outline: var(--db-focus-outline);
		outline-offset: -3px;
	}
}`;

/*
 * Checkbox (db-checkbox): 24 × 24 px, 2 px Rahmen in Textfarbe, eckig; gewählt Textfarbe als Fläche mit weißem
 * Haken. Switch (db-switch): 46 × 24 px, 2 px Rahmen, rund; aus: Knopf 16 px in Textfarbe, an: Fläche in
 * Textfarbe, Knopf 20 px weiß.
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
		border: 2px solid var(--db-text);
		border-radius: 0;
		background-color: transparent;
	}
	.kol-checkbox .kol-input:not(:disabled):hover {
		box-shadow: none;
		background-color: var(--db-tint-hovered);
	}
	.kol-checkbox--variant-default .kol-input:checked,
	.kol-checkbox--variant-default .kol-input:indeterminate {
		border-color: var(--db-inverted);
		background-color: var(--db-inverted);
	}
	.kol-checkbox--variant-default .kol-input:checked:not(:disabled):hover {
		border-color: var(--db-inverted-hovered);
		background-color: var(--db-inverted-hovered);
	}
	.kol-checkbox--variant-default .kol-checkbox__icon {
		color: var(--db-on-inverted);
		font-size: 16px;
	}
	.kol-checkbox .kol-input:focus {
		outline: var(--db-focus-outline);
		outline-offset: 2px;
	}
	.kol-form-field--error .kol-checkbox .kol-input:not(:checked) {
		border-color: var(--db-critical-icon);
		background-color: var(--db-critical-tint);
	}
	.kol-field-control--label-align-right:not(.kol-input-checkbox__field-control--variant-button) .kol-field-control__label {
		padding-left: 8px;
	}
	.kol-field-control__label {
		color: var(--db-text);
		font-size: 1rem;
		line-height: 1.5rem;
	}
	.kol-checkbox--variant-switch {
		width: 46px;
		height: 24px;
	}
	.kol-checkbox--variant-switch .kol-input,
	.kol-checkbox--variant-switch .kol-input:focus {
		width: 46px;
		min-width: 46px;
		max-width: 46px;
		height: 24px;
		border: 2px solid var(--db-text);
		border-radius: 999px;
		background-color: transparent;
	}
	.kol-checkbox--variant-switch .kol-input:checked {
		border-color: var(--db-inverted);
		background-color: var(--db-inverted);
	}
	.kol-checkbox--variant-switch .kol-input::before {
		top: 2px;
		left: 2px;
		width: 16px;
		height: 16px;
		border: 0;
		border-radius: 50%;
		background-color: var(--db-text);
		box-shadow: none;
	}
	.kol-checkbox--variant-switch .kol-input:checked::before {
		top: 0;
		left: 22px;
		width: 20px;
		height: 20px;
		background-color: var(--db-on-inverted);
		transform: none;
	}
	/* DB-Switch ohne Symbol im Knopf; der Zustand ist an Knopfposition und Füllung erkennbar. */
	.kol-checkbox--variant-switch .kol-checkbox__icon {
		display: none;
	}
	.kol-checkbox--variant-switch .kol-input:focus {
		outline: var(--db-focus-outline);
		outline-offset: 2px;
	}
}`;

/** Radio (db-radio): 24 px, 2 px Rahmen in Textfarbe; gewählt als 6 px Ring ohne Füllung. */
const radio = `
@layer kol-theme-component {
	.kol-form-field__label--legend {
		position: static;
		margin-bottom: 8px;
		color: var(--db-text);
		font-size: 1rem;
		line-height: 1.5rem;
	}
	.kol-input-radio__input {
		width: 24px;
		height: 24px;
		min-width: 24px;
		min-height: 24px;
		border: 2px solid var(--db-text);
		background-color: transparent;
	}
	.kol-input-radio__input:not(:disabled):hover {
		box-shadow: none;
		background-color: var(--db-tint-hovered);
	}
	.kol-input-radio__input:checked,
	.kol-input-radio__input:checked:not(:disabled):hover {
		border: 6px solid var(--db-inverted);
		background-color: transparent;
	}
	.kol-input-radio__input:checked::before {
		display: none;
	}
	.kol-input-radio__input:focus {
		outline: var(--db-focus-outline);
		outline-offset: 2px;
	}
	.kol-field-control--label-align-right .kol-field-control__label {
		padding-left: 8px;
	}
	.kol-field-control__label {
		color: var(--db-text);
	}
}`;

/*
 * Meldungen (db-notification, standalone): 1 px Rahmen in emphasis-60 der Semantik, Fläche level-2, eckig,
 * Innenabstand 16 px, Spaltenabstand 16 px, Zeilenabstand 8 px; Icon 24 px in emphasis-70, Überschrift 16/24 fett.
 */
const alert = `
@layer kol-theme-component {
	.kol-alert--variant-card {
		gap: 8px 16px;
		padding: 16px;
		border: 1px solid var(--alert-border);
		border-radius: 0;
		filter: none;
		background-color: var(--alert-surface);
		--kol-surface: var(--alert-surface);
		grid-template: 'icon heading close' min-content 'icon content content' min-content / 24px 1fr min-content;
	}
	.kol-alert--variant-card.kol-alert--type-info,
	.kol-alert--variant-card.kol-alert--type-default {
		--alert-accent-color: var(--db-informational-icon);
		--alert-border: var(--db-informational-border);
		--alert-surface: var(--db-informational-bg);
	}
	.kol-alert--variant-card.kol-alert--type-success {
		--alert-accent-color: var(--db-successful-icon);
		--alert-border: var(--db-successful-border);
		--alert-surface: var(--db-successful-bg);
	}
	.kol-alert--variant-card.kol-alert--type-warning {
		--alert-accent-color: var(--db-warning-icon);
		--alert-border: var(--db-warning-border);
		--alert-surface: var(--db-warning-bg);
	}
	.kol-alert--variant-card.kol-alert--type-error {
		--alert-accent-color: var(--db-critical-icon);
		--alert-border: var(--db-critical-border);
		--alert-surface: var(--db-critical-bg);
	}
	.kol-alert--variant-card .kol-alert__icon {
		grid-area: icon;
		align-self: start;
		padding: 0;
		width: 24px;
		height: 24px;
		font-size: 20px;
		color: var(--alert-accent-color);
		background: transparent;
	}
	.kol-alert--variant-card .kol-alert__heading {
		grid-area: heading;
		padding: 0;
		color: var(--db-text);
		background: transparent;
		font-size: 1rem;
		line-height: 1.5rem;
		font-weight: 700;
	}
	.kol-alert--variant-card .kol-alert__content {
		grid-area: content;
		padding: 0;
		color: var(--db-text);
		background: transparent;
		--kol-surface: transparent;
		font-size: 1rem;
		line-height: 1.5rem;
	}
	.kol-alert--variant-card .kol-alert__closer {
		--text-color: var(--db-text);
	}
	.kol-alert--variant-msg .kol-alert__icon {
		color: var(--alert-accent-color);
	}
}`;

/** Karte (db-card): Fläche level-1, 1 px Rahmen in emphasis-60, eckig, ohne Schatten, Innenabstand 16 px. */
const card = `
@layer kol-theme-component {
	.kol-card {
		border: 1px solid var(--db-border);
		border-radius: 0;
		background-color: var(--db-level-1);
		box-shadow: none;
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
		font-size: 1.25rem;
		line-height: 1.75rem;
		font-weight: 700;
	}
}`;

/** Tag (db-tag): 24 px hoch, Innenabstand 0 4 px, 14/20 px fett, eckig. */
const badge = `
@layer kol-theme-component {
	.kol-badge {
		min-height: 24px;
		padding: 0 4px;
		border-radius: 0;
		font-size: 0.875rem;
		line-height: 1.25rem;
		font-weight: 700;
		align-items: center;
	}
	.kol-badge__label {
		padding: 0;
	}
}`;

/*
 * Tabs (db-tabs): Reiter 16/24 px, Innenabstand 8 px, Textfarbe; gewählt fett mit 4 px rotem Balken unter dem
 * Reiter. Hover als graue Tönung. Keine Linie unter der Leiste.
 */
const tabs = `
@layer kol-theme-component {
	.kol-tabs--align-top,
	.kol-tabs--align-bottom {
		--button-group-gap: 8px;
	}
	.kol-tabs__button-group {
		background-color: transparent;
	}
	.kol-tabs .kol-button {
		color: var(--db-text);
		font-size: 1rem;
		line-height: 1.5rem;
		font-weight: 400;
	}
	.kol-tabs .kol-button .kol-button__text {
		min-height: 40px;
		padding: 8px;
		margin-bottom: 8px;
		border: 0;
		border-radius: 0;
		background: transparent;
		box-shadow: 0 12px 0 -8px transparent;
	}
	.kol-tabs .kol-button:not(.kol-tabs .kol-button.selected) .kol-span__container,
	.kol-tabs .kol-button.selected .kol-span__container {
		padding-bottom: 0;
		border-bottom: 0;
	}
	.kol-tabs .kol-button.selected {
		color: var(--db-text);
		font-weight: 700;
	}
	.kol-tabs .kol-button.selected .kol-button__text {
		box-shadow: 0 12px 0 -8px var(--db-brand-text);
	}
	.kol-tabs .kol-button:not(.selected):hover .kol-button__text {
		background-color: var(--db-tint-hovered);
	}
	.kol-tabs__content {
		padding: 8px 0;
	}
}`;

/*
 * Akkordeon (db-accordion-item): Liste ohne Kasten, 1 px Trennlinie in emphasis-60; Kopf 16/24 px regulär,
 * Innenabstand 16 px, Chevron rechts; Hover als graue Tönung; Inhalt mit Innenabstand 16 16 24 px.
 */
const accordion = `
@layer kol-theme-component {
	.kol-accordion {
		border-bottom: 1px solid var(--db-border);
		border-radius: 0;
		box-shadow: none;
		background: transparent;
	}
	.kol-accordion:not(.kol-accordion--disabled):focus-within {
		outline: none;
	}
	.kol-accordion__heading {
		min-height: 56px;
		padding: 0;
		border-bottom: 0;
		align-items: center;
		border-radius: 0;
	}
	.kol-accordion__heading:hover {
		background-color: var(--db-tint-hovered);
	}
	.kol-accordion__heading:focus-visible {
		outline: var(--db-focus-outline);
		outline-offset: -3px;
	}
	.kol-accordion__heading .kol-span__container {
		gap: 16px;
		padding: 16px;
		width: 100%;
		color: var(--db-text);
		font-size: 1rem;
		line-height: 1.5rem;
		font-weight: 400;
	}
	.kol-accordion__heading .kol-icon {
		order: 1;
		margin-left: auto;
		width: 24px;
		color: var(--db-text);
		font-size: 1rem;
	}
	.kol-accordion__content {
		padding: 16px 16px 24px;
		background: transparent;
		--kol-surface: transparent;
	}
}`;

/** Tabelle (db-table): Zellen 4 8 px, 16/24 px; Kopf fett ohne Fläche; jede Zeile mit 1 px Linie in emphasis-60. */
const table = `
@layer kol-theme-component {
	.kol-table {
		border-collapse: collapse;
		border-spacing: 0;
	}
	.kol-table__cell {
		padding: 4px 8px;
		border: 0;
		border-bottom: 1px solid var(--db-border);
		color: var(--db-text);
		font-size: 1rem;
		line-height: 1.5rem;
	}
	.kol-table__cell--header,
	.kol-table__head-row:nth-child(1 of .kol-table__head-row) .kol-table__cell {
		padding: 4px 8px;
		border: 0;
		border-bottom: 1px solid var(--db-border);
		background-color: transparent;
		color: var(--db-text);
		font-weight: 700;
	}
	/* KoliBri trennt Zellen mit 8 px Streifen in Flächenfarbe (::before/::after); DB hat keine. */
	.kol-table__cell::before,
	.kol-table__cell::after {
		display: none;
	}
	.kol-table__caption {
		font-weight: 700;
	}
}`;

/** Brotkrumen (db-breadcrumb): 14 px, Links in Textfarbe ohne Unterstrich, aktuelle Seite fett. */
const breadcrumb = `
@layer kol-theme-component {
	.kol-breadcrumb__list {
		font-size: 0.875rem;
		align-items: center;
	}
	.kol-breadcrumb .kol-link__interactive-element,
	.kol-breadcrumb .kol-link__interactive-element .kol-span__label {
		color: var(--db-text);
		text-decoration-line: none;
		font-size: 0.875rem;
	}
	.kol-breadcrumb .kol-link__interactive-element:hover .kol-span__label {
		text-decoration-line: underline;
	}
	.kol-breadcrumb__list-element-span {
		color: var(--db-text);
		font-weight: 700;
	}
	.kol-breadcrumb__separator {
		color: var(--db-text-subtle);
	}
}`;

/*
 * Pagination (db-pagination): Ghost-Buttons 40 px in Textfarbe ohne Rahmen; aktuelle Seite fett mit 4 px rotem
 * Balken wie bei den Tabs.
 */
const pagination = `
@layer kol-theme-component {
	.kol-pagination__navigation-list {
		gap: 4px;
	}
	.kol-pagination .kol-button__text {
		min-width: 40px;
		min-height: 40px;
		padding: 4px 8px;
		border: 0;
		border-radius: 0;
		background-color: transparent;
		color: var(--db-text);
		font-weight: 400;
	}
	.kol-pagination .kol-button__interactive-element:not([disabled], [aria-disabled="true"]):hover .kol-button__text {
		background-color: var(--db-tint-hovered);
		color: var(--db-text);
		outline: none;
		box-shadow: none;
	}
	.kol-pagination__button--selected.kol-button .kol-button__text {
		border: 0;
		background-color: transparent;
		color: var(--db-text);
		font-weight: 700;
		box-shadow: inset 0 -4px 0 var(--db-brand-text);
	}
	.kol-pagination__entries {
		color: var(--db-text);
	}
}`;

/** Link (db-link): Textfarbe, dauerhaft unterstrichen; Hover mit dickerer Unterstreichung. */
const link = `
@layer kol-theme-component {
	.kol-link__interactive-element,
	.kol-link__interactive-element .kol-span__label {
		color: var(--db-text);
		text-decoration-line: underline;
	}
	.kol-link__interactive-element:hover .kol-span__label {
		text-decoration-thickness: 2px;
	}
	.kol-link__interactive-element:visited,
	.kol-link__interactive-element:visited .kol-span__label {
		color: var(--db-text);
	}
}`;

/** Fortschritt (Balken wie db-loading-indicator): eckige 4 px Spur in level-3, Füllung Verkehrsrot. */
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
		rx: 0;
	}
	.kol-progress__bar-background {
		fill: var(--db-level-3);
		stroke: none;
	}
	.kol-progress__bar-border {
		fill: transparent;
		stroke: none;
	}
	.kol-progress__bar-progress {
		fill: var(--db-brand);
		stroke: none;
	}
}`;

/** Navigation (db-navigation): aktiver Eintrag mit roter Kante, Hover/Pressed als graue Tönung. */
const nav = `
@layer kol-theme-component {
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-link__interactive-element,
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-button__interactive-element {
		border-left-color: var(--db-brand-text);
	}
	.kol-nav__entry-wrapper:hover {
		background-color: var(--db-tint-hovered);
	}
	.kol-nav__entry-wrapper:active {
		background-color: var(--db-tint-pressed);
	}
}`;

/** Dialog und Drawer (db-dialog, db-drawer): eckig. */
const overlay = `
@layer kol-theme-component {
	:host {
		--border-radius: 0;
	}
}`;

const TEXT_FIELDS = ['KOL-INPUT-TEXT', 'KOL-INPUT-EMAIL', 'KOL-INPUT-PASSWORD', 'KOL-INPUT-NUMBER', 'KOL-INPUT-DATE'] as const;

export const dbOverrides = (tools: FinkThemeTools) => {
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
