# Vergleich mit vollem Funktionsumfang

Stand 2026-12-31. KoliBri 5.1.0-rc.2, Fink 0.12.0. Zwölf Komponenten auf vier Basen nachgebaut. Erzeugt mit `node scripts/vollumfang-messen.mjs` nach drei Prüfläufen.

## Hochrechnung auf 97 Komponenten

| Basis | Eigene Zeilen für 97 (Mittel) | Spanne | KB je weiterem Baustein | KB bei 97 Bausteinen (Schätzung) |
| --- | ---: | ---: | ---: | ---: |
| React Aria | 24.000 | 21.200–28.300 | 8,9 | 890 |
| Lion | 19.000 | 15.900–23.400 | 4,9 | 496 |
| Ark UI | 23.600 | 20.600–28.100 | 5,0 | 519 |
| Base UI | 23.200 | 20.300–27.500 | 3,3 | 361 |

Fink: 0 eigene Zeilen für die übernommenen KoliBri-Komponenten, die eigenen Fink-Komponenten sind schon vorhanden. KB je weiterem Baustein: 8,0; bei 97 Bausteinen 822 KB (Schätzung).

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
| input-text | 52,3 | 61,6 | 36,1 | 26,1 | 39,2 | 45,2 |
| button | 33,2 | 50,3 | 19,0 | 7,6 | 22,5 | 30,1 |
| input-checkbox | 48,1 | 60,3 | 35,8 | 29,0 | 40,0 | 44,7 |
| combobox | 50,9 | 61,8 | 64,5 | 56,1 | 49,1 | 61,8 |
| tag-input | 54,2 | – | 61,4 | 30,0 | 40,2 | 46,3 |
| dialog | 34,1 | 50,1 | 24,8 | 14,0 | 34,4 | 36,7 |
| tabs | 32,1 | 51,3 | 35,5 | 7,2 | 26,7 | 35,5 |
| pagination | 52,8 | 62,0 | 13,5 | 5,4 | 24,9 | 29,2 |
| table-stateful | 74,2 | 91,3 | 75,8 | 19,9 | 41,7 | 41,7 |
| calendar | 36,2 | – | 36,6 | 20,9 | 43,4 | 5,3 |
| alert | 31,0 | 48,7 | 13,2 | 5,0 | 22,1 | 28,9 |
| card | 32,2 | 50,2 | 13,0 | 4,8 | 22,0 | 28,7 |
| **alle auf einer Seite** | 140,5 | 118,5 | 134,0 | 80,0 | 94,2 | 81,4 |
| Grundlast (leere Seite) | 182,5 | 132,3 | 68,6 | 7,3 | 68,5 | 67,7 |

## Prüfungen: in allen drei Läufen bestanden

| Komponente | Fink | KoliBri | React Aria | Lion | Ark UI | Base UI |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| input-text | 30/32 | 30/32 | 32/32 | 32/32 | 32/32 | 32/32 |
| button | 13/15 | 13/15 | 15/15 | 14/15 | 15/15 | 15/15 |
| input-checkbox | 18/19 | 18/19 | 19/19 | 19/19 | 19/19 | 19/19 |
| combobox | 14/16 | 14/16 | 16/16 | 16/16 | 16/16 | 15/16 |
| tag-input | 10/11 (1 wechselnd) | – | 11/11 | 11/11 | 11/11 | 11/11 |
| dialog | 11/11 | 11/11 | 11/11 | 11/11 | 11/11 | 11/11 |
| tabs | 15/15 | 15/15 | 15/15 | 15/15 | 15/15 | 15/15 |
| pagination | 11/11 | 11/11 | 11/11 | 11/11 | 11/11 | 11/11 |
| table-stateful | 17/17 | 17/17 | 16/17 | 17/17 | 17/17 | 17/17 |
| calendar | 14/14 | – | 14/14 | 14/14 | 14/14 | 14/14 |
| alert | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 |
| card | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 |

### Nicht bestanden bei KoliBri und Fink (bestandene Läufe)

| Komponente | Prüfung | KoliBri | Fink |
| --- | ---: | ---: | ---: |
| input-text | type search: Löschknopf leert, meldet und hält den Fokus | 0 von 3 | 0 von 3 |
| input-text | infoPopover: Name des Felds bleibt | 0 von 3 | 0 von 3 |
| button | type submit sendet das Formular, name am Knopf, kein onClick | 0 von 3 | 0 von 3 |
| button | inline hebt die Mindestgröße von 44 Pixeln auf | 0 von 3 | 0 von 3 |
| input-checkbox | infoPopover: Name des Kästchens bleibt | 0 von 3 | 0 von 3 |
| combobox | Freier Text bleibt stehen und ist der Wert | 0 von 3 | 0 von 3 |
| combobox | hasClearButton: „Auswahl entfernen" per Maus und Tastatur | 0 von 3 | 0 von 3 |
| tag-input | Enter übernimmt, meldet finkChange und sagt an | – | 2 von 3 |

