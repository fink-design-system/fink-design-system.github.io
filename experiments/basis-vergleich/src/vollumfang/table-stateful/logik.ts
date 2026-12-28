/** Rahmenunabhängige Logik der Tabelle mit Zustand (kol-table-stateful 5.0.0). */
import type { Beschriftung } from '../input-text/logik';

export type Zeile = Record<string, any>;
export type Richtung = 'ASC' | 'DESC';
export interface Spalte {
	key: string;
	label: string;
	compareFn?: (a: Zeile, b: Zeile, richtung: Richtung) => number;
	sortDirection?: Richtung | 'NOS';
	textAlign?: 'left' | 'center' | 'right';
	width?: number;
	visible?: boolean;
	hidable?: boolean;
	sortable?: boolean;
	resizable?: boolean;
}
export interface Auswahl {
	keyPropertyName?: string;
	label: (zeile: Zeile) => string;
	multiple?: boolean;
	selectedKeys?: (string | number)[];
	disabledKeys?: (string | number)[];
}
export interface Blaetterwerte {
	_page?: number;
	_pageSize?: number;
	_pageSizeOptions?: number[];
	_max?: number;
	_boundaryCount?: number;
	_siblingCount?: number;
	_hasButtons?: boolean;
	_on?: { onClick?: (e: Event, seite: number) => void; onChangePage?: (e: Event, seite: number) => void; onChangePageSize?: (e: Event, n: number) => void };
}
export interface Eigenschaften {
	label: Beschriftung;
	data: Zeile[];
	headers: { horizontal?: Spalte[][] };
	allowMultiSort?: boolean;
	ariaLabelledby?: string;
	dataFoot?: Zeile[];
	fixedCols?: [number, number];
	hasSettingsMenu?: boolean;
	loading?: boolean;
	on?: { onSelectionChange?: (e: unknown, zeilen: Zeile[]) => void; onSortChange?: (e: unknown, stand: { sortedData: Zeile[] }) => void };
	pagination?: boolean | Blaetterwerte;
	paginationPosition?: 'top' | 'bottom' | 'both';
	selection?: Auswahl;
	variant?: string;
}

export const TEXTE = {
	sortieren: 'sortieren',
	prioritaet: (n: number) => `Priorität ${n}`,
	auswahl: 'Auswahl',
	alle: 'Alle auswählen',
	keine: 'Alle abwählen',
	teilweise: 'Alle auswählen bei teilweiser Auswahl',
	leer: 'Es sind keine Einträge vorhanden.',
	laedt: (t: string) => `Daten für Tabelle ${t} werden geladen.`,
	geladen: (t: string) => `Daten für Tabelle ${t} wurden geladen.`,
	paginierung: (t: string, oben: boolean) => `Paginierung für die Tabelle ${t} (${oben ? 'oben' : 'unten'})`,
	einstellungen: 'Tabellenkonfiguration',
	uebernehmen: 'Übernehmen',
	abbrechen: 'Abbrechen',
	ausblenden: (s: string, erlaubt: boolean) => (erlaubt ? `Spalte "${s}" ausblenden.` : `Spalte "${s}" kann nicht ausgeblendet werden.`),
	breite: (s: string) => `Breite von Spalte "${s}" in Pixel.`,
	verschieben: (s: string, hoch: boolean, erlaubt: boolean) => (erlaubt ? `Spalte "${s}" nach ${hoch ? 'oben' : 'unten'} verschieben.` : `Spalte "${s}" kann nicht verschoben werden.`),
	alleUnsichtbar: 'Mindestens eine Spalte muss sichtbar sein.',
};
export const SEITENGROESSEN = [10, 20, 50, 100];

type Sortierung = { key: string; richtung: Richtung }[];
export interface Stand {
	sort: Sortierung;
	seite: number;
	groesse: number;
	wahl: string[];
	spalten: Spalte[];
}

const kopf = (p: Eigenschaften) => p.headers.horizontal?.at(-1) ?? [];
const blaetter = (p: Eigenschaften): Blaetterwerte => (typeof p.pagination === 'object' ? p.pagination : {});

function sortierungAus(p: Eigenschaften): Sortierung {
	const liste = kopf(p).flatMap((s) => (s.compareFn && (s.sortDirection === 'ASC' || s.sortDirection === 'DESC') ? [{ key: s.key, richtung: s.sortDirection }] : []));
	return p.allowMultiSort ? liste : liste.slice(0, 1);
}

export const anfang = (p: Eigenschaften): Stand => ({
	sort: sortierungAus(p),
	seite: blaetter(p)._page ?? 1,
	groesse: blaetter(p)._pageSize ?? 10,
	wahl: (p.selection?.selectedKeys ?? []).map(String),
	spalten: kopf(p),
});

