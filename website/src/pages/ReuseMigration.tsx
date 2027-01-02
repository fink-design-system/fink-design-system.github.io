import { FinkPageHeader } from '@fink-ui/react';
import { t } from '../i18n';
import { DocTable } from '../site/DocTable';

/** Die 1:1-Komponenten nach Gruppen, Stand Fink 0.12.0 mit KoliBri 5.1.0-rc.2 (docs/components-mapping.md, gegen die installierte KoliBri-Version geprüft); bei einem neuen Mapping-Stand hier nachziehen. */
const kolibriGroups = [
	{ group: 'Aktionen', tags: 'fink-button, fink-button-link, fink-link, fink-link-button, fink-split-button, fink-popover-button, fink-toolbar' },
	{
		group: 'Formular',
		tags: 'fink-form, fink-input-checkbox, fink-input-color, fink-input-date, fink-input-email, fink-input-file, fink-input-number, fink-input-password, fink-input-radio, fink-input-range, fink-input-text, fink-textarea, fink-select, fink-single-select, fink-combobox',
	},
	{ group: 'Rückmeldung', tags: 'fink-alert, fink-badge, fink-progress, fink-meter, fink-spin' },
	{ group: 'Navigation', tags: 'fink-nav, fink-breadcrumb, fink-pagination, fink-skip-nav, fink-tabs, fink-tree, fink-tree-item' },
	{
		group: 'Inhalt',
		tags: 'fink-heading, fink-card, fink-accordion, fink-details, fink-table-stateful, fink-table-stateless, fink-image, fink-icon, fink-avatar, fink-quote, fink-abbr, fink-kolibri, fink-version',
	},
	{ group: 'Überlagerungen', tags: 'fink-dialog, fink-drawer, fink-modal (veraltet)' },
] as const;

/** Umstiegstabelle nach docs/migration.md, Pakete und Theme-Anmeldung auf Fink 0.12.0 nachgezogen. */
const vorherNachher = [
	{ vorher: 'KoliBri 4.7.0-rc.1', nachher: 'KoliBri 5.1.0-rc.2' },
	{ vorher: 'KoliBri-Elemente kol-* (<kol-button>)', nachher: 'alle Elemente fink-* (<fink-button>)' },
	{ vorher: 'React KolButton', nachher: 'React, Vue und Angular FinkButton' },
	{
		vorher: 'registerFink() aus @fink/theme',
		nachher: 'Theme anmelden (@fink-ui/theme-default/auto oder registerFinkTheme), dann defineCustomElements() aus dem Adapter (React: auch über FinkProvider)',
	},
	{ vorher: '@fink/tokens als eigenes Paket', nachher: 'Tokens im Paket @fink-ui/theme-default (tokens, cssVar, defineFinkTheme)' },
	{
		vorher: '@fink/tokens/tokens.css plus fink-sync-icons im App-Build',
		nachher: 'zwei Stylesheets: @fink-ui/react/fink.css (bzw. @fink-ui/vue, @fink-ui/angular, @fink-ui/components) und @fink-ui/theme-default/fink.css',
	},
	{ vorher: 'mehrere Pakete installieren', nachher: 'zwei Pakete: der Adapter des Frameworks und @fink-ui/theme-default' },
	{ vorher: 'Typen FinkAvatar, FinkImage (Daten von Avatar-Gruppe, Bildliste)', nachher: 'FinkAvatarItem, FinkImageItem' },
	{
		vorher: 'registerFink({ includeBrandThemes, language, detect })',
		nachher: 'Themes meldet die Anwendung selbst an (registerFinkTheme, addFinkThemes); Sprache aus <html lang>, Theme aus data-theme',
	},
] as const;

/** Frühere Messstände bleiben stehen; je Nachmessung eine Zeile anhängen. */
const messstaende = [
	{ datum: '28.12.2026', fink: '0.10.1', kolibri: '5.0.0', eins: '50', eigene: '47' },
	{ datum: '31.12.2026', fink: '0.11.0', kolibri: '5.1.0-rc.1', eins: '50', eigene: '47' },
	{ datum: '31.12.2026', fink: '0.12.0', kolibri: '5.1.0-rc.2', eins: '50', eigene: '47' },
	{ datum: '02.01.2027', fink: '0.13.0', kolibri: '5.1.0-rc.4', eins: '50', eigene: '47' },
];

