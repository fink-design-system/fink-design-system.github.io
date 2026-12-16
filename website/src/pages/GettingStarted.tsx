import { FinkCodeBlock, FinkLink, FinkPageHeader, type FinkCodeTab } from '@fink-ui/react';
import { t } from '../i18n';
import { StarterGallery, TEMPLATES_URL } from './Starters';

const quickStart: FinkCodeTab[] = [
	{
		label: 'npm',
		language: 'bash',
		filename: 'Terminal',
		code: `npm create @fink-ui/app@latest my-app -- --template react
cd my-app
npm install
npm run dev`,
	},
	{
		label: 'pnpm',
		language: 'bash',
		filename: 'Terminal',
		code: `pnpm create @fink-ui/app my-app --template react
cd my-app
pnpm install
pnpm dev`,
	},
	{
		label: t('Server-Rendering'),
		language: 'bash',
		filename: 'Terminal',
		code: `npm create @fink-ui/app@latest my-app -- --template react-router
cd my-app
npm install
npm run build && npm start   # http://localhost:3000`,
	},
];

const templates: Array<[string, string]> = [
	['react', 'React 19 + Vite'],
	['vue', 'Vue 3 + Vite'],
	['angular', 'Angular'],
	['html', 'HTML'],
	['nextjs', 'Next.js'],
	['react-router', 'React Router (SSR)'],
	['nuxt', 'Nuxt'],
	['astro', 'Astro'],
];