/** Kennzeichen der Eigenschaften, deren Änderung den inneren Zustand ersetzt. */
export const zeichen = (p: Eigenschaften) => ({
	spalten: kopf(p).map((s) => `${s.key}:${s.label}`).join('|'),
	sort: kopf(p).map((s) => s.sortDirection ?? '').join('|'),
	seite: `${blaetter(p)._page}/${blaetter(p)._pageSize}`,
	wahl: (p.selection?.selectedKeys ?? []).join('|'),
});

/** Nachziehen bei geänderten Eigenschaften: Sortierung und Einstellungen bleiben bei gleichen Spalten erhalten. */
export function gleicheStandAb(s: Stand, p: Eigenschaften, alt: ReturnType<typeof zeichen>): Stand {
	const neu = zeichen(p);
	const frisch = anfang(p);
	let stand = s;
	if (neu.spalten !== alt.spalten) stand = { ...stand, spalten: frisch.spalten, sort: frisch.sort };
	else if (neu.sort !== alt.sort && (frisch.sort.length || !s.sort.length)) stand = { ...stand, sort: frisch.sort };
	if (neu.seite !== alt.seite) stand = { ...stand, seite: frisch.seite, groesse: frisch.groesse };
	if (neu.wahl !== alt.wahl) stand = { ...stand, wahl: frisch.wahl };
	return stand;
}

export function sortiere(p: Eigenschaften, sort: Sortierung) {
	if (!sort.length) return [...p.data];
	const vergleich = new Map(kopf(p).map((s) => [s.key, s.compareFn]));
	return [...p.data].sort((a, b) => {
		for (const { key, richtung } of sort) {
			const r = vergleich.get(key)?.(a, b, richtung) ?? 0;
			if (r) return richtung === 'ASC' ? r : -r;
		}
		return 0;
	});
}

export const schluessel = (p: Eigenschaften, z: Zeile) => String(z[p.selection?.keyPropertyName ?? 'id']);

/** Alles, was die Darstellung braucht. */
export function ansicht(p: Eigenschaften, s: Stand) {
	const sortiert = sortiere(p, s.sort);
	const blaettert = !!p.pagination;
	const max = blaetter(p)._max || p.data.length;
	const seite = Math.min(s.seite, Math.max(1, Math.ceil(max / s.groesse)));
	const zeilen = blaettert ? sortiert.slice((seite - 1) * s.groesse, seite * s.groesse) : sortiert;
	const gesperrt = new Set((p.selection?.disabledKeys ?? []).map(String));
	const waehlbar = zeilen.map((z) => schluessel(p, z)).filter((k) => !gesperrt.has(k));
	const gewaehlt = waehlbar.filter((k) => s.wahl.includes(k)).length;
	const alle = !waehlbar.length || !gewaehlt ? 'keine' : gewaehlt === waehlbar.length ? 'alle' : 'teil';
	const spalten = s.spalten.filter((sp) => sp.visible !== false).map((sp) => {
		const sortierbar = !!sp.compareFn && sp.sortable !== false;
		const i = s.sort.findIndex((e) => e.key === sp.key);
		const richtung = i >= 0 ? s.sort[i].richtung : undefined;
		const prio = p.allowMultiSort && i >= 0 ? i + 1 : undefined;
		return {
			...sp,
			sortierbar,
			prio,
			symbol: richtung === 'ASC' ? '▲' : richtung === 'DESC' ? '▼' : '↕',
			ariaSort: richtung === 'ASC' ? ('ascending' as const) : richtung === 'DESC' ? ('descending' as const) : undefined,
			beschreibung: [TEXTE.sortieren, prio && TEXTE.prioritaet(prio)].filter(Boolean).join(' – '),
			stil: { textAlign: sp.textAlign, width: sp.width ? `${sp.width}px` : undefined, minWidth: sp.width ? `${sp.width}px` : undefined },
		};
	});
	return { zeilen, sortiert, seite, max, blaettert, gesperrt, waehlbar, alle: alle as 'alle' | 'keine' | 'teil', spalten };
}

