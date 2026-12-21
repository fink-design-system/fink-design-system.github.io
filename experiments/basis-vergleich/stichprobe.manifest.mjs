/**
 * Stichprobe für die Hochrechnung auf die Gesamtbibliothek: fünf Fink-Komponenten aus fünf interaktiven
 * Arten, je auf fünf Basen nachgebaut. Die Vorgabe je Komponente ist das Verhalten der Fink-Komponente; die
 * Nachbauten bauen es mit denselben Texten und derselben Tastaturbedienung nach und durchlaufen dieselben
 * Prüfungen (tests/stichprobe). Dazu kommen zwei Messwerte der früheren Prüfseite (PAAR).
 *
 * Der Bestand (50 direkt übernommene KoliBri-Komponenten, 47 eigene) ist hier vollständig einer Art
 * zugeordnet. Die Zuordnung ist die Grundlage der Hochrechnung (scripts/stichprobe-messen.mjs); eine andere
 * Zuordnung ändert die Gewichte, nicht die Messwerte.
 */

export const ARTEN = {
	einfach: {
		name: 'Einfache Bedien- und Formularelemente',
		regel: 'Knöpfe, Links, einfache Felder, Auswahlfelder und das Formular selbst: ein Wert, eine Prüfung, eine Meldung.',
	},
	eingabe: {
		name: 'Zusammengesetzte Eingaben',
		regel: 'Eingaben mit mehrstufiger Logik: Vorschläge, Dateien, Einmalcodes, Zahlbereiche, Segmente und Feedback.',
	},
	overlay: {
		name: 'Überlagerungen',
		regel: 'Blendet über dem Inhalt ein: Dialog, Drawer, Popover, Menü, Toast, Banner und Tour.',
	},
	struktur: {
		name: 'Navigation und Aufklapp-Struktur',
		regel: 'Führt durch die Seite oder klappt auf: Tabs, Accordion, Navigation, Baum, Paginierung, Stepper.',
	},
	sammlung: {
		name: 'Datensammlungen und Tabellen',
		regel: 'Sammlung von Einträgen mit Blättern, Sortieren, Scrollen oder Verschieben.',
	},
	datum: {
		name: 'Datumswahl',
		regel: 'Kalender- und Datumseingaben.',
	},
	ruhe: {
		name: 'Anzeige, Status und Layout',
		regel: 'Kein Interaktionsverhalten außer Verlinken und Anzeigen. Headless-Bibliotheken liefern dafür nichts: Die eigenen Fink-Komponenten dieser Art kosten auf jeder Basis denselben Aufwand — die 15 von KoliBri übernommenen dagegen muss eine Headless-Basis selbst bauen.',
	},
};

/** Reihenfolge der Arten in Berichten. */
export const ART_FOLGE = ['einfach', 'eingabe', 'overlay', 'struktur', 'sammlung', 'datum', 'ruhe'];

/**
 * Alle 97 Komponenten, je Art getrennt nach Herkunft: „1:1“ sind direkt übernommene KoliBri-Komponenten
 * (kein eigener Fink-Code), „eigen“ sind eigene Fink-Komponenten.
 */