const html: FinkCodeTab[] = [
	{ label: 'Terminal', language: 'bash', filename: 'Terminal', code: 'npm install @fink-ui/components @fink-ui/theme-default' },
	{
		label: 'index.html',
		language: 'html',
		filename: 'index.html',
		code: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <link rel="stylesheet" href="node_modules/@fink-ui/components/dist/fink/fink.css" />
    <link rel="stylesheet" href="node_modules/@fink-ui/theme-default/fink.css" />
    <!-- Ohne Build-Schritt löst die Import-Map die Imports des Themes auf. -->
    <script type="importmap">
      { "imports": { "@fink-ui/components/": "./node_modules/@fink-ui/components/" } }
    </script>
    <!-- Erst das Theme anmelden, dann registriert der ESM-Build die eigenen Komponenten und KoliBri als fink-*. -->
    <script type="module" src="node_modules/@fink-ui/theme-default/dist/auto.mjs"></script>
    <script type="module" src="node_modules/@fink-ui/components/dist/fink/fink.esm.js"></script>
  </head>
  <body>
    <fink-page-header _heading="Antrag"></fink-page-header>
    <fink-input-text id="name" _label="Name" _required></fink-input-text>
    <fink-button id="save" _label="Speichern" _variant="primary"></fink-button>

    <script type="module">
      // Props mit Objekten oder Funktionen als Property, Text-Props als Attribut.
      document.querySelector('#save')._on = {
        onClick: async () => alert(\`Gespeichert für \${(await document.querySelector('#name').getValue()) ?? ''}\`),
      };
    </script>
  </body>
</html>`,
	},
	{
		label: 'Mit Bundler',
		language: 'ts',
		filename: 'main.ts',
		code: `import '@fink-ui/components/dist/collection/fink.css';
import '@fink-ui/theme-default/fink.css';
import '@fink-ui/theme-default/auto'; // meldet das Fink-Theme an
import { defineCustomElements } from '@fink-ui/components/dist/loader/index.js';

await defineCustomElements();

document.querySelector('fink-task-list')?.addEventListener('finkTaskSelect', (event) => {
  console.log((event as CustomEvent<string>).detail);
});`,
	},
];

const react: FinkCodeTab[] = [
	{ label: 'Terminal', language: 'bash', filename: 'Terminal', code: 'npm install @fink-ui/react @fink-ui/theme-default' },
	{
		label: 'main.tsx',
		language: 'tsx',
		filename: 'main.tsx',
		code: `import '@fink-ui/react/fink.css';
import '@fink-ui/theme-default/fink.css';
import '@fink-ui/theme-default/auto'; // meldet das Fink-Theme an
import { FinkProvider } from '@fink-ui/react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <FinkProvider>
    <App />
  </FinkProvider>,
);`,
	},
	{
		label: 'App.tsx',
		language: 'tsx',
		filename: 'App.tsx',
		code: `import { useState } from 'react';
import { FinkAlert, FinkButton, FinkInputText, FinkTaskList, type FinkTask } from '@fink-ui/react';

const tasks: FinkTask[] = [
  { id: 'angaben', label: 'Angaben machen', status: 'done' },
  { id: 'nachweise', label: 'Nachweise hochladen', status: 'todo' },
];

export function App() {
  const [name, setName] = useState('');
  const [task, setTask] = useState<string>();

  return (
    <main>
      <FinkInputText _label="Name" _value={name} _on={{ onInput: (_event, value) => setName(String(value ?? '')) }} />
      <FinkButton _label="Speichern" _variant="primary" _on={{ onClick: () => alert(\`Gespeichert für \${name}\`) }} />
      <FinkTaskList _tasks={tasks} onFinkTaskSelect={(event) => setTask(event.detail)} />
      {task && <FinkAlert _label={\`Gewählt: \${task}\`} _type="info" />}
    </main>
  );
}`,
	},
];

const vue: FinkCodeTab[] = [
	{ label: 'Terminal', language: 'bash', filename: 'Terminal', code: 'npm install @fink-ui/vue @fink-ui/theme-default' },
	{
		label: 'main.ts',
		language: 'ts',
		filename: 'main.ts',
		code: `import '@fink-ui/vue/fink.css';
import '@fink-ui/theme-default/fink.css';
import '@fink-ui/theme-default/auto'; // meldet das Fink-Theme an
import { createApp } from 'vue';
import { defineCustomElements } from '@fink-ui/vue';
import App from './App.vue';

await defineCustomElements();
createApp(App).mount('#app');`,
	},
	{
		label: 'App.vue',
		language: 'html',
		filename: 'App.vue',
		code: `<script setup lang="ts">
import { ref } from 'vue';
import { FinkAlert, FinkButton, FinkTaskList, type FinkTask, type FinkTaskListCustomEvent } from '@fink-ui/vue';

const tasks: FinkTask[] = [
  { id: 'angaben', label: 'Angaben machen', status: 'done' },
  { id: 'nachweise', label: 'Nachweise hochladen', status: 'todo' },
];
const task = ref<string>();
const onSave = { onClick: () => alert('Gespeichert') };
const onSelect = (event: FinkTaskListCustomEvent<string>) => (task.value = event.detail);
</script>

<template>
  <main>
    <FinkButton _label="Speichern" _variant="primary" :_on="onSave" />
    <FinkTaskList :_tasks="tasks" @finkTaskSelect="onSelect" />
    <FinkAlert v-if="task" :_label="\`Gewählt: \${task}\`" _type="info" />
  </main>
</template>`,
	},
];

const angular: FinkCodeTab[] = [
	{ label: 'Terminal', language: 'bash', filename: 'Terminal', code: 'npm install @fink-ui/angular @fink-ui/theme-default' },
	{
		label: 'angular.json',
		language: 'json',
		filename: 'angular.json',
		code: `"build": {
  "options": {
    "styles": ["node_modules/@fink-ui/angular/fink.css", "node_modules/@fink-ui/theme-default/fink.css"]
  }
}`,
	},
	{
		label: 'main.ts',
		language: 'ts',
		filename: 'main.ts',
		code: `import '@fink-ui/theme-default/auto'; // meldet das Fink-Theme an
import { bootstrapApplication } from '@angular/platform-browser';
import { defineCustomElements } from '@fink-ui/angular';
import { App } from './app/app';

await defineCustomElements();
await bootstrapApplication(App);`,
	},
	{
		label: 'app.ts',
		language: 'ts',
		filename: 'app/app.ts',
		code: `import { Component, signal } from '@angular/core';
import { FinkAlert, FinkButton, FinkTaskList, type FinkTask, type FinkTaskListCustomEvent } from '@fink-ui/angular';

@Component({
  selector: 'app-root',
  imports: [FinkAlert, FinkButton, FinkTaskList],
  template: \`
    <main>
      <fink-button _label="Speichern" _variant="primary" [_on]="onSave"></fink-button>
      <fink-task-list [_tasks]="tasks" (finkTaskSelect)="onSelect($event)"></fink-task-list>
      @if (task(); as id) {
        <fink-alert [_label]="'Gewählt: ' + id" _type="info"></fink-alert>
      }
    </main>
  \`,
})
export class App {
  protected readonly tasks: FinkTask[] = [
    { id: 'angaben', label: 'Angaben machen', status: 'done' },
    { id: 'nachweise', label: 'Nachweise hochladen', status: 'todo' },
  ];
  protected readonly task = signal<string | null>(null);
  protected readonly onSave = { onClick: () => alert('Gespeichert') };

  protected onSelect(event: FinkTaskListCustomEvent<string>): void {
    this.task.set(event.detail);
  }
}`,
	},
];

const tokens: FinkCodeTab[] = [
	{
		label: 'CSS',
		language: 'css',
		filename: 'layout.css',
		code: `/* Eigenes Layout liest die Tokens aus dem Dokument. */
.sidebar {
  background: var(--fink-color-light);
  border-inline-end: var(--fink-border-width) solid var(--fink-color-edge);
}

/* Einzelne Tokens am Element ändern, nicht auf :root. */
fink-button,
fink-input-text {
  --fink-color-primary: #004b87;
}`,
	},
];

const editor: FinkCodeTab[] = [
	{
		label: 'Angular',
		language: 'json',
		filename: '.vscode/settings.json',
		code: `{
  "html.customData": ["./node_modules/@fink-ui/angular/vscode-custom-data.json"]
}`,
	},
	{
		label: 'HTML, Astro',
		language: 'json',
		filename: '.vscode/settings.json',
		code: `{
  "html.customData": ["./node_modules/@fink-ui/components/dist/vscode-custom-data.json"]
}`,
	},
];

interface Case {
	id: string;
	title: string;
	pkg: string;
	tabs: FinkCodeTab[];
	notes: string[];
	samples: Array<[string, string]>;
}

const cases: Case[] = [
	{
		id: 'html',
		title: 'HTML',
		pkg: '@fink-ui/components',
		tabs: html,
		notes: [
			t('Ohne Framework und ohne Bundler: Stylesheet und ESM-Build direkt einbinden, die Elemente heißen fink-*.'),
			t('Text-Props stehen als Attribut im Markup, Props mit Objekten oder Funktionen (z. B. _on) werden als Property gesetzt.'),
			t('Events der eigenen Komponenten sind DOM-Events in camelCase, z. B. finkTaskSelect.'),
		],
		samples: [
			['HTML', 'html'],
			['Astro', 'astro'],
		],
	},
	{
		id: 'react',
		title: 'React',
		pkg: '@fink-ui/react',
		tabs: react,
		notes: [
			t('Alle Komponenten heißen Fink*, die von KoliBri (FinkButton) wie die eigenen (FinkTaskList).'),
			t(
				'FinkProvider registriert die Komponenten und verwaltet Farbschema, Theme und Sprache (useFink()). Ohne Provider genügt await defineCustomElements() vor dem ersten Rendern.',
			),
			t('Formulare: register von React Hook Form funktioniert an den Eingabefeldern direkt.'),
			t(
				'Server-Rendering: renderToFinkString aus @fink-ui/react/ssr liefert die Seite mit Shadow DOM und Theme fertig aus, <FinkProvider ssr> hydriert sie (Vorlage react-router).',
			),
		],
		samples: [
			['React', 'react'],
			['Next.js', 'nextjs'],
			['React Router', 'react-router'],
		],
	},
	{
		id: 'vue',
		title: 'Vue',
		pkg: '@fink-ui/vue',
		tabs: vue,
		notes: [
			t('Props mit Objekten binden (:_on, :_tasks), Events in camelCase (@finkTaskSelect).'),
			t('Formularfelder binden mit v-model wie <input>; Hell/Dunkel mit useFinkColorScheme().'),
			t('Wer fink-* direkt ins Template schreibt, meldet die Tags dem Compiler als Custom Elements (isCustomElement); die Vorlage zeigt es.'),
			t('Nuxt: Registrierung als Client-Plugin, der Fink-Teil in <ClientOnly>.'),
		],
		samples: [
			['Vue', 'vue'],
			['Nuxt', 'nuxt'],
		],
	},
	{
		id: 'angular',
		title: 'Angular',
		pkg: '@fink-ui/angular',
		tabs: angular,
		notes: [
			t('Alle Komponenten sind Standalone-Komponenten mit fink-*-Selektor, auch die von KoliBri.'),
			t(
				'Objekte, Arrays und Funktionen binden ([_on], [_tasks]), Events in runden Klammern ((finkTaskSelect)). Text-Props gehen mit importierter Komponente auch statisch.',
			),
			t('formControl, formControlName und ngModel funktionieren an den Eingabefeldern; _on-Callbacks aktualisieren die Ansicht.'),
		],
		samples: [['Angular', 'angular']],
	},
];

/** Getting Started: Einbindung in HTML, React, Vue und Angular in jeweils vier Schritten. */
export function GettingStarted() {
	return (
		<>
			<FinkPageHeader
				_heading={t('Getting Started')}
				_description={t('Fink in fünf Minuten in eine Anwendung bringen – ohne Framework, mit React, Vue oder Angular.')}
			/>

			<section className="section" aria-labelledby="gs-create">
				<h2 id="gs-create">{t('Schnellstart: neue App anlegen')}</h2>
				<p className="prose">
					{t(
						'Ein Befehl legt eine fertige App an: Startseite mit Hell/Dunkel-Schalter und ein Formular mit Validierung, Fehlerliste und Bestätigungsdialog. Fink kommt von npm, die Vorlage ist mit derselben Version getestet.',
					)}
				</p>
				<FinkCodeBlock _tabs={quickStart} />
				<p className="prose">{t('Vorlagen für --template:')}</p>
				<ul className="prose">
					{templates.map(([id, label]) => (
						<li key={id}>
							<code>{id}</code> – <FinkLink _href={`${TEMPLATES_URL}/${id}`} _label={label} _target="_blank" />
						</li>
					))}
				</ul>
				<p className="prose">
					{t('Ohne --template fragt der Befehl nach. Alle Vorlagen laufen unten live in der Galerie; von Hand einbinden zeigen die Abschnitte danach.')}
				</p>
			</section>

			<section className="section" aria-labelledby="gs-pattern">
				<h2 id="gs-pattern">{t('Von Hand einbinden: immer dasselbe Muster')}</h2>
				<ol className="prose">
					<li>
						{t(
							'Zwei Pakete installieren: den Adapter des Frameworks (ohne Framework @fink-ui/components) und das Theme @fink-ui/theme-default. KoliBri kommt als Abhängigkeit mit, ein Theme bringt die Bibliothek nicht mit.',
						)}
					</li>
					<li>
						{t('Zwei Stylesheets laden: fink.css des Adapters (Seitenschrift und -farben aus den Tokens) und @fink-ui/theme-default/fink.css (Icon-Fonts).')}
					</li>
					<li>
						{t(
							"Einmal beim Start registrieren: import '@fink-ui/theme-default/auto' meldet das Fink-Theme an, danach defineCustomElements() oder in React <FinkProvider>.",
						)}
					</li>
					<li>{t('Komponenten nutzen: Im DOM heißt alles fink-*, in React, Vue und Angular heißen alle Komponenten Fink*.')}</li>
				</ol>
				<p className="prose">
					{t(
						'Sprache und Theme liest die Bibliothek beim Registrieren von <html>: lang="de" oder lang="en", optional data-theme. Das Farbschema folgt color-scheme am Dokument.',
					)}
				</p>
			</section>

			{cases.map((entry) => (
				<section key={entry.id} className="section" aria-labelledby={`gs-${entry.id}`}>
					<h2 id={`gs-${entry.id}`}>
						{entry.title} <code>{entry.pkg}</code>
					</h2>
					<FinkCodeBlock _tabs={entry.tabs} />
					<ul className="prose">
						{entry.notes.map((note) => (
							<li key={note}>{note}</li>
						))}
					</ul>
					<p className="prose">
						{t('Lauffähige Beispiele:')}{' '}
						{entry.samples.map(([label, path], index) => (
							<span key={path}>
								{index > 0 && ', '}
								<FinkLink _href={`${TEMPLATES_URL}/${path}`} _label={label} _target="_blank" />
							</span>
						))}
					</p>
				</section>
			))}

			<section className="section" aria-labelledby="gs-css">
				<h2 id="gs-css">{t('Eigenes CSS: Tokens lesen')}</h2>
				<p className="prose">
					{t(
						'Die Bibliothek legt die Tokens des aktiven Themes lesend ins Dokument. Seitenlayout und eigene Bereiche nutzen sie direkt und folgen damit Theme und Farbschema, ohne Werte zu kopieren.',
					)}
				</p>
				<FinkCodeBlock _tabs={tokens} />
				<p className="prose">
					{t(
						'Einzelne Tokens ändern: am Element setzen, nicht auf :root. Die Komponenten nehmen ihre Tokens aus dem eigenen Shadow Root; für mehr als ein paar Elemente ist ein eigenes Theme der bessere Weg.',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="gs-editor">
				<h2 id="gs-editor">{t('Editor: Autovervollständigung in HTML und Angular-Templates')}</h2>
				<p className="prose">
					{t(
						'Die Bibliothek liefert Editor-Daten für alle fink-*-Elemente: vscode-custom-data.json für VS Code und custom-elements.json. Eine Zeile in .vscode/settings.json genügt; die Vorlagen angular, html und astro bringen sie mit. React und Vue prüfen über die Typen der Adapter.',
					)}
				</p>
				<FinkCodeBlock _tabs={editor} />
			</section>

			<section className="section" aria-labelledby="gs-next">
				<h2 id="gs-next">{t('Weiter')}</h2>
				<ul className="prose">
					<li>
						<FinkLink _href="#/foundations" _label={t('Design anpassen: Tokens und Themes')} />
					</li>
					<li>
						<FinkLink _href="#/components" _label={t('Alle Komponenten')} />
					</li>
					<li>
						<FinkLink _href="#/patterns" _label={t('Patterns')} />
					</li>
				</ul>
			</section>

			<section className="section" aria-labelledby="gs-starters">
				<h2 id="gs-starters">{t('Starter')}</h2>
				<p className="section-intro">{t('Die acht Vorlagen von npm create @fink-ui/app, live: jede mit Startseite und Formular, Fink von npm.')}</p>
				<StarterGallery />
			</section>
		</>
	);
}