/** Report „Migration & Mapping“: das Lösungskonzept hinter der Zusammensetzung. */
export function ReuseMigration() {
	return (
		<>
			<p className="report-back">
				<a href="#/reuse">{t('← Zurück zur Übersicht')}</a>
			</p>
			<FinkPageHeader
				_heading={t('Migration & Mapping')}
				_description={t(
					'Das Lösungskonzept hinter der Zusammensetzung: Was KoliBri erfüllt, bleibt 1:1 KoliBri und wird nur unter dem Präfix fink- registriert – Anwendungen sehen nie kol-*. Eigene Komponenten entstehen nur für echte Lücken. Stand 02.01.2027: Fink 0.13.0, KoliBri 5.1.0-rc.4 (rc.2→rc.4 berührt keine Komponentenregistrierung).',
				)}
			/>

			<section className="section" aria-labelledby="migration-concept">
				<h2 id="migration-concept">{t('Lösungskonzept')}</h2>
				<ul className="prose">
					<li>
						{t(
							'1:1 übernehmen: Der Global Script in @fink-ui/components registriert alle KoliBri-Komponenten mit transformTagName kol-* → fink-*. Props und Verhalten bleiben unverändert KoliBri; im DOM heißen sie fink-*, in React, Vue und Angular Fink* (FinkButton).',
						)}
					</li>
					<li>
						{t(
							'Exporte erzeugt der Build: Die Adapter leiten FinkButton & Co. beim Bauen aus der installierten KoliBri-Version ab – ein KoliBri-Update bringt neue Komponenten ohne Codeänderung mit.',
						)}
					</li>
					<li>
						{t(
							'Kollisionen bricht der Build ab: Eigene Komponenten dürfen keinen Namen tragen, den KoliBri belegt (rename-exports.mjs, kolibri-angular.mjs). KoliBri schließt eine Lücke nach, wird die eigene Komponente umbenannt oder entfernt.',
						)}
					</li>
					<li>
						{t(
							'Eigene Komponenten nur für Lücken: Für alles Interaktive nutzen sie die KoliBri-Bausteine, nie rohe <button>, <a> oder <input>, wenn KoliBri das Element hat. Welche das sind, zeigt die Matrix auf der Übersichtsseite.',
						)}
					</li>
				</ul>
				<p className="section-intro">
					{t(
						'Stand des Mappings (Fink 0.13.0, KoliBri 5.1.0-rc.4): 50 Komponenten 1:1 unter dem Fink-Präfix, dazu 47 eigene Fink-Komponenten (Kompositionen, Muster-Bausteine, Layout-Primitive). Die Live-Zählung mit Nutzung aller Komponenten steht auf der Übersichtsseite.',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="migration-groups">
				<h2 id="migration-groups">{t('KoliBri 1:1 unter dem Fink-Präfix')}</h2>
				<p className="section-intro">
					{t('Gruppiert nach Aufgabe; fink-modal ist in KoliBri veraltet, wird aber weiter registriert und steht nur zur Vollständigkeit in der Liste.')}
				</p>
				<DocTable
					label={t('KoliBri-Komponenten 1:1 unter dem Fink-Präfix, nach Gruppen')}
					columns={[
						{ key: 'group', label: t('Gruppe') },
						{ key: 'tags', label: t('Elemente'), code: true },
					]}
					rows={kolibriGroups.map((row) => ({ group: row.group, tags: row.tags }))}
				/>
			</section>

			<section className="section" aria-labelledby="migration-change">
				<h2 id="migration-change">{t('Was sich für Anwendungen ändert')}</h2>
				<DocTable
					label={t('Umstieg von KoliBri direkt auf Fink, Vorher und Nachher')}
					columns={[
						{ key: 'vorher', label: t('Vorher (KoliBri direkt)'), code: true },
						{ key: 'nachher', label: t('Nachher (Fink)'), code: true },
					]}
					rows={vorherNachher.map((row) => ({ vorher: row.vorher, nachher: row.nachher }))}
				/>
				<p className="section-intro">
					{t(
						'Unverändert bleiben Props (_label, _on), Events der eigenen Komponenten (finkTaskSelect), CSS-Klassen im Shadow DOM (.kol-button), die KoliBri-Hooks (--kolibri-*, --kol-surface) und die Übersetzungsschlüssel.',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="migration-history">
				<h2 id="migration-history">{t('Mapping im Verlauf')}</h2>
				<DocTable
					label={t('Mapping je Messstand')}
					columns={[
						{ key: 'datum', label: t('Messstand') },
						{ key: 'fink', label: 'Fink' },
						{ key: 'kolibri', label: 'KoliBri' },
						{ key: 'eins', label: t('KoliBri 1:1') },
						{ key: 'eigene', label: t('Eigene Fink-Komponenten') },
					]}
					rows={messstaende}
				/>
			</section>

			<section className="section" aria-labelledby="migration-steps">
				<h2 id="migration-steps">{t('Schritte für eine Anwendung')}</h2>
				<ol className="prose">
					<li>
						{t(
							'Den Adapter (@fink-ui/react, @fink-ui/vue, @fink-ui/angular; ohne Framework @fink-ui/components) und das Theme-Paket @fink-ui/theme-default eintragen, andere @fink-ui/*- und @public-ui/*-Pakete entfernen.',
						)}
					</li>
					<li>
						{t(
							"import '@fink-ui/react/fink.css' und '@fink-ui/theme-default/fink.css' statt @fink/tokens/tokens.css; Icon-Font-Kopien im App-Build entfernen.",
						)}
					</li>
					<li>
						{t(
							"Beim Start erst ein Theme anmelden (import '@fink-ui/theme-default/auto' oder registerFinkTheme), dann await defineCustomElements() aufrufen (vorher <html lang> und optional data-theme setzen) bzw. FinkProvider verwenden.",
						)}
					</li>
					<li>
						{t(
							'In Templates, Selektoren und Tests kol-<name> durch fink-<name> ersetzen, in React, Vue und Angular Kol<Name> durch Fink<Name>. Nicht ersetzen: CSS-Klassen (.kol-button), BEM-Klassen (kol-alert__closer), CSS-Variablen (--kol-surface), Übersetzungsschlüssel.',
						)}
					</li>
					<li>{t('Angular: Komponenten aus @fink-ui/angular importieren (FinkButton, Selektor fink-button).')}</li>
					<li>
						{t(
							'Event-Filter prüfen: Seit KoliBri 5.1.0-rc.2 sind die Events der fink-Felder keine CustomEvent mehr, sondern haben den nativen Typ; der Wert steht weiter in detail.',
						)}
					</li>
				</ol>
			</section>
		</>
	);
}
