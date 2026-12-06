import{b as n}from"./brand-Da-izZCe.js";import{m as l,s as d}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./catalog-BET4qSNh.js";import"./preload-helper-PPVm8Dsz.js";const c=`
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
}`,b=`
:focus,
:focus *,
:focus-within {
	outline-color: var(--db-text);
}`,t=e=>`
@layer kol-theme-component {
	${e}__text {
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
	${e}--primary {
		--text-background-color: var(--db-brand);
		--text-border-color: var(--db-brand);
		--text-color: var(--db-on-brand);
	}
	${e}--secondary,
	${e}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--db-text);
		--text-color: var(--db-text);
	}
	${e}--tertiary {
		--text-background-color: var(--db-tint);
		--text-border-color: transparent;
		--text-color: var(--db-text);
	}
	${e}--ghost {
		--text-background-color: transparent;
		--text-border-color: transparent;
		--text-color: var(--db-text);
	}
	${e}--danger {
		--text-background-color: var(--db-critical-text);
		--text-border-color: var(--db-critical-text);
		--text-color: light-dark(#ffffff, #16181b);
	}
	${e}--hide-label ${e}__text {
		min-width: 40px;
		padding: 4px 8px;
	}
	${e} ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover ${e}__text {
		outline: none;
		box-shadow: none;
	}
	${e}--primary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--db-brand-hovered);
		--text-color: var(--db-on-brand);
	}
	${e}--primary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):active {
		--text-background-color: var(--db-brand-pressed);
	}
	${e}--secondary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${e}--normal ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${e}--tertiary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover,
	${e}--ghost ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: var(--db-tint-hovered);
		--text-color: var(--db-text);
	}
	${e}--secondary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${e}--normal ${e}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${e}--tertiary ${e}__interactive-element:not([disabled], [aria-disabled="true"]):active,
	${e}--ghost ${e}__interactive-element:not([disabled], [aria-disabled="true"]):active {
		--text-background-color: var(--db-tint-pressed);
	}
	${e}--danger ${e}__interactive-element:not([disabled], [aria-disabled="true"]):hover {
		--text-background-color: color-mix(in srgb, var(--db-critical-text) 80%, var(--db-text));
		--text-border-color: color-mix(in srgb, var(--db-critical-text) 80%, var(--db-text));
	}
	${e}__interactive-element:is(:disabled, [aria-disabled="true"]) {
		opacity: 0.4;
	}
	${e}__interactive-element:focus ${e}__text {
		outline: var(--db-focus-outline);
		outline-offset: 2px;
		border-radius: 0;
	}
}`,o=`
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
}`,s=`
@layer kol-theme-component {
	.kol-input-container {
		padding: 0;
	}
	.kol-input-container .kol-input {
		height: auto;
		padding: 8px 12px;
	}
}`,a=`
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
}`,k=`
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
}`,p=`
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
}`,g=`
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
}`,h=`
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
}`,f=`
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
}`,u=`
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
}`,v=`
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
}`,i=`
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
}`,x=`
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
}`,m=`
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
}`,_=`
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
}`,w=`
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
}`,$=`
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
}`,r=`
@layer kol-theme-component {
	:host {
		--border-radius: 0;
	}
}`,y=["KOL-INPUT-TEXT","KOL-INPUT-EMAIL","KOL-INPUT-PASSWORD","KOL-INPUT-NUMBER","KOL-INPUT-DATE"],O=l(d,{GLOBAL:`${c}
${b}`,...Object.fromEntries(y.map(e=>[e,o])),"KOL-TEXTAREA":`${o}
${s}`,"KOL-SINGLE-SELECT":`${o}
${a}`,"KOL-COMBOBOX":`${o}
${a}`,"KOL-INPUT-CHECKBOX":k,"KOL-INPUT-RADIO":p,"KOL-BUTTON":t(".kol-button"),"KOL-LINK-BUTTON":t(".kol-link"),"KOL-LINK":_,"KOL-ALERT":g,"KOL-CARD":h,"KOL-BADGE":f,"KOL-TABS":u,"KOL-ACCORDION":v,"KOL-TABLE-STATELESS":i,"KOL-TABLE-STATEFUL":i,"KOL-BREADCRUMB":x,"KOL-PAGINATION":m,"KOL-PROGRESS":w,"KOL-NAV":$,"KOL-MODAL":r,"KOL-DIALOG":r,"KOL-DRAWER":r}),L={primary:{light:"#ec0016",dark:"#ff5357",$description:"--db-brand-origin-default; dunkel --db-brand-8, weil #ec0016 auf dunkler Fläche als Text nur 3,4:1 erreicht"},"primary-variant":{light:"#bd000f",dark:"#ff888a",$description:"--db-brand-origin-pressed / --db-brand-9"},secondary:{light:"#ffffff",dark:"#222428",$description:"Sekundäraktion als Kontur-Button wie im Original"},success:{light:"#3d6a09",dark:"#72bf1a",$description:"--db-successful-6 / -9 (on-bg emphasis-80)"},warning:{light:"#8a5100",dark:"#f69400",$description:"--db-warning-6 / -9 (on-bg emphasis-80)"},danger:{light:"#c00010",dark:"#ff888a",$description:"--db-critical-6 / -9 (on-bg emphasis-80)"},info:{light:"#1b6586",dark:"#38b6ef",$description:"--db-informational-6 / -9 (on-bg emphasis-80)"},text:{light:"#16181b",dark:"#edeef0",$description:"--db-neutral-on-bg-basic-emphasis-100 (neutral-1 / -12)"},subtle:{light:"#5a5e68",dark:"#a6abb6",$description:"--db-neutral-on-bg-basic-emphasis-80 (neutral-6 / -9)"},ink:{light:"#0d0e11",dark:"#ffffff",$description:"neutral-0 / -14"},surface:{light:"#ffffff",dark:"#16181b",$description:"--db-neutral-bg-basic-level-1 (neutral-14 / -1)"},light:{light:"#ffffff",dark:"#222428",$description:"Komponentenfläche, --db-neutral-bg-basic-level-2 im Dunkelmodus"},overlay:{light:"#ffffff",dark:"#2e3036",$description:"--db-neutral-bg-basic-level-3 im Dunkelmodus"},mute:{light:"#f3f3f5",dark:"#2e3036",$description:"--db-neutral-bg-basic-level-2 / -3 (neutral-13 / -3)"},"mute-variant":{light:"#c3c7ce",dark:"#5a5e68",$description:"--db-neutral-on-bg-basic-emphasis-60 (neutral-10 / -6)"},edge:{light:"transparent",dark:"#3b3e44"},visited:{light:"#9c000a",dark:"#ffb3b4",$description:"--db-brand-5 / -10"},focus:{light:"#257fa8",dark:"#2e9acb",$description:"--db-informational-on-bg-basic-emphasis-70 (Fokusring)"},shadow:{light:"rgb(0 0 0 / 0.14)",dark:"transparent"},backdrop:{light:"rgb(13 14 17 / 0.5)",dark:"rgb(0 0 0 / 0.65)"}},K={color:{value:"#257fa8",$description:"Ring-Pfad gespiegelt von color.focus (--db-informational-on-bg-basic-emphasis-70)"}},T={family:{value:'"Helvetica Neue", Helvetica, Arial, sans-serif',$description:"Systemschrift ähnlich dem Vorbild (Fallback-Stack des Originals)"},"weight-medium":{value:"700"},"weight-bold":{value:"700"}},z={sm:{value:"0",$description:"--db-border-radius-*: seit db-theme 7 eckig"},md:{value:"0",$description:"--db-border-radius-*: seit db-theme 7 eckig"},lg:{value:"0",$description:"--db-border-radius-*: seit db-theme 7 eckig"},pill:{value:"999px",$description:"--db-border-radius-full"}},A={1:{value:"0 0 1px -1px var(--fink-color-shadow), 0 0 4px 1px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)",$description:"--db-elevation-sm"},2:{value:"0 0 2px -1px var(--fink-color-shadow), 0 0 8px 1px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)",$description:"--db-elevation-md"},3:{value:"0 0 4px -3px var(--fink-color-shadow), 0 0 16px 3px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)",$description:"--db-elevation-lg"}},E={"duration-fast":{value:"150ms",$description:"--db-transition-duration-fast"},"duration-base":{value:"300ms",$description:"--db-transition-duration-medium"},easing:{value:"cubic-bezier(0.15, 0, 0.45, 1)",$description:"--db-transition-timing-functional"}},B={color:L,focus:K,font:T,radius:z,elevation:A,motion:E},C=n("db",B,O);export{C as default};
