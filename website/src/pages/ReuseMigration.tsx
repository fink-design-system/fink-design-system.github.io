import { FinkPageHeader } from '@fink-ui/react';
import { t } from '../i18n';
import { DocTable } from '../site/DocTable';

/** Die 1:1-Komponenten nach Gruppen, Stand 27.11.2026 (docs/components-mapping.md); bei einem neuen Mapping-Stand hier nachziehen. */
const kolibriGroups = [
	{ group: 'Aktionen', tags: 'fink-button, fink-button-link, fink-link, fink-link-button, fink-split-button, fink-popover-button, fink-toolbar' },
	{
		group: 'Formular',
		tags: 'fink-form, fink-input-checkbox, fink-input-color, fink-input-date, fink-input-email, fink-input-file, fink-input-number, fink-input-password, fink-input-radio, fink-input-range, fink-input-text, fink-textarea, fink-select, fink-single-select, fink-combobox',
	},
	{ group: 'Rückmeldung', tags: 'fink-alert, fink-badge, fink-progress, fink-meter, fink-spin, fink-toast-container' },
	{ group: 'Navigation', tags: 'fink-nav, fink-breadcrumb, fink-pagination, fink-skip-nav, fink-tabs, fink-tree, fink-tree-item' },
	{
		group: 'Inhalt',
		tags: 'fink-heading, fink-card, fink-accordion, fink-details, fink-table-stateful, fink-table-stateless, fink-image, fink-icon, fink-avatar, fink-quote, fink-abbr, fink-kolibri, fink-version',
	},
	{ group: 'Überlagerungen', tags: 'fink-dialog, fink-drawer' },
] as const;

/** Umstiegstabelle, Stand 27.11.2026 (docs/migration.md). */
const vorherNachher = [
	{ vorher: 'KoliBri 4.7.0-rc.1', nachher: 'KoliBri 5.0.0-beta.3' },
	{ vorher: 'KoliBri-Elemente kol-* (<kol-button>)', nachher: 'alle Elemente fink-* (<fink-button>)' },
	{ vorher: 'React KolButton', nachher: 'React, Vue und Angular FinkButton' },
	{ vorher: 'registerFink() aus @fink/theme', nachher: 'defineCustomElements() aus dem Adapter (React: weiterhin auch über FinkProvider)' },
	{ vorher: '@fink/tokens als eigenes Paket', nachher: 'Tokens im privaten Theme; zur Laufzeit tokens, cssVar, brandThemes aus dem Adapter' },
	{
		vorher: '@fink/tokens/tokens.css plus fink-sync-icons im App-Build',
		nachher: 'ein Stylesheet: @fink/react/fink.css (bzw. @fink/vue, @fink/angular, @fink/components)',
	},
	{ vorher: 'mehrere Pakete installieren', nachher: 'genau ein Paket: der Adapter des Frameworks, alles andere kommt mit' },
	{ vorher: 'Typen FinkAvatar, FinkImage (Daten von Avatar-Gruppe, Bildliste)', nachher: 'FinkAvatarItem, FinkImageItem' },
	{
		vorher: 'registerFink({ includeBrandThemes, language, detect })',
		nachher: 'Marken-Themes sind immer registriert; Sprache aus <html lang>, Theme aus data-theme',
	},
] as const;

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
					'Das Lösungskonzept hinter der Zusammensetzung: Was KoliBri erfüllt, bleibt 1:1 KoliBri und wird nur unter dem Präfix fink- registriert – Anwendungen sehen nie kol-*. Eigene Komponenten entstehen nur für echte Lücken. Stand 27.11.2026, KoliBri 5.0.0-beta.3.',
				)}
			/>

			<section className="section" aria-labelledby="migration-concept">
				<h2 id="migration-concept">{t('Lösungskonzept')}</h2>
				<ul className="prose">
					<li>
						{t(
							'1:1 übernehmen: Der Global Script in @fink/components registriert alle KoliBri-Komponenten mit transformTagName kol-* → fink-*. Props und Verhalten bleiben unverändert KoliBri; im DOM heißen sie fink-*, in React, Vue und Angular Fink* (FinkButton).',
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
						'Stand des Mappings (27.11.2026): 50 Komponenten 1:1 unter dem Fink-Präfix, dazu 47 eigene Fink-Komponenten (Kompositionen, Muster-Bausteine, Layout-Primitive). Die Live-Zählung mit Nutzung aller Komponenten steht auf der Übersichtsseite.',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="migration-groups">
				<h2 id="migration-groups">{t('KoliBri 1:1 unter dem Fink-Präfix')}</h2>
				<p className="section-intro">{t('Gruppiert nach Aufgabe; fink-modal ist veraltet und wird nicht mehr registriert.')}</p>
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
						'Unverändert bleiben Props (_label, _on …), Events der eigenen Komponenten (finkTaskSelect …), CSS-Klassen im Shadow DOM (.kol-button), die KoliBri-Hooks (--kolibri-*, --kol-surface) und die Übersetzungsschlüssel.',
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="migration-steps">
				<h2 id="migration-steps">{t('Schritte für eine Anwendung')}</h2>
				<ol className="prose">
					<li>
						{t(
							'Nur den Adapter eintragen (@fink/react, @fink/vue, @fink/angular; ohne Framework @fink/components), andere @fink/*- und @public-ui/*-Pakete entfernen.',
						)}
					</li>
					<li>{t("import '@fink/react/fink.css' statt @fink/tokens/tokens.css; Icon-Font-Kopien im App-Build entfernen.")}</li>
					<li>{t('Beim Start await defineCustomElements() aufrufen (vorher <html lang> und optional data-theme setzen) bzw. FinkProvider verwenden.')}</li>
					<li>
						{t(
							'In Templates, Selektoren und Tests kol-<name> durch fink-<name> ersetzen, in React, Vue und Angular Kol<Name> durch Fink<Name>. Nicht ersetzen: CSS-Klassen (.kol-button), BEM-Klassen (kol-alert__closer), CSS-Variablen (--kol-surface), Übersetzungsschlüssel.',
						)}
					</li>
					<li>{t('Angular: Komponenten aus @fink/angular importieren (FinkButton, Selektor fink-button).')}</li>
				</ol>
			</section>
		</>
	);
}
