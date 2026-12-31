import { a11y } from './en/a11y';
import { composition } from './en/composition';
import { gettingStarted } from './en/getting-started';
import { headless } from './en/headless';
import { migration } from './en/migration';
import { performance } from './en/performance';
import { site } from './en/site';
import { site2 } from './en/site2';
import { site3 } from './en/site3';
import { componentsIndex } from './en/components-index';
import { starters } from './en/starters';
import { themes } from './en/themes';
import { wellen } from './en/wellen';

/** Englische Übersetzungen, Schlüssel sind die deutschen Ausgangstexte. */
export const en: Record<string, string> = {
	...site,
	...site2,
	...site3,
	...composition,
	...performance,
	...migration,
	...headless,
	...a11y,
	...themes,
	...gettingStarted,
	...starters,
	...componentsIndex,
	...wellen,
	// Allgemeine Wörter, die mehrere Seiten nutzen.
	keine: 'none',
	React: 'React',
	Komponente: 'Component',
	Komponenten: 'Components',
	Art: 'Kind',
	und: 'and',
	Fink: 'Fink',
	Status: 'Status',
	Katalog: 'Catalogue',
	Absenden: 'Submit',
	'„War diese Seite hilfreich?“ mit Kommentar bei „Nein“ – kurzes Seitenfeedback ohne Kontaktformular.':
		'“Was this page helpful?” with a comment on “No” – short page feedback without a contact form.',
	'Antrag {{id}}': 'Application {{id}}',
	'Inhalte werden geladen': 'Loading content',
	'{{count}} von {{total}} Patterns': '{{count}} of {{total}} patterns',
	'Dialog & Bestätigung': 'Dialog & confirmation',
	'Einträge {{from}}–{{to}} von {{total}}': 'Items {{from}}–{{to}} of {{total}}',
	'Endet bald': 'Closing soon',
	Finanzierung: 'Financing',
	Geschlossen: 'Closed',
	'Kontrast auf Fläche ({{scheme}})': 'Contrast on surface ({{scheme}})',
	'Online-Antrag': 'Online application',
	'bis 20.000 €': 'up to €20,000',
	'bis 250.000 €': 'up to €250,000',
	'bis 50.000 €': 'up to €50,000',
	'{{count}} Anträge gefunden': '{{count}} applications found',
	'{{count}} von {{total}} Komponenten': '{{count}} of {{total}} components',
	'Navigation & Struktur': 'Navigation & structure',
	'Suche & Daten': 'Search & data',
	'Formulare & Eingabe': 'Forms & input',
	'Feedback & Status': 'Feedback & status',
	Doku: 'Docs',
	LÖSCHEN: 'DELETE',
	'Geben Sie zur Bestätigung LÖSCHEN ein.': 'Type DELETE to confirm.',
	'Mehr erfahren': 'Learn more',
	'Datenschutz-Einstellungen': 'Privacy settings',
	'Diese Website misst die Nutzung der Seiten mit einer eigenen Matomo-Statistik (stats.modevel.de, ohne Weitergabe an Dritte). Die Messung wird erst nach Ihrer Zustimmung geladen; bei Ablehnen werden keine Statistik-Cookies gesetzt und nichts geladen.':
		'This website measures page usage with its own Matomo statistics (stats.modevel.de, no sharing with third parties). Measurement is only loaded after your consent; if you decline, no statistics cookies are set and nothing is loaded.',
	Zustimmen: 'Accept',
	Ablehnen: 'Decline',
	'Cookie-Einstellungen': 'Cookie settings',
};
