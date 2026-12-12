import { t } from '../i18n';
import type { CatalogEntry } from './types';

export interface ComponentGroup {
	id: string;
	label: string;
	description: string;
	/** IDs der Katalog-Einträge, in der Reihenfolge der Übersicht: Grundbaustein zuerst, Spezialfälle danach. */
	members: string[];
}

/**
 * Thematische Gruppen der Komponenten-Übersicht, wie in Design Systemen üblich. Die Herkunft (Fink oder KoliBri)
 * spielt hier keine Rolle; sie steht weiter als Chip an jeder Komponente.
 */
const groups: ComponentGroup[] = [
	{
		id: 'layout',
		label: 'Layout & Seitenaufbau',
		description: 'Rahmen, Raster und Abstände einer Seite.',
		members: ['fink-app-shell', 'fink-page-header', 'fink-footer', 'fink-stack', 'fink-grid', 'fink-divider', 'fink-splitter'],
	},
	{
		id: 'navigation',
		label: 'Navigation',
		description: 'Wege durch die Anwendung und durch lange Seiten.',
		members: [
			'fink-nav',
			'fink-breadcrumb',
			'fink-tabs',
			'fink-link',
			'fink-pagination',
			'fink-stepper',
			'fink-task-list',
			'fink-tree',
			'fink-toc',
			'fink-bottom-nav',
			'fink-skip-nav',
			'fink-back-to-top',
		],
	},
	{
		id: 'actions',
		label: 'Aktionen',
		description: 'Schaltflächen und Menüs, die etwas auslösen.',
		members: [
			'fink-button',
			'fink-link-button',
			'fink-button-link',
			'fink-split-button',
			'fink-popover-button',
			'fink-menu',
			'fink-toolbar',
			'fink-selection-bar',
			'fink-popconfirm',
			'fink-fab',
		],
	},
	{
		id: 'forms',
		label: 'Formulare & Eingaben',
		description: 'Felder, Auswahl und Formular-Hülle mit Fehlerliste.',
		members: [
			'fink-form',
			'fink-inputs',
			'fink-input-text',
			'fink-input-email',
			'fink-input-password',
			'fink-input-number',
			'fink-textarea',
			'fink-otp-input',
			'fink-input-checkbox',
			'fink-input-radio',
			'fink-segmented',
			'fink-chip',
			'fink-select',
			'fink-single-select',
			'fink-combobox',
			'fink-tag-input',
			'fink-transfer-list',
			'fink-input-date',
			'fink-calendar',
			'fink-input-range',
			'fink-range-slider',
			'fink-rating',
			'fink-input-color',
			'fink-input-file',
			'fink-file-upload',
			'fink-feedback',
		],
	},
	{
		id: 'data',
		label: 'Daten & Listen',
		description: 'Tabellen, Listen und Verläufe für strukturierte Daten.',
		members: ['fink-table-stateful', 'fink-table-stateless', 'fink-list', 'fink-summary-list', 'fink-timeline', 'fink-virtual-list', 'fink-infinite-scroll'],
	},
	{
		id: 'charts',
		label: 'Kennzahlen & Diagramme',
		description: 'Werte auf einen Blick, als Zahl, Skala oder Grafik.',
		members: ['fink-stat-card', 'fink-meter', 'fink-bar-chart', 'fink-sparkline'],
	},
	{
		id: 'feedback',
		label: 'Feedback & Status',
		description: 'Meldungen, Ladezustände und Ergebnisse.',
		members: ['fink-alert', 'fink-status', 'fink-progress', 'fink-spin', 'fink-skeleton', 'fink-empty-state', 'fink-result'],
	},
	{
		id: 'overlays',
		label: 'Overlays',
		description: 'Ebenen über der Seite, mit Fokusfalle und Escape.',
		members: ['fink-dialog', 'fink-drawer', 'fink-tour', 'fink-consent-banner'],
	},
	{
		id: 'containers',
		label: 'Container',
		description: 'Inhalte bündeln, auf- und zuklappen, durchblättern.',
		members: ['fink-card', 'fink-panel', 'fink-accordion', 'fink-details', 'fink-carousel'],
	},
	{
		id: 'text',
		label: 'Text & Typografie',
		description: 'Überschriften, Zitate, Abkürzungen und Code.',
		members: ['fink-heading', 'fink-quote', 'fink-abbr', 'fink-kbd', 'fink-code-block'],
	},
	{
		id: 'media',
		label: 'Medien & Kennzeichnung',
		description: 'Bilder, Icons, Avatare und Badges.',
		members: ['fink-image', 'fink-image-list', 'fink-icon', 'fink-avatar', 'fink-avatar-group', 'fink-badge', 'fink-version', 'fink-kolibri'],
	},
];

/** Sammelgruppe für Einträge ohne Zuordnung; der E2E-Test stellt sicher, dass sie leer bleibt. */
const OTHER = 'other';

export const componentGroups: ComponentGroup[] = [
	...groups.map((group) => ({ ...group, label: t(group.label), description: t(group.description) })),
	{ id: OTHER, label: t('Weitere'), description: '', members: [] },
];

const position = new Map(groups.flatMap((group, g) => group.members.map((id, m) => [id, { group: group.id, order: g * 1000 + m }] as const)));

export const groupOf = (entry: CatalogEntry) => position.get(entry.id)?.group ?? OTHER;
export const groupOrder = (entry: CatalogEntry) => position.get(entry.id)?.order ?? Number.MAX_SAFE_INTEGER;
