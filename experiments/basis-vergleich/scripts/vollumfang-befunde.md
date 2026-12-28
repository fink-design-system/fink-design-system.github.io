## Abweichungen der Nachbauten

- input-text: `infoPopover` als reiner Text statt Markdown; Icon-Schrift bringt die Anwendung mit (in den KB der Nachbauten nicht enthalten); `on` nur als Rückrufe ohne DOM-Ereignisse am Host; `msg` mit Zeichen statt Icon; `variant` nur als CSS-Klasse; Lion: Tooltips ohne Pfeil und Kollisionsvermeidung, `selectionStart`/`selectionEnd` als Eigenschaften.
- button: Ark UI hat keinen Knopf-Baustein (nur die Fabrik `ark.button`). Lion sendet über einen eigenen Hilfsknopf ohne `name` und `value`, beide fehlen in den Formulardaten (Prüfung nicht bestanden). input-checkbox: bei Base UI natives Kästchen in `Field`, weil dessen Checkbox über ein `span` bedient wird.
- combobox: Base UI springt mit Pos1/Ende nicht in der Liste (Prüfung nicht bestanden). Bei Base UI und Lion öffnet das erste Pfeil-ab nur; bei Base UI läuft der Umbruch über das Eingabefeld.
- tag-input: Base UI mit eigener Liste, weil die Tag-Teile an das eigene Eingabefeld gebunden sind.
- table-stateful: Lion, Ark UI und Base UI haben keinen Tabellen-Baustein, die Tabelle ist selbst gebaut. React Aria nutzt das Grid-Muster: Pfeiltasten wandern über Zeilen statt zwischen den Auswahlfeldern (Prüfung nicht bestanden), Feldnamen tragen den Zeilenkopf angehängt. Die Prüfung zum Blättern schwankt zwischen den Läufen, in früheren Läufen auch die zur Auswahl (Ursache nicht belegt).
- calendar: Lion trennt Monat und Jahr in zwei Überschriften; Base UI mit eigenem Raster.
- Alle: Gestaltung nur so weit, wie Funktion und Hochkontrast es verlangen.

## Befunde an KoliBri 5.0.0 und Fink 0.10.1

KoliBri ohne Fink scheitert an denselben Prüfungen wie Fink. Nur die Fehler an der Tag-Eingabe gehören Fink selbst.

- `_infoPopover` (input-text, input-checkbox): Der Info-Knopf liegt im `<label>` und wird Teil des Namens, etwa „Vorname Info“. Öffnen und Schließen funktionieren. (public-ui/kolibri#12065)
- `_hideLabel` nachträglich gesetzt (input-text, input-checkbox): Der Tooltip bleibt aus. Beim ersten Aufbau gesetzt, erscheint er. (public-ui/kolibri#12063)
- tabs: Werden `_tabs` oder `_selected` neu gesetzt, springt der Fokus in die Reiterleiste. Daran scheitert die Prüfung „hideLabel nachträglich gesetzt“; der Tooltip selbst ist nicht defekt. (public-ui/kolibri#12064)
- `_syncValueBySelector` (button, input-text, input-checkbox): wirkt nur im experimentellen Modus, so ist es in KoliBri dokumentiert.
- button: `type="submit"` löst das Absenden ohne den Knopf als Auslöser aus, `_name` und `_value` fehlen in den Formulardaten. (public-ui/kolibri#12067)
- button: `_inline` hebt die Mindesthöhe von 44 Pixeln nicht auf. (public-ui/kolibri#11717)
- input-checkbox: `onClick` wird nie aufgerufen, weder mit der Maus noch mit der Tastatur. (public-ui/kolibri#12066)
- input-text: Beim Verlassen vom `smartButton` aus feuert kein `onBlur`. (public-ui/kolibri#12068)
- pagination: `aria-current="page"` sitzt auf einem umschließenden `div`, nicht auf dem Knopf. (public-ui/kolibri#12069)
- tabs: Im Hochkontrastmodus sieht der Fokus auf dem gewählten Reiter aus wie die Auswahl. (public-ui/kolibri#11953)
- fink-tag-input: Folgt Enter oder Komma sofort auf die Eingabe, bleibt der Text zeitweise im Feld stehen (28.12.2026: 21 von 40 Wiederholungen). Ab 20 ms Pause wird geleert.

## Grenzen der Aussage

- Die Prüfungen habe ich selbst geschrieben und die Nachbauten gegen genau diese Prüfungen entwickelt; KoliBri und Fink wurden unverändert geprüft. An wenigen Stellen sind je Basis Toleranzen eingebaut. „Bestanden“ heißt nicht gleichwertig mit KoliBri in jedem Detail.
- KB „KoliBri ohne Lazy-Loader“, Zeile „alle“: nur die übernommenen Komponenten, nicht mit den anderen Spalten vergleichbar.
- Die Abweichung bei `_syncValueBySelector` ist erwartet, zählt bei KoliBri und Fink aber als nicht bestanden.
- Die drei React-Basen teilen sich viel Code (Logik, Darstellung).
- Nicht geprüft: Scroll-Sperre bei gestapelten Dialogen, andere Browser als Chromium, Screenreader.