/** Die Änderungen am Zustand samt Rückrufen und den Methoden des Bausteins. */
export function tabellenSteuerung(p: () => Eigenschaften, stand: () => Stand, setze: (s: Stand) => void) {
	const meldeSort = () => p().on?.onSortChange?.(null, { sortedData: sortiere(p(), stand().sort) });
	const zeilenZu = (wahl: string[]) => sortiere(p(), stand().sort).filter((z) => wahl.includes(schluessel(p(), z)));
	const waehle = (wahl: string[]) => {
		setze({ ...stand(), wahl });
		p().on?.onSelectionChange?.(null, zeilenZu(wahl));
	};
	return {
		/** Aufsteigend, absteigend, unsortiert; ohne Mehrfachsortierung ersetzt eine neue Spalte die alte. */
		sortiere(key: string) {
			const s = stand();
			const vorher = s.sort.find((e) => e.key === key);
			let sort = p().allowMultiSort || vorher ? [...s.sort] : [];
			if (!vorher) sort.push({ key, richtung: 'ASC' });
			else if (vorher.richtung === 'ASC') sort = sort.map((e) => (e.key === key ? { key, richtung: 'DESC' as const } : e));
			else sort = sort.filter((e) => e.key !== key);
			setze({ ...s, sort });
			meldeSort();
		},
		waehle,
		waehleZeile(k: string, an: boolean) {
			const rest = stand().wahl.filter((x) => x !== k);
			waehle(p().selection?.multiple === false ? (an ? [k] : []) : an ? [...rest, k] : rest);
		},
		waehleAlle(an: boolean) {
			const { waehlbar } = ansicht(p(), stand());
			const rest = stand().wahl.filter((k) => !waehlbar.includes(k));
			waehle(an ? [...rest, ...waehlbar] : rest);
		},
		seite(seite: number) {
			setze({ ...stand(), seite });
		},
		groesse(groesse: number) {
			setze({ ...stand(), groesse });
		},
		spalten(spalten: Spalte[]) {
			setze({ ...stand(), spalten });
		},
		getSelection: () => (p().selection ? zeilenZu(stand().wahl) : null),
		resetSort() {
			setze({ ...stand(), sort: sortierungAus(p()) });
			meldeSort();
		},
	};
}
export type Steuerung = ReturnType<typeof tabellenSteuerung>;

/** Eigenschaften der Blätterung an einer der beiden Stellen. */
export function blaetterEigenschaften(p: Eigenschaften, s: Stand, t: Steuerung, label: string, oben: boolean) {
	const b = blaetter(p);
	const { seite, max } = ansicht(p, s);
	return {
		label: TEXTE.paginierung(label, oben),
		page: seite,
		pageSize: s.groesse,
		pageSizeOptions: b._pageSizeOptions ?? SEITENGROESSEN,
		max,
		boundaryCount: b._boundaryCount,
		siblingCount: b._siblingCount,
		hasButtons: b._hasButtons,
		tooltipAlign: 'bottom' as const,
		on: {
			onClick: (e: Event, n: number) => b._on?.onClick?.(e, n),
			onChangePage: (e: Event, n: number) => {
				b._on?.onChangePage?.(e, n);
				t.seite(n);
			},
			onChangePageSize: (e: Event, n: number) => {
				b._on?.onChangePageSize?.(e, n);
				t.groesse(n);
			},
		},
	};
}

export const positionen = (p: Eigenschaften, a: ReturnType<typeof ansicht>) => {
	const wo = p.paginationPosition ?? 'bottom';
	return { oben: a.blaettert && a.max > 0 && wo !== 'bottom', unten: a.blaettert && a.max > 0 && wo !== 'top' };
};

/** Fixierte Spalten: klebende Zellen mit Versatz aus den Breiten der Kopfzeile. */
export function fixiere(tabelle: Element | null | undefined, fest: [number, number] | undefined, mitAuswahl: boolean) {
	if (!tabelle) return;
	const zeilen = [...tabelle.querySelectorAll('tr')];
	const koepfe = [...(zeilen[0]?.children ?? [])] as HTMLElement[];
	const links = fest?.[0] ? fest[0] + (mitAuswahl ? 1 : 0) : 0;
	const rechts = fest?.[1] ?? 0;
	for (const zeile of zeilen) {
		[...zeile.children].forEach((zelle, i) => {
			const z = zelle as HTMLElement;
			const vonRechts = koepfe.length - 1 - i;
			const seite = i < links ? 'left' : vonRechts < rechts ? 'right' : '';
			z.style.position = seite ? 'sticky' : '';
			z.style.left = z.style.right = '';
			if (!seite) return;
			const davor = seite === 'left' ? koepfe.slice(0, i) : koepfe.slice(i + 1);
			z.style[seite] = `${davor.reduce((s, k) => s + k.offsetWidth, 0)}px`;
			z.style.zIndex = '1';
		});
	}
}

/** Pfeil hoch/runter wandert zwischen den Auswahlfeldern. */
export function pfeilZwischenFeldern(e: KeyboardEvent, tabelle: Element) {
	const ziel = e.composedPath()[0] as HTMLInputElement;
	if ((e.key !== 'ArrowUp' && e.key !== 'ArrowDown') || ziel.name !== 'auswahl') return;
	const felder = [...tabelle.querySelectorAll<HTMLInputElement>('input[name="auswahl"]:not(:disabled)')];
	e.preventDefault();
	e.stopPropagation();
	felder[(felder.indexOf(ziel) + (e.key === 'ArrowUp' ? -1 : 1) + felder.length) % felder.length]?.focus();
}
