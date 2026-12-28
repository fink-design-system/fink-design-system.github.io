# Vergleich mit vollem Funktionsumfang

Stand 2026-12-28. KoliBri 5.0.0, Fink 0.10.1. Zehn Komponenten auf vier Basen nachgebaut. Erzeugt mit `node scripts/vollumfang-messen.mjs` nach drei Prüfläufen.

## Hochrechnung auf 97 Komponenten

| Basis | Eigene Zeilen für 97 (Mittel) | Spanne | KB je weiterem Baustein | KB bei 97 Bausteinen (Schätzung) |
| --- | ---: | ---: | ---: | ---: |
| React Aria | 28.100 | 27.900–28.300 | 10,6 | 1.053 |
| Lion | 23.000 | 22.500–23.400 | 5,5 | 551 |
| Ark UI | 27.700 | 27.300–28.100 | 5,5 | 566 |
| Base UI | 27.300 | 27.000–27.500 | 3,7 | 405 |

Fink: 0 eigene Zeilen für die übernommenen KoliBri-Komponenten, die eigenen Fink-Komponenten sind schon vorhanden. KB je weiterem Baustein: 8,8; bei 97 Bausteinen 898 KB (Schätzung).

Zeilen: Mittelwert je Art mal Anzahl, Spanne aus kleinstem und größtem Messwert. KB: linear aus dem Zuwachs zwischen „nur input-text“ und „alle zehn auf einer Seite“; das überschätzt eher, weil geteilter Code mit jeder Komponente weniger hinzukommt. Arten mit einem Messwert sind schwach belegt.

## Je Art (Zeilen je Komponente: Mittel und Spanne)

| Art (Anzahl) | Messwerte | React Aria | Lion | Ark UI | Base UI |
| --- | ---: | ---: | ---: | ---: | ---: |
| Einfache Bedien- und Formularelemente (18) | 1 (schwach) | 616 | 580 | 616 | 617 |
| Zusammengesetzte Eingaben (10) | 2 | 174 (173–174) | 174 (155–193) | 169 (158–179) | 170 (158–181) |
| Überlagerungen (9) | 1 (schwach) | 214 | 138 | 214 | 203 |
| Navigation und Aufklapp-Struktur (12) | 2 | 203 (190–215) | 137 (133–140) | 229 (208–249) | 198 (190–205) |
| Datensammlungen und Tabellen (9) | 1 (schwach) | 701 | 570 | 617 | 617 |
| Datumswahl (2) | 1 (schwach) | 423 | 227 | 449 | 473 |
| Anzeige, Status und Layout (37) | 2 | 99 (98–100) | 60 (54–65) | 99 (98–100) | 99 (98–100) |

## Eigene Codezeilen

| Komponente | Art | Fink | React Aria | Lion | Ark UI | Base UI |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| input-text | einfach | 0 | 616 | 580 | 616 | 617 |
| combobox | eingabe | 0 | 174 | 193 | 179 | 181 |
| tag-input | eingabe | 378 | 173 | 155 | 158 | 158 |
| dialog | overlay | 0 | 214 | 138 | 214 | 203 |
| tabs | struktur | 0 | 215 | 140 | 208 | 205 |
| pagination | struktur | 0 | 190 | 133 | 249 | 190 |
| table-stateful | sammlung | 0 | 701 | 570 | 617 | 617 |
| calendar | datum | 475 | 423 | 227 | 449 | 473 |
| alert | ruhe | 0 | 100 | 65 | 100 | 100 |
| card | ruhe | 0 | 98 | 54 | 98 | 98 |
| **Summe (10)** |  | 853 | 2904 | 2255 | 2888 | 2842 |
| gemeinsame Hilfen (einmalig) |  | 0 | 119 | 122 | 127 | 125 |

Ohne Leer- und Kommentarzeilen, einheitlich formatiert. Wiederverwendete Bausteine (etwa Dialog und Blätterung in der Tabelle) zählen nur bei ihrer eigenen Komponente.

## Beim Seitenaufruf geladen: Zuwachs gegenüber der leeren Seite (KB, gzip)

| Komponente | Fink | KoliBri ohne Lazy-Loader | React Aria | Lion | Ark UI | Base UI |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| input-text | 50,9 | 62,1 | 36,1 | 26,1 | 39,2 | 45,2 |
| combobox | 49,6 | 62,3 | 64,5 | 56,1 | 49,1 | 61,8 |
| tag-input | 52,8 | – | 61,3 | 30,0 | 40,2 | 46,3 |
| dialog | 33,1 | 51,8 | 24,7 | 14,0 | 34,4 | 36,7 |
| tabs | 31,3 | 52,3 | 35,4 | 7,2 | 26,6 | 35,5 |
| pagination | 51,3 | 62,3 | 13,5 | 5,3 | 24,8 | 29,2 |
| table-stateful | 72,9 | 92,1 | 75,8 | 19,9 | 41,7 | 41,7 |
| calendar | 35,1 | – | 36,6 | 20,9 | 43,4 | 5,3 |
| alert | 30,2 | 50,6 | 13,2 | 5,0 | 22,1 | 28,8 |
| card | 31,3 | 52,0 | 13,0 | 4,8 | 21,9 | 28,7 |
| **alle auf einer Seite** | 130,3 | 117,1 | 131,5 | 75,3 | 88,6 | 78,9 |
| Grundlast (leere Seite) | 181,5 | 136,5 | 68,6 | 7,3 | 68,5 | 67,7 |

