# Vergleich mit vollem Funktionsumfang

Stand 2026-12-28. KoliBri 5.0.0, Fink 0.10.1. Zwölf Komponenten auf vier Basen nachgebaut. Erzeugt mit `node scripts/vollumfang-messen.mjs` nach drei Prüfläufen.

## Hochrechnung auf 97 Komponenten

| Basis | Eigene Zeilen für 97 (Mittel) | Spanne | KB je weiterem Baustein | KB bei 97 Bausteinen (Schätzung) |
| --- | ---: | ---: | ---: | ---: |
| React Aria | 24.000 | 21.200–28.300 | 8,9 | 890 |
| Lion | 19.000 | 15.900–23.400 | 4,9 | 496 |
| Ark UI | 23.600 | 20.600–28.100 | 5,0 | 519 |
| Base UI | 23.200 | 20.300–27.500 | 3,3 | 361 |

Fink: 0 eigene Zeilen für die übernommenen KoliBri-Komponenten, die eigenen Fink-Komponenten sind schon vorhanden. KB je weiterem Baustein: 8,0; bei 97 Bausteinen 815 KB (Schätzung).

Zeilen: Mittelwert je Art mal Anzahl, Spanne aus kleinstem und größtem Messwert. KB: linear aus dem Zuwachs zwischen „nur input-text“ und „alle zwölf auf einer Seite“; das überschätzt eher, weil geteilter Code mit jeder Komponente weniger hinzukommt. Arten mit einem Messwert sind schwach belegt.

Zwei Schwächen der Zeilenschätzung: input-text enthält die gemeinsame Formularlogik und geht in den Mittelwert für 18 Komponenten ein; zählt es nur einmal, sinkt die Summe um 1.665 bis 1.713 Zeilen. Die Tabelle ist der einzige Messwert für 9 Datensammlungen und macht je Basis 24 bis 27 % der Summe aus.

Die KB je weiterem Baustein hängen vom Startbaustein ab. Ob React Aria oder Fink je Baustein stärker wächst, lässt sich daraus nicht ableiten.

## Je Art (Zeilen je Komponente: Mittel und Spanne)

| Art (Anzahl) | Messwerte | React Aria | Lion | Ark UI | Base UI |
| --- | ---: | ---: | ---: | ---: | ---: |
| Einfache Bedien- und Formularelemente (18) | 3 | 388 (242–616) | 358 (211–580) | 388 (242–616) | 389 (242–617) |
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
| button | einfach | 0 | 242 | 211 | 242 | 242 |
| input-checkbox | einfach | 0 | 305 | 283 | 307 | 308 |
| combobox | eingabe | 0 | 174 | 193 | 179 | 181 |
| tag-input | eingabe | 180 | 173 | 155 | 158 | 158 |
| dialog | overlay | 0 | 214 | 138 | 214 | 203 |
| tabs | struktur | 0 | 215 | 140 | 208 | 205 |
| pagination | struktur | 0 | 190 | 133 | 249 | 190 |
| table-stateful | sammlung | 0 | 701 | 570 | 617 | 617 |
| calendar | datum | 338 | 423 | 227 | 449 | 473 |
| alert | ruhe | 0 | 100 | 65 | 100 | 100 |
| card | ruhe | 0 | 98 | 54 | 98 | 98 |
| **Summe (12)** |  | 518 | 3451 | 2749 | 3437 | 3392 |
| gemeinsame Hilfen (einmalig) |  | 204 | 119 | 122 | 127 | 125 |

Ohne Leer- und Kommentarzeilen, einheitlich formatiert. Wiederverwendete Bausteine (etwa Dialog und Blätterung in der Tabelle) zählen nur bei ihrer eigenen Komponente.

## Beim Seitenaufruf geladen: Zuwachs gegenüber der leeren Seite (KB, gzip)

