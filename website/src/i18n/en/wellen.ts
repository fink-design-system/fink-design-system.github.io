/** Englische Texte der Optimierungswellen auf der Übersicht der Nachnutzung. */
export const wellen: Record<string, string> = {
	'In Wellen besser': 'Better wave by wave',
	'adopted-style-sheets, KoliBri und Fink, gemeinsam optimiert: messen, verbessern, neu messen. Jede Zahl steht in einem der Reports.':
		'adopted-style-sheets, KoliBri and Fink, optimised together: measure, improve, measure again. Every figure comes from one of the reports.',
	'Welle {{nr}}': 'Wave {{nr}}',
	'Schlanke Generation': 'A lean generation',
	'1.937': '1,937',
	'Kern, Default-Theme und ein Badge, gzip. JS-Speicher bei 450 Elementen: 50,4 → 6,3 MB. Beim Rendern ist 4.5.0 schneller (284 gegen 327 ms); 4.0.3 lag bei 147 KB.':
		'Core, default theme and one badge, gzip. JS memory with 450 elements: 50.4 → 6.3 MB. 4.5.0 renders faster (284 vs 327 ms); 4.0.3 was at 147 KB.',
	'KoliBri nur noch einmal': 'KoliBri loaded just once',
	'Volle Fink-Seite des Vergleichs, gzip. Fink 0.1.10 lädt KoliBri einmal statt doppelt, KoliBri 5.0.0-beta.7 bringt das leichtere Default-Theme.':
		'Full Fink page of the comparison, gzip. Fink 0.1.10 loads KoliBri once instead of twice, KoliBri 5.0.0-beta.7 brings the lighter default theme.',
	'React, Vue und Angular': 'React, Vue and Angular',
	'Developer-Experience-Punkte von 24 (React / Vue / Angular), Fink 0.1.12 bis 0.12.0: Formulare ohne Eigencode, Server-Rendering für React. Angular verlor mit 0.11.0 einen Punkt durch eine strengere Prüfung; 0.12.0 ändert daran nichts.':
		'Developer experience points out of 24 (React / Vue / Angular), Fink 0.1.12 to 0.12.0: forms without custom code, server rendering for React. Angular lost 1 point with 0.11.0 to a stricter check; 0.12.0 does not change that.',
	'Theme und adopted-style-sheets': 'Theme and adopted-style-sheets',
	'Theme-Chunk in Fink 0.4.0, gzip: Font Awesome nur auf Wunsch, gemeinsame Fragmente. Seit 0.6.0 parsen große Seiten 20 bis 38 % weniger Theme-CSS; die Ladezeit änderte das nicht.':
		'Theme chunk in Fink 0.4.0, gzip: Font Awesome only on request, shared fragments. Since 0.6.0 large pages parse 20 to 38 % less theme CSS; load time did not change.',
	'DX-Report, Verlauf 0.1 bis 0.6': 'DX report, history 0.1 to 0.6 (German)',
	'DX-Report': 'DX report (German)',
	'Verhalten und Barrierefreiheit': 'Behaviour and accessibility',
	'Bestandene Prüfungen mit vollem Funktionsumfang, KoliBri 5.0.0 → 5.1.0-rc.1. Fink auf KoliBri: 165 → 173 von 180. 5.1.0-rc.2 hält den Stand mit 149 von 152 und meldet Ereignisse am Host wie ein natives Element.':
		'Checks passed at full scope, KoliBri 5.0.0 → 5.1.0-rc.1. Fink on KoliBri: 165 → 173 of 180. 5.1.0-rc.2 holds the level with 149 of 152 and reports host events like a native element.',
	'Noch offen:': 'Still open:',
	'Der Fink-Aufschlag auf der vollen Seite wuchs von 43 auf 52 KB (28. → 31.12.), das Theme lädt vollständig, der Info-Knopf wird Teil des Feldnamens (#12065), ein Tastendruck kommt bei Capture-Listenern als zwei input-Events an, die Tag-Eingabe leert das Feld nach sehr schnellem Enter nicht, und Angular prüft die Typen der KoliBri-Eingaben nicht. Der onBlur-Befund (#12068) ist mit 5.1.0-rc.2 gelöst.':
		'Fink’s surcharge on the full page grew from 43 to 52 KB (28 → 31 Dec), the theme loads in full, the info button becomes part of the field name (#12065), one keystroke reaches capture listeners as two input events, the tag input does not clear the field after a very fast Enter, and Angular does not type-check the inputs of the KoliBri wrappers. The onBlur finding (#12068) is solved with 5.1.0-rc.2.',
};