export const BESTAND = {
	einfach: {
		'1:1': ['button', 'button-link', 'link', 'link-button', 'form', 'input-checkbox', 'input-color', 'input-email', 'input-number', 'input-password', 'input-radio', 'input-range', 'input-text', 'textarea'],
		eigen: ['back-to-top', 'chip', 'fab', 'rating'],
	},
	eingabe: {
		'1:1': ['combobox', 'input-file', 'select', 'single-select'],
		eigen: ['feedback', 'file-upload', 'otp-input', 'range-slider', 'segmented', 'tag-input'],
	},
	overlay: {
		'1:1': ['dialog', 'drawer', 'popover-button', 'split-button', 'modal'],
		eigen: ['consent-banner', 'menu', 'popconfirm', 'tour'],
	},
	struktur: {
		'1:1': ['accordion', 'breadcrumb', 'details', 'nav', 'pagination', 'skip-nav', 'tabs', 'tree', 'tree-item'],
		eigen: ['bottom-nav', 'stepper', 'toc'],
	},
	sammlung: {
		'1:1': ['table-stateful', 'table-stateless'],
		eigen: ['carousel', 'image-list', 'infinite-scroll', 'list', 'task-list', 'transfer-list', 'virtual-list'],
	},
	datum: {
		'1:1': ['input-date'],
		eigen: ['calendar'],
	},
	ruhe: {
		'1:1': ['abbr', 'alert', 'avatar', 'badge', 'card', 'heading', 'icon', 'image', 'kolibri', 'meter', 'progress', 'quote', 'spin', 'toolbar', 'version'],
		eigen: [
			'app-shell',
			'avatar-group',
			'bar-chart',
			'code-block',
			'divider',
			'empty-state',
			'footer',
			'grid',
			'kbd',
			'logo',
			'page-header',
			'panel',
			'result',
			'selection-bar',
			'skeleton',
			'sparkline',
			'splitter',
			'stack',
			'stat-card',
			'status',
			'summary-list',
			'timeline',
		],
	},
};

export const VARIANTEN = {
	fink: { name: 'Fink', ordner: 'fink' },
	'react-aria': { name: 'React Aria', ordner: 'react-aria' },
	lion: { name: 'Lion', ordner: 'lion' },
	ark: { name: 'Ark UI', ordner: 'ark' },
	'base-ui': { name: 'Base UI', ordner: 'base-ui' },
};

/** Fehlt der Bibliothek ein Baustein für die Komponente, steht hier der Grund (kein Nachbau, kein Messwert). */
export const FEHLT = {
	calendar: { 'base-ui': 'Base UI 1.10.0 liefert keine Datumswahl; ein Kalender wäre vollständig selbst zu bauen.' },
};

const zähle = (dateien) => (dateien.length ? dateien.map((d) => `stichprobe/${d}`) : []);

/**
 * Die fünf nachgebauten Komponenten. dateien: eigener Code des Bausteins je Variante (Logik, Gestaltung,
 * eigene Texte), relativ zu src. Fink zählt bei 1:1-Komponenten null (der Baustein kommt von KoliBri, unter
 * dem Fink-Präfix registriert, der React-Adapter wird generiert); bei eigenen Komponenten die Fink-Quellen
 * samt genutztem Helfer und deutscher Texte (relativ zu packages/components/src des privaten Monorepos).
 */