| Komponente | Fink | KoliBri ohne Lazy-Loader | React Aria | Lion | Ark UI | Base UI |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| input-text | 51,0 | 63,6 | 36,1 | 26,1 | 39,2 | 45,2 |
| button | 32,1 | 52,2 | 19,0 | 7,6 | 22,5 | 30,1 |
| input-checkbox | 46,7 | 61,9 | 35,8 | 29,0 | 40,0 | 44,7 |
| combobox | 49,6 | 63,9 | 64,5 | 56,1 | 49,1 | 61,8 |
| tag-input | 52,8 | – | 61,4 | 30,0 | 40,2 | 46,3 |
| dialog | 33,2 | 52,7 | 24,8 | 14,0 | 34,4 | 36,7 |
| tabs | 31,3 | 53,2 | 35,5 | 7,2 | 26,7 | 35,5 |
| pagination | 51,3 | 63,9 | 13,5 | 5,4 | 24,9 | 29,2 |
| table-stateful | 72,9 | 93,8 | 75,8 | 19,9 | 41,7 | 41,7 |
| calendar | 35,1 | – | 36,6 | 20,9 | 43,4 | 5,3 |
| alert | 30,1 | 51,5 | 13,2 | 5,0 | 22,1 | 28,9 |
| card | 31,3 | 52,8 | 13,0 | 4,8 | 22,0 | 28,7 |
| **alle auf einer Seite** | 138,6 | 120,9 | 134,0 | 80,0 | 94,2 | 81,4 |
| Grundlast (leere Seite) | 181,5 | 136,9 | 68,6 | 7,3 | 68,5 | 67,7 |

## Prüfungen: in allen drei Läufen bestanden

| Komponente | Fink | KoliBri | React Aria | Lion | Ark UI | Base UI |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| input-text | 29/33 | 29/33 | 33/33 | 33/33 | 33/33 | 33/33 |
| button | 13/16 | 13/16 | 16/16 | 15/16 | 16/16 | 16/16 |
| input-checkbox | 16/20 | 16/20 | 20/20 | 20/20 | 20/20 | 20/20 |
| combobox | 16/16 | 16/16 | 16/16 | 16/16 | 16/16 | 15/16 |
| tag-input | 10/11 | – | 11/11 | 11/11 | 11/11 | 11/11 |
| dialog | 11/11 | 11/11 | 11/11 | 11/11 | 11/11 | 11/11 |
| tabs | 13/15 | 13/15 | 15/15 | 15/15 | 15/15 | 15/15 |
| pagination | 10/11 | 10/11 | 11/11 | 11/11 | 11/11 | 11/11 |
| table-stateful | 17/17 | 17/17 | 15/17 (1 wechselnd) | 17/17 | 17/17 | 17/17 |
| calendar | 14/14 | – | 14/14 | 14/14 | 14/14 | 14/14 |
| alert | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 |
| card | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 |

### Nicht bestanden bei KoliBri und Fink (bestandene Läufe)

| Komponente | Prüfung | KoliBri | Fink |
| --- | ---: | ---: | ---: |
| input-text | hideLabel nachträglich gesetzt: Tooltip bei Fokus | 0 von 3 | 0 von 3 |
| input-text | onBlur auch beim Verlassen von einem Knopf des Bausteins aus | 0 von 3 | 0 von 3 |
| input-text | infoPopover: Name des Felds bleibt | 0 von 3 | 0 von 3 |
| input-text | syncValueBySelector überträgt den Wert | 0 von 3 | 0 von 3 |
| button | type submit überträgt name und value | 0 von 3 | 0 von 3 |
| button | inline hebt die Mindestgröße von 44 Pixeln auf | 0 von 3 | 0 von 3 |
| button | syncValueBySelector überträgt beim Klick | 0 von 3 | 0 von 3 |
| input-checkbox | onClick beim Klick | 0 von 3 | 0 von 3 |
| input-checkbox | hideLabel nachträglich gesetzt: Tooltip beim Fokus | 0 von 3 | 0 von 3 |
| input-checkbox | infoPopover: Name des Kästchens bleibt | 0 von 3 | 0 von 3 |
| input-checkbox | syncValueBySelector überträgt den Wert | 0 von 3 | 0 von 3 |
| tag-input | Enter übernimmt, meldet finkChange und sagt an | – | 0 von 3 |
| tabs | hideLabel nachträglich gesetzt: Tooltip bei Fokus | 0 von 3 | 0 von 3 |
| tabs | Fokus ist im Hochkontrastmodus sichtbar | 0 von 3 | 0 von 3 |
| pagination | aktuelle Seite trägt aria-current am Knopf | 0 von 3 | 0 von 3 |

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

