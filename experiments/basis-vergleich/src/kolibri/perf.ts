/**
 * Messseite für Renderzeit und Speicher: registriert KoliBri pur (Kern, Default-Theme, keine Fink-Bestandteile).
 * Das Messskript fügt danach viele Komponenten ein (mit und ohne Icons). Die Kolicons-Schrift kommt aus dem
 * jeweils gebauten KoliBri-Paket, über denselben Alias wie der Rest der Seite. Prüfstand, zählt nicht zum Aufwand.
 */
import '@public-ui/components/assets/kolicons/style.css';
import { register } from '@public-ui/components';
import { DEFAULT } from '@public-ui/theme-default';
import { defineCustomElements } from '@public-ui/components/loader';

declare global {
	interface Window {
		kolibriReady?: Promise<unknown>;
	}
}

window.kolibriReady = register([DEFAULT], [defineCustomElements]);