## Prüfungen: in allen drei Läufen bestanden

| Komponente | Fink | React Aria | Lion | Ark UI | Base UI |
| --- | ---: | ---: | ---: | ---: | ---: |
| input-text | 28/31 | 31/31 | 31/31 | 31/31 | 31/31 |
| combobox | 16/16 | 16/16 | 16/16 | 16/16 | 15/16 |
| tag-input | 9/11 (2 wechselnd) | 11/11 | 11/11 | 11/11 | 11/11 |
| dialog | 11/11 | 11/11 | 11/11 | 11/11 | 11/11 |
| tabs | 13/14 | 14/14 | 14/14 | 14/14 | 14/14 |
| pagination | 7/10 | 10/10 | 10/10 | 10/10 | 10/10 |
| table-stateful | 17/17 | 14/17 (2 wechselnd) | 17/17 | 17/17 | 17/17 |
| calendar | 14/14 | 14/14 | 14/14 | 14/14 | 14/14 |
| alert | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 |
| card | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 |

## Abweichungen der Nachbauten

- input-text: `infoPopover` als reiner Text statt Markdown; Icon-Schrift bringt die Anwendung mit (in den KB der Nachbauten nicht enthalten); `on` nur als Rückrufe ohne DOM-Ereignisse am Host; `msg` mit Zeichen statt Icon; `variant` nur als CSS-Klasse; Lion: Tooltips ohne Pfeil und Kollisionsvermeidung, `selectionStart`/`selectionEnd` als Eigenschaften.
- combobox: Base UI springt mit Pos1/Ende nicht in der Liste (Prüfung nicht bestanden). Bei Base UI und Lion öffnet das erste Pfeil-ab nur; bei Base UI läuft der Umbruch über das Eingabefeld.
- tag-input: Base UI mit eigener Liste, weil die Tag-Teile an das eigene Eingabefeld gebunden sind.
- table-stateful: Lion, Ark UI und Base UI haben keinen Tabellen-Baustein, die Tabelle ist selbst gebaut. React Aria nutzt das Grid-Muster: Pfeiltasten wandern über Zeilen statt zwischen den Auswahlfeldern (Prüfung nicht bestanden), Feldnamen tragen den Zeilenkopf angehängt, und die Prüfungen zu Auswahl und Blättern schlagen gelegentlich fehl (Ursache vermutlich die Fokusverschiebung auf die Zeile, nicht belegt).
- calendar: Lion trennt Monat und Jahr in zwei Überschriften; Base UI mit eigenem Raster.
- Alle: Gestaltung nur so weit, wie Funktion und Hochkontrast es verlangen.

## Befunde an KoliBri 5.0.0 und Fink 0.10.1

- input-text: Mit `_infoPopover` heißt das Feld „Vorname Info“ (Knopf im `<label>`). `_syncValueBySelector` wirkt nur experimentell. Beim Verlassen vom `smartButton` aus feuert kein `onBlur` (Fokusfolge nicht gesondert geprüft). `_hideLabel` nachträglich gesetzt: kein Tooltip.
- pagination: `aria-current="page"` sitzt auf einem umschließenden `div`, nicht auf dem Knopf.
- tabs: Im Hochkontrastmodus sieht der Fokus auf dem gewählten Tab aus wie die Auswahl.
- fink-tag-input: Das Feld wird nach Enter oder Komma manchmal nicht geleert (wechselndes Ergebnis).

## Grenzen der Aussage

- Die Prüfungen habe ich selbst geschrieben; an wenigen Stellen sind je Basis Toleranzen eingebaut. „Bestanden“ heißt nicht gleichwertig mit KoliBri in jedem Detail.
- KB „KoliBri ohne Lazy-Loader“, Zeile „alle“: nur die 8 übernommenen Komponenten, nicht mit den anderen Spalten vergleichbar.
- input-text bei Fink: 28/31 zählt die als erwartet geführte Abweichung `_syncValueBySelector` als nicht bestanden.
- Die drei React-Basen teilen sich viel Code (Logik, Darstellung).
- Nicht geprüft: Scroll-Sperre bei gestapelten Dialogen, andere Browser als Chromium, Screenreader.
