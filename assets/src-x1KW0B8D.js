import{t as e}from"./info-9AfAHLaQ.js";var t=`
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
}`,n=`
:focus,
:focus *,
:focus-within {
	outline-color: var(--tds-info);
}`,r=e=>`
@layer kol-theme-component {
	${e}__text {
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
	${e}--primary {
		--text-background-color: var(--tds-primary);
		--text-border-color: transparent;
		--text-color: var(--tds-on-primary);
	}
	${e}--secondary,
	${e}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--tds-input-border);
		--text-color: var(--tds-text);
	}
	${e}--tertiary,
	${e}--ghost {
		--text-background-color: transparent;
		--text-border-color: transparent;
		--text-color: var(--tds-text);
	}
	${e}--danger {
		--text-background-color: var(--tds-danger);
		--text-border-color: transparent;
		--text-color: #ffffff;
	}
	${e}--hide-label ${e}__text {
		min-width: 56px;
		padding: 0 16px;
	}
	${e} ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover ${e}__text {
		outline: none;
		box-shadow: none;
	}
	${e}--primary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--tds-primary-hovered);
	}
	${e}--primary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):active {
		--text-background-color: var(--tds-primary-pressed);
	}
	${e}--secondary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${e}--normal ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${e}--tertiary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${e}--ghost ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: transparent;
		--text-border-color: var(--tds-line);
		--text-color: var(--tds-text);
	}
	${e}--secondary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${e}--normal ${e}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${e}--tertiary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${e}--ghost ${e}__interactive-element:not([disabled], [aria-disabled="true"]):active {
		--text-border-color: var(--tds-text);
	}
	${e}--danger ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--tds-danger-hovered);
	}
	${e}__interactive-element:is(:disabled, [aria-disabled="true"]) {
		opacity: 0.25;
	}
	${e}__interactive-element:focus ${e}__text {
		outline: var(--tds-focus-outline);
		outline-offset: 1px;
		box-shadow: var(--tds-focus-ring);
	}
}`,i=`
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
}`,a=`
@layer kol-theme-component {
	.kol-input-container .kol-input {
		padding: 16px;
	}
}`,o=`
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
}`,s=`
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
}`,c=`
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
}`,l=`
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
}`,u=`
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
}`,d=`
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
}`,f=`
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
}`,p=`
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
}`,m=`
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
}`,h=`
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
}`,g=`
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
}`,_=`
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
}`,v=`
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
}`,y=`
@layer kol-theme-component {
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-link__interactive-element,
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-button__interactive-element {
		border-left-color: var(--tds-info);
	}
	.kol-nav__entry-wrapper:hover {
		background-color: var(--tds-layer-01);
	}
}`,b=`
@layer kol-theme-component {
	:host {
		--border-radius: 4px;
	}
}`,x=[`KOL-INPUT-TEXT`,`KOL-INPUT-EMAIL`,`KOL-INPUT-PASSWORD`,`KOL-INPUT-NUMBER`,`KOL-INPUT-DATE`],S=e=>{let{mergeOverrides:S,sharedOverrides:C}=e;return S(C,{GLOBAL:`${t}\n${n}`,...Object.fromEntries(x.map(e=>[e,i])),"KOL-TEXTAREA":`${i}\n${a}`,"KOL-SINGLE-SELECT":`${i}\n${o}`,"KOL-COMBOBOX":`${i}\n${o}`,"KOL-INPUT-CHECKBOX":s,"KOL-INPUT-RADIO":c,"KOL-BUTTON":r(`.kol-button`),"KOL-LINK-BUTTON":r(`.kol-link`),"KOL-LINK":_,"KOL-ALERT":l,"KOL-CARD":u,"KOL-BADGE":d,"KOL-TABS":f,"KOL-ACCORDION":p,"KOL-TABLE-STATELESS":m,"KOL-TABLE-STATEFUL":m,"KOL-BREADCRUMB":h,"KOL-PAGINATION":g,"KOL-PROGRESS":v,"KOL-NAV":y,"KOL-MODAL":b,"KOL-DIALOG":b,"KOL-DRAWER":b})},C={color:{primary:{light:`#0F3263`,dark:`#4A89F3`,$description:`cta → blue-700 / gespiegelte Skalenposition blue-300 für Dark`},"primary-variant":{light:`#041E42`,dark:`#87AFE8`,$description:`blue-800 / blue-200, gespiegelte Skalenpositionen`},secondary:{light:`#EDEFF3`,dark:`#15181D`,$description:`grey-100 / grey-900`},success:{light:`#006E56`,dark:`#1DAB8B`,$description:`hell: positive #1DAB8B abgedunkelt, weil es als Textfarbe nur 2,9:1 auf Weiß erreicht (abgeleitet, 6,2:1); dunkel: positive`},warning:{light:`#F1C21B`,dark:`#F1C21B`,$description:`warning; Dark-Variante nicht definiert`},danger:{light:`#D1001B`,dark:`#FF2340`,$description:`hell: Danger-Button-Fläche aus @scania/tegel (weißer Text 5,5:1; negative #FF2340 trägt nur 3,8:1); dunkel: negative`},info:{light:`#2A6ECF`,dark:`#87AFE8`,$description:`information → blue-400 / blue-200`},text:{light:`#0B0C0F`,dark:`#FFFFFF`,$description:`grey-950 / Weiß`},subtle:{light:`rgb(0 0 0 / 0.58)`,dark:`rgb(255 255 255 / 0.48)`,$description:`black-Alpha 0.48 → 0.58 (abgeleitet), Sekundärtext auf grey-50 ≥4,5:1`},ink:{light:`#000000`,dark:`#FFFFFF`,$description:`black-100 / white-100`},surface:{light:`#FFFFFF`,dark:`#0B0C0F`,$description:`grey-00 / grey-950`},light:{light:`#FFFFFF`,dark:`#15181D`,$description:`grey-00 / grey-900`},overlay:{light:`#FFFFFF`,dark:`#15181D`,$description:`grey-00 / grey-900`},mute:{light:`#F6F7F9`,dark:`#1C222B`,$description:`grey-50 / grey-850`},"mute-variant":{light:`#D1D7E0`,dark:`#3A4554`,$description:`grey-200 / grey-700`},edge:{light:`transparent`,dark:`#3A4554`,$description:`Kante statt Schatten im Dark Mode`},visited:{light:`#2A6ECF`,dark:`#87AFE8`,$description:`Tegel dokumentiert keine Visited-Stufe; Links folgen Info`},shadow:{light:`rgb(11 12 15 / 0.14)`,dark:`transparent`,$description:`neutraler Schatten auf Grauton; Tegel definiert Schatten nicht in dieser Quelle`},backdrop:{light:`rgb(0 0 0 / 0.35)`,dark:`rgb(0 0 0 / 0.6)`,$description:`aus dem Fink-Raster`},focus:{$description:`Fokus folgt dem CTA-Blau; dark abgeleitet auf #4A89F3 (helle Dark-Stufe der Primary) — sichtbarer Fokus auf dunkler Fläche`,light:`#0F3263`,dark:`#4A89F3`}},radius:{sm:{value:`2px`,$description:`component/-focus/ring/radius/small (semantic 2)`},md:{value:`4px`,$description:`component/button/border/radius-default = scania.unit.4`},lg:{value:`5px`,$description:`component/-focus/ring/radius/extra-large (semantic 5)`},pill:{value:`9999px`,$description:`radius-full`}},control:{"height-md":{value:`3rem`,$description:`48px — $btn-md-height (button.scss, Tegel-Default-Größe)`}}},w=(t=>t.defineFinkTheme({...e,base:`kolibri`,tokens:C,overrides:S(t)}));export{w as default};