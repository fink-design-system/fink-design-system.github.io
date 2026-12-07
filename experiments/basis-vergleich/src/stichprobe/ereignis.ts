/**
 * Ereignis-Protokoll der Stichprobenseiten. Prüfstand, zählt nicht zum Aufwand einer Variante.
 * Das letzte Ereignis steht im unsichtbaren Protokoll, alle Ereignisse in window.__ereignisse (für die Tests).
 */

declare global {
	interface Window {
		__ereignisse?: { name: string; detail: unknown }[];
	}
}

/** Schreibt ein Ereignis ins Protokoll. */
export function log(name: string, detail: unknown) {
	(window.__ereignisse ??= []).push({ name, detail });
	const el = document.getElementById('event-log');
	if (el) el.textContent = `${name}: ${JSON.stringify(detail)}`;
}

/** Letztes protokolliertes Ereignis als Objekt { name, detail }. */
export function protokoll(): { name: string; detail: unknown } | undefined {
	const el = document.getElementById('event-log');
	if (!el?.textContent) return undefined;
	const at = el.textContent.indexOf(': ');
	return { name: el.textContent.slice(0, at), detail: JSON.parse(el.textContent.slice(at + 2)) };
}
