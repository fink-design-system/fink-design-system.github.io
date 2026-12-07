/**
 * Minimale KoliBri-Integrationsseite: nur register mit theme-default und ein statisches kol-badge, kein Fink
 * und kein React. Zeigt je KoliBri-Version, was die Einbindung selbst lädt: Kern, Theme und die nachgeladenen
 * Komponenten des Badges. Nur Prüfstand, zählt nicht zum Aufwand einer Variante.
 */
import { register } from '@public-ui/components';
import { DEFAULT } from '@public-ui/theme-default';
import { defineCustomElements } from '@public-ui/components/loader';

void register([DEFAULT], [defineCustomElements]);
