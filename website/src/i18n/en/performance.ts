/** Englische Texte der Performance-Sektion auf der KoliBri-Nachnutzungs-Seite. */
export const performance: Record<string, string> = {
	Performance: 'Performance',
	'KoliBri pur, ohne Fink und React, real aufgerufen im Chromium (Basisvergleich vom 30.12.2026, bis 5.1.0-rc.1): Die aktuelle Generation lädt etwa sechzehnmal weniger als der Höchststand 4.5.0, braucht rund ein Achtel des Speichers und rendert stabil. Zeitwerte sind Mediane aus 7 Läufen.':
		'Plain KoliBri, without Fink and React, really loaded in Chromium (baseline comparison of 30 Dec 2026, up to 5.1.0-rc.1): the current generation loads about sixteen times less than the 4.5.0 peak, needs about an eighth of the memory and renders stably. Timings are medians of 7 runs.',
	'Einbindungsgröße im Verlauf': 'Loaded size over time',
	'Was eine Seite je KoliBri-Version lädt: Kern, Default-Theme und ein Badge, gzip je Antwort.':
		'What a page loads per KoliBri version: core, default theme and one badge, gzip per response.',
	'Rendern von 450 Elementen': 'Rendering 450 elements',
	'Zeit vom Einfügen bis zum fertigen Zeichnen; mit Icons (900 Elemente) liegen alle Versionen in der Gegenmessung zwischen 548 und 587 ms. Absolute Zeiten gelten nur für diese Messmaschine.':
		'Time from insertion to finished paint; with icons (900 elements) all versions lie between 548 and 587 ms in the counter-measurement. Absolute timings apply only to this measuring machine.',
	'JS-Speicher nach dem Rendern': 'JS memory after rendering',
	'Belegter JavaScript-Heap nach dem Rendern derselben 450 Elemente; 5.1.0-rc.1 braucht rund achtmal weniger als 4.5.0.':
		'Occupied JavaScript heap after rendering the same 450 elements; 5.1.0-rc.1 needs roughly eight times less than 4.5.0.',
	'Methode und Streuspannen: PERF.md und VERLAUF.md im Basisvergleich (experiments/basis-vergleich). Zeitwerte sind Mediane aus fester Reihenfolge. Die Gegenmessung mit rotierender Reihenfolge (Mediane 210 bis 235 ms, 4.5.0 am schnellsten) zeigt beim Rendern keinen Unterschied über die Streuung hinaus; den geringeren Speicherbedarf bestätigt sie.':
		'Method and ranges: PERF.md and VERLAUF.md in the baseline comparison (experiments/basis-vergleich). Timings are medians in a fixed order. The counter-measurement with rotating order (medians 210 to 235 ms, 4.5.0 fastest) shows no rendering difference beyond the spread; it confirms the lower memory use.',
};
