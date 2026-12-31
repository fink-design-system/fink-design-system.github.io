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
