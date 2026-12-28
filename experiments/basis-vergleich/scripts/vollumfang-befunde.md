## Abweichungen der Nachbauten

- input-text: `infoPopover` als reiner Text statt Markdown; Icon-Schrift bringt die Anwendung mit (in den KB der Nachbauten nicht enthalten); `on` nur als Rückrufe ohne DOM-Ereignisse am Host; `msg` mit Zeichen statt Icon; `variant` nur als CSS-Klasse; Lion: Tooltips ohne Pfeil und Kollisionsvermeidung, `selectionStart`/`selectionEnd` als Eigenschaften.
- button: Ark UI hat keinen Knopf-Baustein (nur die Fabrik `ark.button`). input-checkbox: bei Base UI natives Kästchen in `Field`, weil dessen Checkbox über ein `span` bedient wird.
- combobox: Base UI springt mit Pos1/Ende nicht in der Liste (Prüfung nicht bestanden). Bei Base UI und Lion öffnet das erste Pfeil-ab nur; bei Base UI läuft der Umbruch über das Eingabefeld.
- tag-input: Base UI mit eigener Liste, weil die Tag-Teile an das eigene Eingabefeld gebunden sind.
- table-stateful: Lion, Ark UI und Base UI haben keinen Tabellen-Baustein, die Tabelle ist selbst gebaut. React Aria nutzt das Grid-Muster: Pfeiltasten wandern über Zeilen statt zwischen den Auswahlfeldern (Prüfung nicht bestanden), Feldnamen tragen den Zeilenkopf angehängt, und die Prüfungen zu Auswahl und Blättern schlagen gelegentlich fehl (Ursache vermutlich die Fokusverschiebung auf die Zeile, nicht belegt).
- calendar: Lion trennt Monat und Jahr in zwei Überschriften; Base UI mit eigenem Raster.
- Alle: Gestaltung nur so weit, wie Funktion und Hochkontrast es verlangen.

## Befunde an KoliBri 5.0.0 und Fink 0.10.1

- input-text: Mit `_infoPopover` heißt das Feld „Vorname Info“ (Knopf im `<label>`). `_syncValueBySelector` wirkt nur experimentell. Beim Verlassen vom `smartButton` aus feuert kein `onBlur` (Fokusfolge nicht gesondert geprüft). `_hideLabel` nachträglich gesetzt: kein Tooltip.
- input-checkbox: `onClick` wird beim Umschalten per Tastatur nicht aufgerufen; mit `_infoPopover` heißt das Kästchen „Zustimmung Mehr Informationen“.
- pagination: `aria-current="page"` sitzt auf einem umschließenden `div`, nicht auf dem Knopf.
- tabs: Im Hochkontrastmodus sieht der Fokus auf dem gewählten Tab aus wie die Auswahl.
- fink-tag-input: Das Feld wird nach Enter oder Komma manchmal nicht geleert (wechselndes Ergebnis).

## Grenzen der Aussage

- Die Prüfungen habe ich selbst geschrieben; an wenigen Stellen sind je Basis Toleranzen eingebaut. „Bestanden“ heißt nicht gleichwertig mit KoliBri in jedem Detail.
- KB „KoliBri ohne Lazy-Loader“, Zeile „alle“: nur die übernommenen Komponenten, nicht mit den anderen Spalten vergleichbar.
- input-text bei Fink: 28/31 zählt die als erwartet geführte Abweichung `_syncValueBySelector` als nicht bestanden.
- Die drei React-Basen teilen sich viel Code (Logik, Darstellung).
- Nicht geprüft: Scroll-Sperre bei gestapelten Dialogen, andere Browser als Chromium, Screenreader.
