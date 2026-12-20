import { addFinkThemes, useFink, type FinkThemeDefinition, type FinkThemeInfo, type FinkThemeName } from '@fink-ui/react';
import { FINK_THEMES, FINK_THEME_TOOLS } from '@fink-ui/theme-default/info';
import { useCallback } from 'react';
import { THEME_CATALOG } from './catalog';

const loaded = new Map<string, FinkThemeDefinition>();

/**
 * Lädt das Modul eines Themes und meldet es bei Fink an; die Tokens im Dokument (für die Seitenstyles) setzt die Bibliothek
 * selbst. Erfüllt sich, sobald das Theme nutzbar ist; Fink meldet main.tsx an. Unbekannte Namen liefern undefined.
 */
export const loadTheme = async (name: string): Promise<FinkThemeDefinition | undefined> => {
	const entry = THEME_CATALOG.find((item) => item.name === name);
	if (!entry) return undefined;
	let definition = loaded.get(name);
	if (!definition) {
		const theme = (await entry.load()).default;
		// Theme-Pakete, die nur an @fink-ui/components hängen, bauen ihr Theme mit den Werkzeugen von Fink (FinkThemeModule).
		definition = typeof theme === 'function' ? theme(FINK_THEME_TOOLS) : theme;
		loaded.set(name, definition);
	}
	await addFinkThemes([definition]);
	return definition;
};

/** Lädt alle Themes, z. B. für den Vergleich auf der Seite „Theming“. */
export const loadAllThemes = (): Promise<unknown> => Promise.all(THEME_CATALOG.map((entry) => loadTheme(entry.name)));

/** Ein bereits geladenes Theme (Tokens, Overrides), sonst undefined. */
export const getLoadedTheme = (name: string): FinkThemeDefinition | undefined => loaded.get(name);

/** Alle wählbaren Themes für Umschalter und Listen: Fink plus Katalog, ob geladen oder nicht. */
export const THEME_OPTIONS: FinkThemeInfo[] = [...FINK_THEMES, ...THEME_CATALOG.map(({ load: _load, ...info }) => ({ ...info, custom: true }))];

/**
 * Lädt vor dem ersten Rendern das gespeicherte Theme, damit der FinkProvider es kennt und KoliBri es mit Fink
 * registriert. Ein Ladefehler fällt auf Fink zurück.
 */
export const preloadStoredTheme = async (): Promise<void> => {
	try {
		const stored = localStorage.getItem('fink-theme');
		if (stored) await loadTheme(stored);
	} catch (error) {
		console.error('[Fink] Theme konnte nicht geladen werden', error);
	}
};

/** Theme wählen: Modul laden und anmelden, dann umschalten. */
export function useThemeChoice() {
	const { theme, setTheme } = useFink();
	const select = useCallback(
		async (name: FinkThemeName) => {
			try {
				await loadTheme(name);
				setTheme(name);
			} catch (error) {
				console.error(`[Fink] Theme „${name}“ konnte nicht geladen werden`, error);
			}
		},
		[setTheme],
	);
	return { theme, select, options: THEME_OPTIONS };
}