## Abweichungen der Nachbauten

- input-text: `infoPopover` als reiner Text statt Markdown; Icon-Schrift bringt die Anwendung mit (in den KB der Nachbauten nicht enthalten); `on` nur als Rückrufe ohne DOM-Ereignisse am Host; `msg` mit Zeichen statt Icon; `variant` nur als CSS-Klasse; Lion: Tooltips ohne Pfeil und Kollisionsvermeidung, `selectionStart`/`selectionEnd` als Eigenschaften.
- button: Ark UI hat keinen Knopf-Baustein (nur die Fabrik `ark.button`). Lion sendet über einen eigenen Hilfsknopf ohne `name` und `value`, beide fehlen in den Formulardaten (Prüfung nicht bestanden). input-checkbox: bei Base UI natives Kästchen in `Field`, weil dessen Checkbox über ein `span` bedient wird.
- combobox: Base UI springt mit Pos1/Ende nicht in der Liste (Prüfung nicht bestanden). Bei Base UI und Lion öffnet das erste Pfeil-ab nur; bei Base UI läuft der Umbruch über das Eingabefeld.
- tag-input: Base UI mit eigener Liste, weil die Tag-Teile an das eigene Eingabefeld gebunden sind.
- table-stateful: Lion, Ark UI und Base UI haben keinen Tabellen-Baustein, die Tabelle ist selbst gebaut. React Aria nutzt das Grid-Muster: Pfeiltasten wandern über Zeilen statt zwischen den Auswahlfeldern (Prüfung nicht bestanden), Feldnamen tragen den Zeilenkopf angehängt. Die Prüfungen zum Blättern und zur Auswahl schwanken zwischen den Läufen (Ursache nicht belegt).
- calendar: Lion trennt Monat und Jahr in zwei Überschriften; Base UI mit eigenem Raster.
- Alle: Gestaltung nur so weit, wie Funktion und Hochkontrast es verlangen.

## Befunde an KoliBri 5.1.0-rc.1 und Fink 0.11.0

KoliBri ohne Fink scheitert an denselben Prüfungen wie Fink. Gegenüber KoliBri 5.0.0 bestehen neu in allen drei Läufen: `_hideLabel` nachträglich gesetzt (public-ui/kolibri#12063), der Fokussprung in den Tabs (#12064), `type="submit"` mit `_name`/`_value` (#12067), `onClick` am Kästchen (#12066), `aria-current` in der Seitennavigation (#12069), der Fokus im Hochkontrastmodus (#11953) und die Tag-Eingabe.

- `_infoPopover` (input-text, input-checkbox): Der Info-Knopf liegt im `<label>` und wird Teil des Namens, etwa „Vorname Info“. Öffnen und Schließen funktionieren. (public-ui/kolibri#12065)

Als bekannte Einschränkung von KoliBri geführt, in der Prüfung weiter nicht bestanden:

- button: `_inline` hebt die Mindesthöhe von 44 Pixeln nicht auf. In KNOWN_ISSUES als beabsichtigt beschrieben (dort bei kol-link-button). (public-ui/kolibri#11717)

Nachgeprüft am 31.12.2026:

- `onBlur` beim Verlassen über den Knopf im Feld (public-ui/kolibri#12068) ist behoben: mit Smart-Button, Info-Knopf und Leeren-Knopf je ein `onBlur`, `_touched` gesetzt. Die frühere Prüfung klickte auf eine freie Fläche statt zum nächsten Ziel zu tabben. Auf diesem Weg (vom Knopf auf eine freie Fläche klicken) kommt weiter kein `onBlur`.
- `_syncValueBySelector` ist nicht mehr geprüft: In KoliBri 5.1.0-rc.1 ist die Eigenschaft `@internal`, also kein Teil der öffentlichen Schnittstelle.

## Bekannte Einschränkungen aus KoliBri develop

KoliBri führt in KNOWN_ISSUES.de.md bekannte Einschränkungen durch Browser, Screenreader und Betriebssystem (Tag 5.1.0-rc.1, Commit a6409f6c82). Von den Fehlschlägen oben steht dort nur `_inline` (#11717), beschrieben für kol-link-button als beabsichtigt. Umgekehrt prüft unser Vergleich keine der Einschränkungen in der Tabelle, weil er nur in Chromium und ohne Screenreader läuft. Ein bestandener Test widerlegt sie also nicht.

| Komponente | Einschränkung | Betrifft (eingeschätzt) |
| --- | --- | --- |
| button | NVDA sagt bei einem nativen Klick-Listener am Host zusätzlich „anklickbar“ an. | Web Components: KoliBri, Fink, vermutlich auch Lion |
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
- Die drei React-Basen teilen sich viel Code (Logik, Darstellung).
- Nicht geprüft: Scroll-Sperre bei gestapelten Dialogen, andere Browser als Chromium, Screenreader.
