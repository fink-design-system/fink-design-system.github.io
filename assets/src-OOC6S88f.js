import{t as e}from"./info-_lDorNm5.js";var t=`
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
}`,n=`
:focus,
:focus *,
:focus-within {
	outline-color: var(--post-text);
}`,r=e=>`
@layer kol-theme-component {
	${e}__text {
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
	${e}--primary {
		--text-background-color: var(--post-text);
		--text-border-color: var(--post-text);
		--text-color: var(--post-on-text);
	}
	${e}--secondary,
	${e}--normal {
		--text-background-color: var(--post-control-bg);
		--text-border-color: var(--post-text);
		--text-color: var(--post-text);
	}
	${e}--tertiary,
	${e}--ghost {
		--text-background-color: transparent;
		--text-border-color: transparent;
		--text-color: var(--post-text);
	}
	${e}--tertiary ${e}__text,
	${e}--ghost ${e}__text {
		box-shadow: none;
	}
	${e}--danger {
		--text-background-color: var(--post-error-text);
		--text-border-color: var(--post-error-text);
		--text-color: var(--post-on-text);
	}
	${e}--hide-label ${e}__text {
		min-width: 48px;
		padding: 0 10px;
	}
	${e} ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover ${e}__text {
		outline: none;
	}
	${e}--primary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: light-dark(#504f4b, #ffffff);
		--text-border-color: light-dark(#504f4b, #ffffff);
		--text-color: light-dark(#ffffff, #504f4b);
	}
	${e}--secondary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${e}--normal ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: light-dark(#ffffff, rgb(252 252 252 / 0.1));
		--text-border-color: var(--post-text-hovered);
		--text-color: var(--post-text-hovered);
	}
	${e}--tertiary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${e}--ghost ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--post-hover-fill);
		--text-color: var(--post-text-hovered);
	}
	${e}__interactive-element:is(:disabled, [aria-disabled="true"]) {
		opacity: 1;
		--text-background-color: var(--post-control-bg);
		--text-border-color: var(--post-disabled);
		--text-color: var(--post-disabled);
	}
	${e}__interactive-element:is(:disabled, [aria-disabled="true"]) ${e}__text {
		border-style: dashed;
	}
	${e}__interactive-element:focus ${e}__text {
		outline: var(--post-focus-outline);
		outline-offset: 2px;
	}
}`,i=`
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
}`,a=`
@layer kol-theme-component {
	.kol-form-field:not(:focus-within, .has-value, .kol-form-field--has-value, :has(.kol-input[placeholder])) .kol-input-container .kol-input {
		height: auto;
		padding-block: 0 10px;
	}
	.kol-input-container .kol-input {
		padding: 0 26px 10px 14px;
	}
}`,o=`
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
}`,s=`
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
}`,c=`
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
}`,l=`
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
}`,u=`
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
}`,d=`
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
}`,f=`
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
}`,p=`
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
}`,m=`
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
}`,h=`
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
}`,g=`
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
}`,_=`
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
}`,v=`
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
}`,y=`
@layer kol-theme-component {
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-link__interactive-element,
	.kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-button__interactive-element {
		border-left-color: var(--post-text);
	}
	.kol-nav__entry-wrapper:hover {
		background-color: var(--post-hover-fill);
	}
}`,b=`
@layer kol-theme-component {
	:host {
		--border-radius: 8px;
	}
}`,x=[`KOL-INPUT-TEXT`,`KOL-INPUT-EMAIL`,`KOL-INPUT-PASSWORD`,`KOL-INPUT-NUMBER`,`KOL-INPUT-DATE`],S=e=>{let{mergeOverrides:S,sharedOverrides:C}=e;return S(C,{GLOBAL:`${t}\n${n}`,...Object.fromEntries(x.map(e=>[e,i])),"KOL-TEXTAREA":`${i}\n${a}`,"KOL-SINGLE-SELECT":`${i}\n${o}\n@layer kol-theme-component {
	.kol-single-select__value,
	.kol-single-select__placeholder {
		color: inherit;
	}
}`,"KOL-COMBOBOX":`${i}\n${o}`,"KOL-INPUT-CHECKBOX":s,"KOL-INPUT-RADIO":c,"KOL-BUTTON":r(`.kol-button`),"KOL-LINK-BUTTON":r(`.kol-link`),"KOL-LINK":_,"KOL-ALERT":l,"KOL-CARD":u,"KOL-BADGE":d,"KOL-TABS":f,"KOL-ACCORDION":p,"KOL-TABLE-STATELESS":m,"KOL-TABLE-STATEFUL":m,"KOL-BREADCRUMB":h,"KOL-PAGINATION":g,"KOL-PROGRESS":v,"KOL-NAV":y,"KOL-MODAL":b,"KOL-DIALOG":b,"KOL-DRAWER":b})},C={color:{primary:{light:`#050400`,dark:`#ffffff`,$description:`Komponentenfarbe der Post-Komponenten v10 (.btn-primary, Pagination aktiv, Tabs): sandgrey.100 / white. Postgelb #FFCC00 bleibt der Marke vorbehalten und trägt keinen Text.`},"primary-variant":{light:`#504f4b`,dark:`#cdccc8`,$description:`Hover der Post-Buttons (.btn-primary:hover, gemessen)`},secondary:{light:`#F0EFED`,dark:`#373632`,$description:`sandgrey.006 / sandgrey.080`},success:{light:`#0F7000`,dark:`#55E543`,$description:`notification green (hell minimal abgedunkelt, damit Text auf getönter Fläche 4,5:1 erreicht) / night`},warning:{light:`#D93D00`,dark:`#FF8D13`,$description:`notification orange / night`},danger:{light:`#B20000`,dark:`#FF7575`,$description:`notification red / night`},info:{light:`#0050A1`,dark:`#D6EDFF`,$description:`notification blue / night`},text:{light:`#050400`,dark:`#FFFFFF`,$description:`body fg: sandgrey.100 / brand.white`},subtle:{light:`#373632`,dark:`#CDCCC8`,$description:`sandgrey.080 / sandgrey.020, gespiegelte Skalenpositionen`},ink:{light:`#000000`,dark:`#FFFFFF`},surface:{light:`#FAFAFA`,dark:`#373632`,$description:`body bg: sandgrey.002 / sandgrey.080`},light:{light:`#FFFFFF`,dark:`#1E1D19`,$description:`Komponentenfläche: white / sandgrey.090`},overlay:{light:`#FFFFFF`,dark:`#1E1D19`,$description:`white / sandgrey.090`},mute:{light:`#F0EFED`,dark:`#1E1D19`,$description:`sandgrey.006 / sandgrey.090`},"mute-variant":{light:`#CDCCC8`,dark:`#373632`,$description:`sandgrey.020 / sandgrey.080 als Linienfarbe`},edge:{light:`transparent`,dark:`#373632`,$description:`Kante statt Schatten im Dark Mode`},visited:{light:`#050400`,dark:`#ffffff`,$description:`Post-Links bleiben auch besucht in Textfarbe`},shadow:{light:`rgb(0 0 0 / 0.2)`,dark:`transparent`,$description:`Elevation-Tokens der Post liegen zwischen rgba(0,0,0,0.16) und 0.24`},backdrop:{light:`rgb(5 4 0 / 0.5)`,dark:`rgb(5 4 0 / 0.6)`,$description:`darksand-Alpha-Skala`},focus:{light:`#050400`,dark:`#ffffff`,$description:`Postgelb dokumentiert keinen Fokus; neutraler Dunkelton mit ausreichendem Kontrast`}},focus:{color:{value:`#050400`,$description:`Ring-Pfad gespiegelt von color.focus (neutraler Dunkelton)`}},"type-scale":{lg:{value:`1.125rem`,$description:`Typo-Stufe 18`}},font:{"weight-medium":{value:`700`,$description:`Post kennt 400/700/900; die mittlere Rolle ist 700`},"weight-bold":{value:`900`}},elevation:{1:{value:`0 1px 2px rgba(0, 0, 0, 0.16), 0 0 2px rgba(0, 0, 0, 0.16)`,$description:`post.core.elevation/1 (boxShadow 0 1 2 0 + 0 0 2 0, Schwarz 16 %)`},2:{value:`0 2px 4px rgba(0, 0, 0, 0.16), 0 0 2px rgba(0, 0, 0, 0.16)`,$description:`post.core.elevation/2 (0 2 4 0 + 0 0 2 0, Schwarz 16 %)`},3:{value:`0 4px 8px rgba(0, 0, 0, 0.16), 0 0 2px rgba(0, 0, 0, 0.16)`,$description:`post.core.elevation/3 (0 4 8 0 + 0 0 2 0, Schwarz 16 %)`}}},w=(t=>t.defineFinkTheme({...e,base:`kolibri`,tokens:C,overrides:S(t)}));export{w as default};