/** Englische Texte der Performance-Sektion auf der KoliBri-Nachnutzungs-Seite. */
export const performance: Record<string, string> = {
	Performance: 'Performance',
	'KoliBri pur, ohne Fink und React, real aufgerufen im Chromium (Basisvergleich vom 28.11.2026): Die aktuelle Generation lädt etwa zwölfmal weniger als der Höchststand 4.5.0, braucht einen Bruchteil des Speichers und rendert stabil. Zeitwerte sind Mediane aus 7 Läufen.':
		'Plain KoliBri, without Fink and React, really loaded in Chromium (baseline comparison of 28 Nov 2026): the current generation loads about twelve times less than the 4.5.0 peak, needs a fraction of the memory and renders stably. Timings are medians of 7 runs.',
	'Einbindungsgröße im Verlauf': 'Loaded size over time',
	'Was eine Seite je KoliBri-Version lädt: Kern, Default-Theme und ein Badge, gzip je Antwort.':
		'What a page loads per KoliBri version: core, default theme and one badge, gzip per response.',
	'Rendern von 450 Elementen': 'Rendering 450 elements',
	'Zeit vom Einfügen bis zum fertigen Zeichnen; mit Icons (900 Elemente) bleibt es durchgehend bei rund 195 ms.':
		'Time from insertion to finished paint; with icons (900 elements) it stays at roughly 195 ms throughout.',
	'JS-Speicher nach dem Rendern': 'JS memory after rendering',
	'Belegter JavaScript-Heap nach dem Rendern derselben 450 Elemente; seit 4.6.0 rund sechsmal weniger.':
		'Occupied JavaScript heap after rendering the same 450 elements; roughly six times less since 4.6.0.',
	'Methode und Streuspannen: PERF.md und VERLAUF.md im Basisvergleich (experiments/basis-vergleich). Zeitwerte sind Mediane aus fester Reihenfolge; die Gegenmessung mit rotierender Reihenfolge bestätigt die Tendenz.':
		'Method and ranges: PERF.md and VERLAUF.md in the baseline comparison (experiments/basis-vergleich). Timings are medians from a fixed order; the counter-measurement with rotating order confirms the tendency.',
};
