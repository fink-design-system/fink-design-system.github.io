/** Englische Texte der Seite Getting Started. */
export const gettingStarted: Record<string, string> = {
	'Getting Started': 'Getting started',
	'Fink in fünf Minuten in eine Anwendung bringen – ohne Framework, mit React, Vue oder Angular.':
		'Bring Fink into an application in five minutes – without a framework, with React, Vue or Angular.',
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
	'Server-Rendering: renderToFinkString aus @fink-ui/react/ssr liefert die Seite mit Shadow DOM und Theme fertig aus, <FinkProvider ssr> hydriert sie (Vorlage react-router).':
		'Server rendering: renderToFinkString from @fink-ui/react/ssr delivers the page fully rendered with shadow DOM and theme, <FinkProvider ssr> hydrates it (template react-router).',
	'Formularfelder binden mit v-model wie <input>; Hell/Dunkel mit useFinkColorScheme().':
		'Form fields bind with v-model like <input>; light/dark with useFinkColorScheme().',
	'Zwei Pakete installieren: den Adapter des Frameworks (ohne Framework @fink-ui/components) und das Theme @fink-ui/theme-default. KoliBri kommt als Abhängigkeit mit, ein Theme bringt die Bibliothek nicht mit.':
		"Install two packages: the framework's adapter (without a framework @fink-ui/components) and the theme @fink-ui/theme-default. KoliBri comes along as a dependency; the library ships no theme.",
	'Zwei Stylesheets laden: fink.css des Adapters (Seitenschrift und -farben aus den Tokens) und @fink-ui/theme-default/fink.css (Icon-Fonts).':
		"Load two stylesheets: the adapter's fink.css (page font and colours from the tokens) and @fink-ui/theme-default/fink.css (icon fonts).",
	"Einmal beim Start registrieren: import '@fink-ui/theme-default/auto' meldet das Fink-Theme an, danach defineCustomElements() oder in React <FinkProvider>.":
		"Register once at startup: import '@fink-ui/theme-default/auto' registers the Fink theme, then defineCustomElements() or, in React, <FinkProvider>.",
	'FinkProvider registriert die Komponenten und verwaltet Farbschema, Theme und Sprache (useFink()). Ohne Provider genügt await defineCustomElements() vor dem ersten Rendern.':
		'FinkProvider registers the components and manages colour scheme, theme and language (useFink()). Without the provider, await defineCustomElements() before the first render is enough.',
	'Formulare: register von React Hook Form funktioniert an den Eingabefeldern direkt.': "Forms: React Hook Form's register works directly on the input fields.",
	'Wer fink-* direkt ins Template schreibt, meldet die Tags dem Compiler als Custom Elements (isCustomElement); die Vorlage zeigt es.':
		'Writing fink-* directly in templates? Declare the tags as custom elements to the compiler (isCustomElement); the template shows how.',
	'Nuxt: Registrierung als Client-Plugin, der Fink-Teil in <ClientOnly>.': 'Nuxt: register in a client plugin, the Fink part in <ClientOnly>.',
	'Objekte, Arrays und Funktionen binden ([_on], [_tasks]), Events in runden Klammern ((finkTaskSelect)). Text-Props gehen mit importierter Komponente auch statisch.':
		'Bind objects, arrays and functions ([_on], [_tasks]), events in round brackets ((finkTaskSelect)). With the imported component, text props also work statically.',
	'formControl, formControlName und ngModel funktionieren an den Eingabefeldern; _on-Callbacks aktualisieren die Ansicht.':
		'formControl, formControlName and ngModel work on the input fields; _on callbacks update the view.',
	'Eigenes CSS: Tokens lesen': 'Your own CSS: read the tokens',
	'Die Bibliothek legt die Tokens des aktiven Themes lesend ins Dokument. Seitenlayout und eigene Bereiche nutzen sie direkt und folgen damit Theme und Farbschema, ohne Werte zu kopieren.':
		'The library puts the tokens of the active theme on the document, read-only. Page layout and your own areas use them directly and follow theme and colour scheme without copying values.',
	'Einzelne Tokens ändern: am Element setzen, nicht auf :root. Die Komponenten nehmen ihre Tokens aus dem eigenen Shadow Root; für mehr als ein paar Elemente ist ein eigenes Theme der bessere Weg.':
		'Change single tokens on the element, not on :root. The components take their tokens from their own shadow root; for more than a few elements, a custom theme is the better way.',
	'Editor: Autovervollständigung in HTML und Angular-Templates': 'Editor: autocompletion in HTML and Angular templates',
	'Die Bibliothek liefert Editor-Daten für alle fink-*-Elemente: vscode-custom-data.json für VS Code und custom-elements.json. Eine Zeile in .vscode/settings.json genügt; die Vorlagen angular, html und astro bringen sie mit. React und Vue prüfen über die Typen der Adapter.':
		'The library ships editor data for all fink-* elements: vscode-custom-data.json for VS Code and custom-elements.json. One line in .vscode/settings.json is enough; the angular, html and astro templates include it. React and Vue check through the types of the adapters.',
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
	'Lauffähige Beispiele:': 'Runnable examples:',
	Weiter: 'Next',
	'Design anpassen: Tokens und Themes': 'Customise the design: tokens and themes',
	'Alle Komponenten': 'All components',
};
