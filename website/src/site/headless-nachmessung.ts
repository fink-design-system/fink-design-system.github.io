/**
 * Nachmessung und Kreuzverhör des Headless-Vergleichs (Fachjury, drei Runden, 05.12.2026). Quelle:
 * berichte/headless-jury (results/ein-theme.json, results/ein-theme-se.json, modelle.py, Proben). Die Werte der
 * ursprünglichen Stichprobe stehen unverändert in headless-ergebnis.ts.
 */

/** Seiten der Stichprobe, je Basis gleich aufgebaut. */
export const SEITEN = ['leer', 'input-text', 'dialog', 'tabs', 'table-stateful', 'alle'] as const;
export type Seite = (typeof SEITEN)[number];

/**
 * Geladene Bytes je volle Seite (gzip, ohne Schriften, KB). Nachmessung mit derselben Methode wie die Stichprobe:
 * die Headless-Werte sind exakt reproduziert, die Fink-Seiten liegen 28 bis 35 KB über der Erstmessung.
 */
export const nachmessung: Record<string, Record<Seite, number>> = {
	/** Fink 0.1.1 wie ausgeliefert: alle KoliBri- und Marken-Themes im Kernchunk, React-Adapter. */
	'fink-paket': { leer: 542, 'input-text': 766, dialog: 757, tabs: 747, 'table-stateful': 790, alle: 820 },
	/** Dasselbe mit seiteneffektfreien Komponentenmodulen (Hebel K1). */
	'fink-paket-k1': { leer: 507, 'input-text': 661, dialog: 652, tabs: 641, 'table-stateful': 684, alle: 714 },
	/** KoliBri 5.0.0-beta.3 mit genau einem Theme (@public-ui/theme-default), React-Adapter von KoliBri. */
	'kolibri-react': { leer: 197, 'input-text': 419, dialog: 411, tabs: 402, 'table-stateful': 442, alle: 469 },
	/** Dasselbe mit seiteneffektfreien Komponentenmodulen (Hebel K1). */
	'kolibri-react-k1': { leer: 197, 'input-text': 349, dialog: 340, tabs: 331, 'table-stateful': 371, alle: 398 },
	/** KoliBri 5.0.0-beta.3 mit genau einem Theme als reine Web Components (Lazy-Loader, ohne React). */
	'kolibri-wc': { leer: 139, 'input-text': 187, dialog: 179, tabs: 170, 'table-stateful': 210, alle: 237 },
	'react-aria': { leer: 66, 'input-text': 166, dialog: 166, tabs: 166, 'table-stateful': 166, alle: 166 },
	lion: { leer: 12, 'input-text': 57, dialog: 56, tabs: 56, 'table-stateful': 56, alle: 57 },
	ark: { leer: 66, 'input-text': 128, dialog: 128, tabs: 128, 'table-stateful': 128, alle: 129 },
	'base-ui': { leer: 65, 'input-text': 100, dialog: 100, tabs: 100, 'table-stateful': 100, alle: 100 },
};

/** Tree-Shaking-Probe: was ein einzelner Import sofort lädt (statisch erreichbare Chunks, gzip KB). */
export const adapterProbe = [
	{ import: "KolBadge aus '@public-ui/react-v19'", heute: 182, klassenHeute: 63, mitK1: 55, klassenMitK1: 2 },
	{ import: "FinkBadge aus '@fink-ui/react'", heute: 182, klassenHeute: 63, mitK1: 55, klassenMitK1: 2 },
	{ import: "kol-badge direkt aus '@public-ui/components/dist/components'", heute: 42, klassenHeute: 2, mitK1: 42, klassenMitK1: 2 },
] as const;

/** Drei Hochrechnungsmodelle (Zeilen eigener Code, alle 97 Komponenten, vervollständigt wie in Schritt 5). */
export const modelle = {
	kolibri: 7535,
	kolibriMitOverrides: 7708,
	finkOverrides: 173,
	A: { 'react-aria': 11228, lion: 11950, ark: 11543, 'base-ui': 11407 },
	B: { 'react-aria': 13050, lion: 13452, ark: 13148, 'base-ui': 13004 },
	C: { 'react-aria': 10570, lion: 11322, ark: 10765, 'base-ui': 10629 },
} as const;

/** GitHub-Sterne laut Variantenauswahl des Experiments (05.12.2026), KoliBri laut Landschaft (20.11.2026). */
export const sterne = { fink: 292, 'react-aria': 16110, lion: 1980, ark: 5494, 'base-ui': 11577 } as const;
