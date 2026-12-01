/** Englische Texte der Migration-&-Mapping-Unterseite der KoliBri-Nachnutzung. */
export const migration: Record<string, string> = {
	'Migration & Mapping': 'Migration & mapping',
	'Das Lösungskonzept hinter der Zusammensetzung: Was KoliBri erfüllt, bleibt 1:1 KoliBri und wird nur unter dem Präfix fink- registriert – Anwendungen sehen nie kol-*. Eigene Komponenten entstehen nur für echte Lücken. Stand 27.11.2026, KoliBri 5.0.0-beta.3.':
		'The solution concept behind the composition: whatever KoliBri covers stays 1:1 KoliBri and is only registered under the fink- prefix – applications never see kol-*. Own components exist only for real gaps. As of 27 Nov 2026, KoliBri 5.0.0-beta.3.',
	Lösungskonzept: 'Solution concept',
	'1:1 übernehmen: Der Global Script in @fink/components registriert alle KoliBri-Komponenten mit transformTagName kol-* → fink-*. Props und Verhalten bleiben unverändert KoliBri; im DOM heißen sie fink-*, in React, Vue und Angular Fink* (FinkButton).':
		'Adopt 1:1: the global script in @fink/components registers every KoliBri component with transformTagName kol-* → fink-*. Props and behaviour stay unchanged KoliBri; in the DOM they are named fink-*, in React, Vue and Angular Fink* (FinkButton).',
	'Exporte erzeugt der Build: Die Adapter leiten FinkButton & Co. beim Bauen aus der installierten KoliBri-Version ab – ein KoliBri-Update bringt neue Komponenten ohne Codeänderung mit.':
		'The build produces the exports: the adapters derive FinkButton & co. from the installed KoliBri version at build time – a KoliBri update ships new components without any code change.',
	'Kollisionen bricht der Build ab: Eigene Komponenten dürfen keinen Namen tragen, den KoliBri belegt (rename-exports.mjs, kolibri-angular.mjs). KoliBri schließt eine Lücke nach, wird die eigene Komponente umbenannt oder entfernt.':
		'Collisions fail the build: own components must not take a name KoliBri uses (rename-exports.mjs, kolibri-angular.mjs). If KoliBri closes a gap later, the own component is renamed or removed.',
	'Eigene Komponenten nur für Lücken: Für alles Interaktive nutzen sie die KoliBri-Bausteine, nie rohe <button>, <a> oder <input>, wenn KoliBri das Element hat. Welche das sind, zeigt die Matrix auf der Übersichtsseite.':
		'Own components only for gaps: for everything interactive they use the KoliBri building blocks, never raw <button>, <a> or <input> when KoliBri provides the element. The matrix on the overview page shows which those are.',
	'Stand des Mappings (27.11.2026): 50 Komponenten 1:1 unter dem Fink-Präfix, dazu 47 eigene Fink-Komponenten (Kompositionen, Muster-Bausteine, Layout-Primitive). Die Live-Zählung mit Nutzung aller Komponenten steht auf der Übersichtsseite.':
		'Mapping status (27 Nov 2026): 50 components 1:1 under the Fink prefix, plus 47 own Fink components (compositions, pattern building blocks, layout primitives). The live count with usage of every component is on the overview page.',
	'KoliBri 1:1 unter dem Fink-Präfix': 'KoliBri 1:1 under the Fink prefix',
	'Gruppiert nach Aufgabe; fink-modal ist veraltet und wird nicht mehr registriert.': 'Grouped by purpose; fink-modal is deprecated and no longer registered.',
	'KoliBri-Komponenten 1:1 unter dem Fink-Präfix, nach Gruppen': 'KoliBri components 1:1 under the Fink prefix, by group',
	Gruppe: 'Group',
	Elemente: 'Elements',
	'Was sich für Anwendungen ändert': 'What changes for applications',
	'Umstieg von KoliBri direkt auf Fink, Vorher und Nachher': 'Switching from KoliBri directly to Fink, before and after',
	'Vorher (KoliBri direkt)': 'Before (KoliBri directly)',
	'Nachher (Fink)': 'After (Fink)',
	'Unverändert bleiben Props (_label, _on …), Events der eigenen Komponenten (finkTaskSelect …), CSS-Klassen im Shadow DOM (.kol-button), die KoliBri-Hooks (--kolibri-*, --kol-surface) und die Übersetzungsschlüssel.':
		'Unchanged: props (_label, _on …), events of the own components (finkTaskSelect …), CSS classes in the shadow DOM (.kol-button), the KoliBri hooks (--kolibri-*, --kol-surface) and the translation keys.',
	'Schritte für eine Anwendung': 'Steps for an application',
	'Nur den Adapter eintragen (@fink/react, @fink/vue, @fink/angular; ohne Framework @fink/components), andere @fink/*- und @public-ui/*-Pakete entfernen.':
		'Add only the adapter (@fink/react, @fink/vue, @fink/angular; without a framework @fink/components) and remove other @fink/* and @public-ui/* packages.',
	"import '@fink/react/fink.css' statt @fink/tokens/tokens.css; Icon-Font-Kopien im App-Build entfernen.":
		"Import '@fink/react/fink.css' instead of @fink/tokens/tokens.css; remove icon font copies from the app build.",
	'Beim Start await defineCustomElements() aufrufen (vorher <html lang> und optional data-theme setzen) bzw. FinkProvider verwenden.':
		'Call await defineCustomElements() at startup (after setting <html lang> and optionally data-theme) or use FinkProvider.',
	'In Templates, Selektoren und Tests kol-<name> durch fink-<name> ersetzen, in React, Vue und Angular Kol<Name> durch Fink<Name>. Nicht ersetzen: CSS-Klassen (.kol-button), BEM-Klassen (kol-alert__closer), CSS-Variablen (--kol-surface), Übersetzungsschlüssel.':
		'In templates, selectors and tests replace kol-<name> with fink-<name>, and Kol<Name> with Fink<Name> in React, Vue and Angular. Do not replace: CSS classes (.kol-button), BEM classes (kol-alert__closer), CSS variables (--kol-surface), translation keys.',
	'Angular: Komponenten aus @fink/angular importieren (FinkButton, Selektor fink-button).':
		'Angular: import components from @fink/angular (FinkButton, selector fink-button).',
	'Lösungskonzept: 50 Komponenten 1:1 unter dem Fink-Präfix, Umstiegsschritte für Anwendungen.':
		'Solution concept: 50 components 1:1 under the Fink prefix, migration steps for applications.',
};
