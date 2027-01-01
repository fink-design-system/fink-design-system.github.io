/** Englische Texte der Performance-Sektion auf der KoliBri-Nachnutzungs-Seite. */
export const performance: Record<string, string> = {
	Performance: 'Performance',
	'KoliBri pur, ohne Fink und React, real aufgerufen im Chromium (Basisvergleich vom 31.12.2026, bis 5.1.0-rc.2): Die aktuelle Generation lädt etwa sechzehnmal weniger als der Höchststand 4.5.0 und braucht rund ein Achtel des Speichers, rendert aber langsamer als 4.5.0. Zeitwerte sind Mediane aus 7 Läufen.':
		'Plain KoliBri, without Fink and React, really loaded in Chromium (baseline comparison of 31 Dec 2026, up to 5.1.0-rc.2): the current generation loads about sixteen times less than the 4.5.0 peak and needs about an eighth of the memory, but renders more slowly than 4.5.0. Timings are medians of 7 runs.',
	'Einbindungsgröße im Verlauf': 'Loaded size over time',
	'Was eine Seite je KoliBri-Version lädt: Kern, Default-Theme und ein Badge, gzip je Antwort.':
		'What a page loads per KoliBri version: core, default theme and one badge, gzip per response.',
	'Rendern von 450 Elementen': 'Rendering 450 elements',
	'Zeit vom Einfügen bis zum fertigen Zeichnen; mit Icons (900 Elemente) braucht 5.1.0-rc.2 in der Gegenmessung 774 ms, 5.1.0-rc.1 735 ms (+5 %). Absolute Zeiten gelten nur für diese Messmaschine.':
		'Time from insertion to finished paint; with icons (900 elements) 5.1.0-rc.2 needs 774 ms in the counter-measurement, 5.1.0-rc.1 735 ms (+5 %). Absolute timings apply only to this measuring machine.',
	'JS-Speicher nach dem Rendern': 'JS memory after rendering',
	'Belegter JavaScript-Heap nach dem Rendern derselben 450 Elemente; 5.1.0-rc.2 braucht rund achtmal weniger als 4.5.0.':
		'Occupied JavaScript heap after rendering the same 450 elements; 5.1.0-rc.2 needs roughly eight times less than 4.5.0.',
	'Methode und Streuspannen: PERF.md und VERLAUF.md im Basisvergleich (experiments/basis-vergleich). Zeitwerte sind Mediane aus fester Reihenfolge. Die Gegenmessung mit rotierender Reihenfolge (450 Elemente: 4.5.0 284 ms, neuere Versionen 318 bis 341 ms) bestätigt den Vorsprung von 4.5.0 beim Rendern und den geringeren Speicherbedarf der neuen Versionen.':
		'Method and ranges: PERF.md and VERLAUF.md in the baseline comparison (experiments/basis-vergleich). Timings are medians in a fixed order. The counter-measurement with rotating order (450 elements: 4.5.0 284 ms, newer versions 318 to 341 ms) confirms that 4.5.0 renders faster and that the newer versions need less memory.',
	Messstände: 'Measurement runs',
	'Jeder Lauf misst alle Versionen neu auf derselben Maschine; Zeiten verschiedener Läufe sind nicht vergleichbar.':
		'Every run measures all versions again on the same machine; timings from different runs are not comparable.',
	'Neueste Version': 'Latest version',
	'Einbindung, KB gzip': 'Loaded, KB gzip',
	'450 Elemente, ms': '450 elements, ms',
	'900 Elemente, ms': '900 elements, ms',
};