## Bekannte Einschränkungen aus KoliBri develop

KoliBri führt in KNOWN_ISSUES.de.md bekannte Einschränkungen durch Browser, Screenreader und Betriebssystem (develop, Commit ccdb982256, inhaltsgleich mit 5.0.0). Keiner der Fehlschläge oben steht dort. Umgekehrt prüft unser Vergleich keine dieser Einschränkungen, weil er nur in Chromium und ohne Screenreader läuft. Ein bestandener Test widerlegt sie also nicht.

| Komponente | Einschränkung | Betrifft (eingeschätzt) |
| --- | --- | --- |
| input-text | Firefox: Textauswahl verhält sich in Web Components uneinheitlich. | Web Components: KoliBri, Fink, vermutlich auch Lion |
| input-text | Chrome unter Windows: Ein leeres Feld bekommt beim Klick neben das Eingabefeld manchmal keinen Fokus. | Web Components: KoliBri, Fink, vermutlich auch Lion |
| input-text | Suchfeld: Aussehen und Löschsymbol hängen vom Browser ab. | Basen mit nativem Suchfeld |
| input-text | NVDA liest Vorschläge zum automatischen Ausfüllen nicht immer vor. | Alle Basen |
| input-text, input-checkbox | aria-details wird von VoiceOver, TalkBack und Narrator ignoriert. | Alle Basen |
| table-stateful | VoiceOver sagt eine externe Beschriftung über _ariaLabelledby nicht an. | Web Components: KoliBri, Fink, vermutlich auch Lion |
| table-stateful | NVDA sagt eine geänderte Sortierung manchmal nicht an. | Alle Basen |
| table-stateful | Feste Tabellenköpfe werden nicht unterstützt. | KoliBri, Fink; bei den Nachbauten nicht geprüft |
| dialog | Ein zweites Escape schließt den Dialog, auch wenn die Anwendung das Abbrechen verhindert. | Basen mit nativem dialog-Element |
| tabs | NVDA liest einen neu fokussierten Reiter doppelt vor. | Fehler in NVDA, vermutlich alle Basen |

Wen eine Einschränkung betrifft, ist aus ihrer Ursache abgeleitet und an den Nachbauten nicht gemessen. Einschränkungen der Plattform zählen deshalb weder für noch gegen eine Basis.

Quelle: https://github.com/public-ui/kolibri/blob/develop/KNOWN_ISSUES.de.md. Vor jeder neuen Bewertung mit dem aktuellen Stand abgleichen.

## Grenzen der Aussage

- Die Prüfungen habe ich selbst geschrieben und die Nachbauten gegen genau diese Prüfungen entwickelt; KoliBri und Fink wurden unverändert geprüft. An wenigen Stellen sind je Basis Toleranzen eingebaut. „Bestanden“ heißt nicht gleichwertig mit KoliBri in jedem Detail.
- KB „KoliBri ohne Lazy-Loader“, Zeile „alle“: nur die übernommenen Komponenten, nicht mit den anderen Spalten vergleichbar.
- Die Abweichung bei `_syncValueBySelector` ist erwartet, zählt bei KoliBri und Fink aber als nicht bestanden.
- Die drei React-Basen teilen sich viel Code (Logik, Darstellung).
- Nicht geprüft: Scroll-Sperre bei gestapelten Dialogen, andere Browser als Chromium, Screenreader.