export const KOMPONENTEN = [
	{
		id: 'input-text',
		tag: 'fink-input-text',
		art: 'einfach',
		herkunft: '1:1',
		titel: 'Pflichtfeld',
		dateien: {
			'react-aria': zähle(['input-text/react-aria.tsx', 'input-text/react-aria.css']),
			lion: zähle(['input-text/lion.ts']),
			ark: zähle(['input-text/ark.tsx', 'input-text/ark.css']),
			'base-ui': zähle(['input-text/base-ui.tsx', 'input-text/base-ui.css']),
		},
	},
	{
		id: 'dialog',
		tag: 'fink-dialog',
		art: 'overlay',
		herkunft: '1:1',
		titel: 'Modaler Dialog',
		dateien: {
			'react-aria': zähle(['dialog/react-aria.tsx', 'dialog/react-aria.css']),
			lion: zähle(['dialog/lion.ts']),
			ark: zähle(['dialog/ark.tsx', 'dialog/ark.css']),
			'base-ui': zähle(['dialog/base-ui.tsx', 'dialog/base-ui.css']),
		},
	},
	{
		id: 'tabs',
		tag: 'fink-tabs',
		art: 'struktur',
		herkunft: '1:1',
		titel: 'Tabs',
		dateien: {
			'react-aria': zähle(['tabs/react-aria.tsx', 'tabs/react-aria.css']),
			lion: zähle(['tabs/lion.ts']),
			ark: zähle(['tabs/ark.tsx', 'tabs/ark.css']),
			'base-ui': zähle(['tabs/base-ui.tsx', 'tabs/base-ui.css']),
		},
	},
	{
		id: 'table-stateful',
		tag: 'fink-table-stateful',
		art: 'sammlung',
		herkunft: '1:1',
		titel: 'Sortierbare Tabelle',
		dateien: {
			'react-aria': zähle(['table-stateful/react-aria.tsx', 'table-stateful/react-aria.css']),
			lion: zähle(['table-stateful/lion.ts']),
			ark: zähle(['table-stateful/ark.tsx', 'table-stateful/ark.css']),
			'base-ui': zähle(['table-stateful/base-ui.tsx', 'table-stateful/base-ui.css']),
		},
	},
	{
		id: 'calendar',
		tag: 'fink-calendar',
		art: 'datum',
		herkunft: 'eigen',
		titel: 'Monatskalender',
		fink: { dateien: ['components/calendar/calendar.tsx', 'components/calendar/calendar.css', 'utils/shared.ts'], texte: ['calendar'] },
		dateien: {
			'react-aria': zähle(['calendar/react-aria.tsx', 'calendar/react-aria.css', 'calendar/texte.ts']),
			lion: zähle(['calendar/lion.ts']),
			ark: zähle(['calendar/ark.tsx', 'calendar/ark.css', 'calendar/texte.ts']),
			'base-ui': zähle([]),
		},
	},
];

/**
 * Frühere Prüfseite mit zwei eigenen Eingaben (Tag-Eingabe auf chip, Datei-Upload) auf drei Basen. Die
 * Bausteine folgen derselben Einheit (Baustein mit Eigenschaften, Anwendung in der Seite), wurden aber nicht
 * in den neuen Prüfstand übernommen. Für Ark UI und Base UI fehlt die Art „eingabe“ deshalb als Messwert.
 */
export const PAAR = {
	titel: 'Tag-Eingabe und Datei-Upload',
	art: 'eingabe',
	komponenten: ['tag-input', 'file-upload'],
	fink: {
		dateien: ['components/tag-input/tag-input.tsx', 'components/tag-input/tag-input.css', 'components/chip/chip.tsx', 'components/chip/chip.css', 'components/file-upload/file-upload.tsx', 'components/file-upload/file-upload.css', 'utils/resolve-color.ts', 'utils/shared.ts'],
		texte: ['tagInput', 'fileUpload', 'chip'],
	},
	dateien: {
		'react-aria': ['react-aria/TagInput.tsx', 'react-aria/FileUpload.tsx', 'react-aria/styles.css', 'shared/texts.ts'],
		lion: ['lion/tag-input.ts', 'lion/file-upload.ts', 'lion/styles.css', 'shared/texts.ts'],
	},
};

/**
 * Seiten (ohne Endung .html) je Variante: die leere Seite für die Grundlast, je Komponente eine Seite, eine
 * Seite mit allen fünf Komponenten (was eine Seite lädt, die alles zeigt) und die frühere Prüfseite.
 */
export const SEITEN = [
	...Object.keys(VARIANTEN).map((v) => ({ variante: v, pfad: `stichprobe/leer-${v}`, leer: true })),
	...KOMPONENTEN.flatMap((k) => Object.keys(VARIANTEN).map((v) => ({ variante: v, pfad: `stichprobe/${k.id}-${v}`, komponente: k.id }))),
	...Object.keys(VARIANTEN).map((v) => ({ variante: v, pfad: `stichprobe/alle-${v}`, alle: true })),
	{ variante: 'fink', pfad: 'kolibri', paar: true },
	{ variante: 'react-aria', pfad: 'react-aria', paar: true },
	{ variante: 'lion', pfad: 'lion', paar: true },
];

/** URL einer Seite im gebauten dist-stichprobe. */
export const seiteUrl = (seite) => `${seite.pfad}.html`;
