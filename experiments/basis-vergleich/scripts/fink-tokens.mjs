/**
 * Schreibt die Fink-Tokens des installierten @fink-ui/theme-default als Dokument-Stylesheet nach
 * src/shared/fink-tokens.css. Seit Fink 0.9 legt das Theme die Tokens nur auf :host jeder Komponente (ADR-15); die
 * Nachbauten und der Seitenrahmen brauchen sie im Dokument. Prüfstand, zählt nicht zum Aufwand.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { tokenDeclarations } from '@fink-ui/theme-default';

const version = JSON.parse(readFileSync(new URL('../node_modules/@fink-ui/theme-default/package.json', import.meta.url))).version;
const ziel = new URL('../src/shared/fink-tokens.css', import.meta.url);
writeFileSync(ziel, `/* Erzeugt mit scripts/fink-tokens.mjs aus @fink-ui/theme-default ${version}. Prüfstand, zählt nicht zum Aufwand. */\n:root {\n${tokenDeclarations}\n}\n`);
console.log(`src/shared/fink-tokens.css aus @fink-ui/theme-default ${version}`);
