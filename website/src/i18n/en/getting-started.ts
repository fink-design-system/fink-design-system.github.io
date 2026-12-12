/** Englische Texte der Seite Getting Started. */
export const gettingStarted: Record<string, string> = {
	'Getting Started': 'Getting started',
	'Fink in fünf Minuten in eine Anwendung bringen – ohne Framework, mit React, Vue oder Angular.':
		'Bring Fink into an application in five minutes – without a framework, with React, Vue or Angular.',
	'Ein Paket installieren. KoliBri, Theme und Tokens kommen als Abhängigkeiten mit.':
		'Install one package. KoliBri, theme and tokens come along as dependencies.',
	'Ein Stylesheet laden: fink.css (Icon-Fonts, Design Tokens, Seitenschrift).': 'Load one stylesheet: fink.css (icon fonts, design tokens, page font).',
	'Einmal beim Start registrieren: defineCustomElements().': 'Register once at startup: defineCustomElements().',
	'Komponenten nutzen: Im DOM heißt alles fink-*, in React, Vue und Angular heißen alle Komponenten Fink*.':
		'Use the components: in the DOM everything is called fink-*, in React, Vue and Angular all components are called Fink*.',
	'Sprache und Theme liest die Bibliothek beim Registrieren von <html>: lang="de" oder lang="en", optional data-theme. Das Farbschema folgt color-scheme am Dokument.':
		'The library reads language and theme from <html> when registering: lang="de" or lang="en", optionally data-theme. The colour scheme follows color-scheme on the document.',
	'Ohne Framework und ohne Bundler: Stylesheet und ESM-Build direkt einbinden, die Elemente heißen fink-*.':
		'Without a framework and without a bundler: include the stylesheet and the ESM build directly, the elements are called fink-*.',
	'Text-Props stehen als Attribut im Markup, Props mit Objekten oder Funktionen (z. B. _on) werden als Property gesetzt.':
		'Text props are attributes in the markup, props with objects or functions (e.g. _on) are set as properties.',
	'Events der eigenen Komponenten sind DOM-Events in camelCase, z. B. finkTaskSelect.':
		'Events of the own components are DOM events in camelCase, e.g. finkTaskSelect.',
	'Alle Komponenten heißen Fink*, die von KoliBri (FinkButton) wie die eigenen (FinkTaskList).':
		"All components are called Fink*, KoliBri's (FinkButton) as well as the own ones (FinkTaskList).",
	'Statt defineCustomElements() kann FinkProvider die App umschließen: Er registriert selbst und verwaltet Farbschema, Theme und Sprache.':
		'Instead of defineCustomElements(), FinkProvider can wrap the app: it registers on its own and manages colour scheme, theme and language.',
	'Server-Rendering: renderToFinkString aus @fink-ui/react/ssr liefert die Seite mit Shadow DOM und Theme fertig aus, <FinkProvider ssr> hydriert sie (Vorlage react-router).':
		'Server rendering: renderToFinkString from @fink-ui/react/ssr delivers the page fully rendered with shadow DOM and theme, <FinkProvider ssr> hydrates it (template react-router).',
	'Formularfelder binden mit v-model wie <input>; Hell/Dunkel mit useFinkColorScheme().':
		'Form fields bind with v-model like <input>; light/dark with useFinkColorScheme().',
	'Nuxt: Registrierung als Client-Plugin.': 'Nuxt: register in a client plugin.',
	'Server-Rendering': 'Server rendering',
	'Schnellstart: neue App anlegen': 'Quick start: create a new app',
	'Ein Befehl legt eine fertige App an: Startseite mit Hell/Dunkel-Schalter und ein Formular mit Validierung, Fehlerliste und Bestätigungsdialog. Fink kommt von npm, die Vorlage ist mit derselben Version getestet.':
		'One command creates a complete app: a start page with a light/dark switch and a form with validation, error list and confirmation dialog. Fink comes from npm; the template is tested with the same version.',
	'Vorlagen für --template:': 'Templates for --template:',
	'Ohne --template fragt der Befehl nach. Alle Vorlagen laufen unten live in der Galerie; von Hand einbinden zeigen die Abschnitte danach.':
		'Without --template the command asks. All templates run live in the gallery below; the next sections show how to integrate by hand.',
	'Von Hand einbinden: immer dasselbe Muster': 'By hand: always the same pattern',
	'Props mit Objekten binden (:_on, :_tasks), Events in camelCase (@finkTaskSelect).':
		'Bind props with objects (:_on, :_tasks), events in camelCase (@finkTaskSelect).',
	'Alle Komponenten sind Standalone-Komponenten mit fink-*-Selektor, auch die von KoliBri.':
		"All components are standalone components with a fink-* selector, KoliBri's too.",
	'Props mit Objekten oder Großbuchstaben binden ([_on], [_hideLabel]="true"), Events in runden Klammern ((finkTaskSelect)).':
		'Bind props with objects or capital letters ([_on], [_hideLabel]="true"), events in round brackets ((finkTaskSelect)).',
	'Lauffähige Beispiele:': 'Runnable examples:',
	Weiter: 'Next',
	'Design anpassen: Tokens und Themes': 'Customise the design: tokens and themes',
	'Alle Komponenten': 'All components',
};
