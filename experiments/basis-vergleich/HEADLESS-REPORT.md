<!-- Stand 2026-12-31. Erzeugt aus website/src/pages/ReuseHeadless.tsx (deutsche Fassung) mit `node scripts/headless-report.mjs`; der Report ist vorerst nicht auf der Website verlinkt. -->

# Headless-Vergleich

Welche Basis trägt ein Design System wie Fink? KoliBri wird gegen React Aria, Lion, Ark UI und Base UI gestellt.

12 Komponenten sind auf React Aria, Lion, Ark UI und Base UI mit dem Funktionsumfang von KoliBri 5.1.0-rc.2 und Fink 0.12.0 nachgebaut, je Basis mit denselben Prüfungen in drei Läufen. Messstand 2026-12-31. Die frühere Stichprobe mit Teilumfang steht eingeklappt am Ende.

KoliBri besteht 145 von 152 Prüfungen, Fink 169 von 177, die Nachbauten je nach Basis 176 bis 177 von 177. Dieser Abstand ist kein neutraler Vergleich: Die Nachbauten sind gegen genau diese Prüfungen entwickelt, KoliBri und Fink wurden unverändert geprüft. Die Fehlschläge stehen unten: Befunde und, getrennt davon, begründetes Verhalten.

- **Nachgebaut:** 12 Komponenten × 4 Basen

- **Eigene Zeilen für 97, Headless (geschätzt):** 19.000 – 24.000

- **Eigene Zeilen heute auf KoliBri (gezählt):** 8.588

- **Prüfungen bestanden, KoliBri:** 145 von 152

## Hochrechnung auf 97 Komponenten

Mit vollem Funktionsumfang liegt der Nachbau aller 97 Komponenten auf einer Headless-Basis bei geschätzt 19.000 bis 24.000 eigenen Zeilen, der KoliBri-Weg heute bei 8.588. Lion braucht am wenigsten eigenen Code. Beim Gewicht lädt die Seite mit den 12 nachgebauten Komponenten auf jeder Headless-Basis weniger als mit Fink. Der Vorsprung kommt bei React Aria fast nur aus der kleineren leeren Seite.

Die Headless-Werte sind geschätzt: je Art der Mittelwert der gemessenen Komponenten mal Anzahl. Der Fink-Wert von 8.588 Zeilen ist gezählt (eigene Fink-Komponenten; die übernommenen kosten 0). Beide Zahlen sind deshalb nur grob vergleichbar.

| Basis          | Eigene Zeilen (Mittel) | Spanne          | Zuwachs KB gzip (Schätzung) | Mit leerer Seite |
| -------------- | ---------------------- | --------------- | --------------------------- | ---------------- |
| Fink (KoliBri) | 8.588                  | gezählt         | 822                         | 1.004            |
| React Aria     | 24.000                 | 21.200 – 28.300 | 890                         | 959              |
| Lion           | 19.000                 | 15.900 – 23.400 | 496                         | 504              |
| Ark UI         | 23.600                 | 20.600 – 28.100 | 519                         | 588              |
| Base UI        | 23.200                 | 20.300 – 27.500 | 361                         | 429              |

Die Zeilen sind eher zu hoch geschätzt: input-text enthält die gemeinsame Formularlogik und geht in den Mittelwert für 18 Komponenten ein. Zählt es nur einmal, sind es 17.300 bis 22.300 Zeilen. Überlagerungen, Datensammlungen und Datumswahl haben nur je einen Messwert; allein die Tabelle steht für 24 bis 27 % der Summe. Die KB sind linear aus dem Zuwachs je Baustein gerechnet und eher zu hoch. Der Abstand zwischen React Aria und Fink hängt davon ab, mit welcher der 12 Komponenten die Rechnung beginnt (hier input-text). Samt leerer Seite bleibt React Aria in 11 von 12 Fällen leichter.

## Eigene Codezeilen je Komponente

| Komponente       | Fink (KoliBri) | React Aria | Lion | Ark UI | Base UI |
| ---------------- | -------------- | ---------- | ---- | ------ | ------- |
| `input-text`     | 0              | 616        | 580  | 616    | 617     |
| `button`         | 0              | 242        | 211  | 242    | 242     |
| `input-checkbox` | 0              | 305        | 283  | 307    | 308     |
| `combobox`       | 0              | 174        | 193  | 179    | 181     |
| `tag-input`      | 180            | 173        | 155  | 158    | 158     |
| `dialog`         | 0              | 214        | 138  | 214    | 203     |
| `tabs`           | 0              | 215        | 140  | 208    | 205     |
| `pagination`     | 0              | 190        | 133  | 249    | 190     |
| `table-stateful` | 0              | 701        | 570  | 617    | 617     |
| `calendar`       | 338            | 423        | 227  | 449    | 473     |
| `alert`          | 0              | 100        | 65   | 100    | 100     |
| `card`           | 0              | 98         | 54   | 98     | 98      |

Gemeinsame Hilfsdateien kommen je Basis einmal dazu: 204 Zeilen bei Fink, 119 bis 127 bei den Nachbauten.

## Geladen mit allen Komponenten auf einer Seite (KB gzip)

| Basis          | Leere Seite | Zuwachs | Zusammen |
| -------------- | ----------- | ------- | -------- |
| Fink (KoliBri) | 182,5       | 140,5   | 323      |
| React Aria     | 68,6        | 134     | 203      |
| Lion           | 7,3         | 80      | 87       |
| Ark UI         | 68,5        | 94,2    | 163      |
| Base UI        | 67,7        | 81,4    | 149      |

## Prüfungen: in allen drei Läufen bestanden

| Komponente       | Fink  | KoliBri | React Aria | Lion  | Ark UI | Base UI |
| ---------------- | ----- | ------- | ---------- | ----- | ------ | ------- |
| `input-text`     | 30/32 | 30/32   | 32/32      | 32/32 | 32/32  | 32/32   |
| `button`         | 13/15 | 13/15   | 15/15      | 14/15 | 15/15  | 15/15   |
| `input-checkbox` | 18/19 | 18/19   | 19/19      | 19/19 | 19/19  | 19/19   |
| `combobox`       | 14/16 | 14/16   | 16/16      | 16/16 | 16/16  | 15/16   |
| `tag-input`      | 10/11 | –       | 11/11      | 11/11 | 11/11  | 11/11   |
| `dialog`         | 11/11 | 11/11   | 11/11      | 11/11 | 11/11  | 11/11   |
| `tabs`           | 15/15 | 15/15   | 15/15      | 15/15 | 15/15  | 15/15   |
| `pagination`     | 11/11 | 11/11   | 11/11      | 11/11 | 11/11  | 11/11   |
| `table-stateful` | 17/17 | 17/17   | 16/17      | 17/17 | 17/17  | 17/17   |
| `calendar`       | 14/14 | –       | 14/14      | 14/14 | 14/14  | 14/14   |
| `alert`          | 8/8   | 8/8     | 8/8        | 8/8   | 8/8    | 8/8     |
| `card`           | 8/8   | 8/8     | 8/8        | 8/8   | 8/8    | 8/8     |

## Wo KoliBri und Fink durchfallen

KoliBri ohne Fink besteht 145 von 152 Prüfungen, Fink 169 von 177. Fink scheitert an denselben Prüfungen wie KoliBri, dazu einmal in drei Läufen an der Tag-Eingabe (30 Wiederholungen danach bestanden).

| Komponente                 | Befund                                                                                        | Prüfungen | Issue  |
| -------------------------- | --------------------------------------------------------------------------------------------- | --------- | ------ |
| input-text, input-checkbox | Der Info-Knopf wird Teil des Feldnamens, etwa „Vorname Info“, weil er im label-Element liegt. | 2         | #12065 |

## Begründet, kein Befund

| Komponente                         | Verhalten                                                               | Begründung                                                                                                                                                                            | Issue  |
| ---------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| button                             | _inline hebt die Mindesthöhe von 44 Pixeln nicht auf.                   | Bekannte, dokumentierte Einschränkung (KNOWN_ISSUES, dort bei kol-link-button als beabsichtigt). Die Prüfung zählt weiter als nicht bestanden.                                        | #11717 |
| button, input-text, input-checkbox | _syncValueBySelector wirkt nur im experimentellen Modus.                | So dokumentiert; in 5.1.0-rc.1 ist die Eigenschaft intern und wird nicht mehr geprüft.                                                                                                | –      |
| input-text                         | onBlur beim Verlassen über den Knopf im Feld.                           | Mit 5.1.0-rc.2 (KoliBri PR 12137) in allen drei Läufen bestanden: onBlur kommt einmal, am ganzen Feld.                                                                                | #12068 |
| button                             | type submit ruft onClick auf.                                           | Seit 5.1.0-rc.2 verhält sich der Host wie ein natives Element, und ein nativer Absende-Knopf meldet den Klick. Die Prüfung erwartet das alte Verhalten und zählt als nicht bestanden. | –      |
| combobox                           | onChange kommt erst beim Verlassen des Felds, auch nach dem Löschknopf. | Wie beim nativen Feld: Solange der Fokus im Baustein bleibt, hält KoliBri change zurück. Zwei Prüfungen erwarten es sofort und zählen als nicht bestanden.                            | –      |
| input-text                         | type search: Nach dem Löschknopf kommt kein change.                     | Wie beim nativen Suchfeld: Der Wert ist wieder der zuletzt gemeldete. Die Prüfung erwartet ein change und zählt als nicht bestanden.                                                  | –      |

## Bekannte Einschränkungen aus KoliBri develop

KoliBri führt in KNOWN_ISSUES.de.md bekannte Einschränkungen durch Browser, Screenreader und Betriebssystem (Tag 5.1.0-rc.1, Commit a6409f6c82). Von den Fehlschlägen steht dort nur _inline (#11717), beschrieben für kol-link-button als beabsichtigt. Umgekehrt prüft unser Vergleich keine der Einschränkungen in der Tabelle, weil er nur in Chromium und ohne Screenreader läuft. Ein bestandener Test widerlegt sie also nicht.

| Komponente                 | Einschränkung                                                                                         | Betrifft (eingeschätzt)                             |
| -------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| button                     | NVDA sagt bei einem nativen Klick-Listener am Host zusätzlich „anklickbar“ an.                        | Web Components: KoliBri, Fink, vermutlich auch Lion |
| input-text                 | Firefox: Textauswahl verhält sich in Web Components uneinheitlich.                                    | Web Components: KoliBri, Fink, vermutlich auch Lion |
| input-text                 | Chrome unter Windows: Ein leeres Feld bekommt beim Klick neben das Eingabefeld manchmal keinen Fokus. | Web Components: KoliBri, Fink, vermutlich auch Lion |
| input-text                 | Suchfeld: Aussehen und Löschsymbol hängen vom Browser ab.                                             | Basen mit nativem Suchfeld                          |
| input-text                 | NVDA liest Vorschläge zum automatischen Ausfüllen nicht immer vor.                                    | Alle Basen                                          |
| input-text, input-checkbox | aria-details wird von VoiceOver, TalkBack und Narrator ignoriert.                                     | Alle Basen                                          |
| table-stateful             | VoiceOver sagt eine externe Beschriftung über _ariaLabelledby nicht an.                               | Web Components: KoliBri, Fink, vermutlich auch Lion |
| table-stateful             | NVDA sagt eine geänderte Sortierung manchmal nicht an.                                                | Alle Basen                                          |
| table-stateful             | Feste Tabellenköpfe werden nicht unterstützt.                                                         | KoliBri, Fink; bei den Nachbauten nicht geprüft     |
| dialog                     | Ein zweites Escape schließt den Dialog, auch wenn die Anwendung das Abbrechen verhindert.             | Basen mit nativem dialog-Element                    |
| tabs                       | NVDA liest einen neu fokussierten Reiter doppelt vor.                                                 | Fehler in NVDA, vermutlich alle Basen               |

Wen eine Einschränkung betrifft, ist aus ihrer Ursache abgeleitet und an den Nachbauten nicht gemessen. Einschränkungen der Plattform zählen deshalb weder für noch gegen eine Basis.

Vollständige Liste in KoliBri

## Befunde und Abweichungen

- Headless: React Aria besteht bei der Tabelle 16 / 17 Prüfungen. Es führt sie als Raster, Pfeiltasten wandern über Zeilen statt zwischen den Auswahlfeldern; das scheitert in jedem Lauf. Die Prüfungen zum Blättern und zur Auswahl schwanken zwischen den Läufen. Base UI springt in der Combobox mit Pos1 und Ende nicht in der Liste. Bei Lion kommen name und value des Knopfs beim Absenden nicht im Formular an. Lion, Ark UI und Base UI haben keinen Tabellen-Baustein.
- Grenzen: Die Prüfungen stammen aus dem Experiment und erlauben an einzelnen Stellen Toleranzen je Basis. Nur Chromium, keine Screenreader. Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams.

## Alle Findings im Verlauf

51 Findings seit dem 05.12.: 24 gelöst, 16 offen, 6 begründet, 5 nicht nachgeprüft. Erledigte Einträge bleiben stehen.

### Kennzahlen je Messlauf

| Messlauf | KoliBri      | Stichprobe, alle Basen | Voller Umfang, KoliBri | Voller Umfang, Fink | Volle Seite, KB gzip |
| -------- | ------------ | ---------------------- | ---------------------- | ------------------- | -------------------- |
| 11.12.   | 5.0.0-beta.7 | 251/251                | –                      | –                   | 193                  |
| 21.12.   | 5.0.0-rc.0   | 250/251                | –                      | –                   | 196                  |
| 28.12.   | 5.0.0        | 250/251                | 141/155                | 165/180             | 197                  |
| 30.12.   | 5.1.0-rc.1   | 251/251                | 148/155                | 173/180             | 189                  |
| 31.12.   | 5.1.0-rc.1   | –                      | 149/152                | 174/177             | –                    |
| 31.12.   | 5.1.0-rc.2   | 251/251                | 145/152                | 169/177             | 191                  |

Am 31.12. wurde der Prüfumfang um die drei Prüfungen zu _syncValueBySelector verkleinert.

### Verhalten von KoliBri und Fink

| Komponente                         | Stand             | Befund                                                                              | Nachweis                                                                                                              | Seit    | Issue  |
| ---------------------------------- | ----------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------- | ------ |
| input-text, input-checkbox         | offen             | Der Info-Knopf wird Teil des Feldnamens.                                            | Auch mit 5.1.0-rc.2 heißt das Feld „Vorname Info“.                                                                    | 28.12.  | #12065 |
| Alle Felder                        | offen             | Ein Tastendruck kommt bei Capture-Listenern über dem Host als zwei input-Events an. | Mit 5.1.0-rc.2 gemessen: zwei Events im Capture, eines am Host, nativ eines.                                          | 31.12.  | –      |
| kol-input-file                     | nicht nachgeprüft | Der Dateiname wird mit Auslassungspunkten gekürzt.                                  | Zuletzt offen; Fink überschreibt es im Theme.                                                                         | 11/2026 | #11603 |
| Hosts                              | nicht nachgeprüft | KoliBris Notfall-Stil gibt jedem Host eine Hintergrundfarbe.                        | Laut Erkenntnissen im Fink-Theme überschrieben.                                                                       | 11/2026 | –      |
| button                             | begründet         | _inline hebt die Mindesthöhe von 44 Pixeln nicht auf.                               | Bekannte Einschränkung in KNOWN_ISSUES (dort bei kol-link-button als beabsichtigt).                                   | 28.12.  | #11717 |
| button, input-text, input-checkbox | begründet         | _syncValueBySelector überträgt den Wert nicht.                                      | Nur experimentell und in 5.1.0-rc.1 intern; nicht mehr geprüft.                                                       | 28.12.  | –      |
| Events                             | begründet         | Events am Host sind keine CustomEvent mehr, sondern haben den nativen Typ.          | Beabsichtigter Breaking Change (KoliBri PR 12137). Fink 0.11.0 übernahm damit keine Werte mehr; 0.12.0 ist angepasst. | 31.12.  | –      |
| button                             | begründet         | type submit ruft onClick auf.                                                       | Wie ein nativer Absende-Knopf.                                                                                        | 31.12.  | –      |
| combobox                           | begründet         | onChange kommt erst beim Verlassen des Felds, auch nach dem Löschknopf.             | Wie beim nativen Feld: change erst, wenn der Fokus den Baustein verlässt.                                             | 31.12.  | –      |
| input-text                         | begründet         | type search: Nach dem Löschknopf kommt kein change.                                 | Wie beim nativen Suchfeld: Der Wert ist wieder der zuletzt gemeldete.                                                 | 31.12.  | –      |

#### Verhalten von KoliBri und Fink: gelöst (11)

| Komponente                 | Stand  | Befund                                                                                         | Nachweis                                                                                                 | Seit    | Issue  |
| -------------------------- | ------ | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------- | ------ |
| tabs                       | gelöst | Im Hochkontrastmodus sieht der Fokus auf dem gewählten Reiter aus wie die Auswahl (Hebel K10). | Seit KoliBri 5.1.0-rc.1 in allen drei Läufen bestanden.                                                  | 21.12.  | #11953 |
| input-text, input-checkbox | gelöst | _hideLabel nachträglich gesetzt: kein Tooltip.                                                 | Seit KoliBri 5.1.0-rc.1 bestanden.                                                                       | 28.12.  | #12063 |
| tabs                       | gelöst | Neu gesetzte _tabs oder _selected ziehen den Fokus in die Reiterleiste.                        | Seit KoliBri 5.1.0-rc.1 bestanden.                                                                       | 28.12.  | #12064 |
| input-checkbox             | gelöst | onClick wird nie aufgerufen.                                                                   | Seit KoliBri 5.1.0-rc.1 bestanden.                                                                       | 28.12.  | #12066 |
| button                     | gelöst | name und value fehlen beim Absenden.                                                           | Seit KoliBri 5.1.0-rc.1 bestanden.                                                                       | 28.12.  | #12067 |
| input-text                 | gelöst | Kein onBlur, wenn der Fokus das Feld über den Knopf im Feld verlässt.                          | Seit KoliBri 5.1.0-rc.2 (PR 12137) in allen drei Läufen bestanden.                                       | 28.12.  | #12068 |
| pagination                 | gelöst | aria-current sitzt auf einem umschließenden div.                                               | Seit KoliBri 5.1.0-rc.1 bestanden.                                                                       | 28.12.  | #12069 |
| fink-tag-input             | gelöst | Enter oder Komma direkt nach der Eingabe leert das Feld nicht.                                 | Seit Fink 0.11.0 bestanden. Mit 0.12.0 ein Ausreißer in drei Läufen, 30 Wiederholungen danach bestanden. | 28.12.  | –      |
| kol-combobox               | gelöst | Aufklappknopf ohne zugänglichen Namen.                                                         | Laut Erkenntnissen in KoliBri 4.6.0 behoben.                                                             | 11/2026 | –      |
| Standardtexte              | gelöst | filename-text und action-running enden auf drei Punkte.                                        | Laut Erkenntnissen in 4.7.0-rc.1 behoben.                                                                | 11/2026 | #11601 |
| Übersetzungen              | gelöst | register({ translations }) ersetzte alle Standardtexte.                                        | Laut Erkenntnissen in KoliBri 4.6.0 behoben.                                                             | 11/2026 | #11602 |

### Ladegröße und Aufbau

| Komponente    | Stand             | Befund                                                         | Nachweis                                                           | Seit   | Issue |
| ------------- | ----------------- | -------------------------------------------------------------- | ------------------------------------------------------------------ | ------ | ----- |
| theme-default | offen             | Die Icon-Klassen liegen im globalen Stil, den jede Seite lädt. | Mit 5.1.0-rc.1 sind es 119 KB CSS unkomprimiert im geteilten Teil. | 11.12. | –     |
| Fink          | offen             | Fink lädt KoliBri über den Lazy-Loader mit vielen Anfragen.    | Fink 0.12.0 nutzt weiter den Loader.                               | 11.12. | –     |
| Fink-Theme    | nicht nachgeprüft | Die Overrides sind nicht je Komponente aufgeteilt.             | Seit Fink 0.6.0 Fragment-Listen.                                   | 11.12. | –     |

#### Ladegröße und Aufbau: gelöst (3)

| Komponente           | Stand  | Befund                                                                            | Nachweis                                                               | Seit    | Issue  |
| -------------------- | ------ | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------- | ------ |
| theme-default        | gelöst | Das Icon-CSS steckt in 40 Komponentenstilen.                                      | KoliBri 4.6.0: Icon-CSS nur noch einmal.                               | 11/2026 | #11623 |
| Kern                 | gelöst | 44 Komponenten laden markdown-it, genutzt wird es nur vom Badge.                  | Seit 4.7 eigener Renderer; im 5.1.0-rc.1-Paket kein markdown-it.       | 11/2026 | #11627 |
| adopted-style-sheets | gelöst | Jede Kopie legt einen eigenen Theme-Speicher an, Komponenten bleiben ungestaltet. | 1.2.0-rc.11 übernimmt den vorhandenen Speicher (am Paketcode geprüft). | 11.12.  | –      |

### Hebel aus dem Optimierungsplan

| Komponente | Stand             | Befund                                                                                             | Nachweis                                                                    | Seit   | Issue  |
| ---------- | ----------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------ | ------ |
| F1         | offen             | Die Fink-Schicht über KoliBri verschlanken.                                                        | Gewachsen: 43 → 48 → 52 KB auf der vollen Seite (28.12. → 30.12. → 31.12.). | 07.12. | –      |
| K1         | offen             | Theme-Stile je Komponente nachladen.                                                               | Das Theme lädt weiter vollständig (61 KB).                                  | 07.12. | #11956 |
| K2         | offen             | Datumswahl mit Kalender-Raster als Kernbaustein.                                                   | Auch 5.1.0-rc.2 hat keinen Kalender-Baustein.                               | 07.12. | #11957 |
| K3         | offen             | Tag-Eingabe, Einmalcode, Segment-Auswahl, Splitter, Stepper, Tour, Bewertung, Karussell aufnehmen. | Auch in 5.1.0-rc.2 ist keiner davon.                                        | 07.12. | –      |
| K4         | offen             | kol-input-file: Dateiliste mit Entfernen und Größenbegrenzung.                                     | Beide Eigenschaften fehlen auch in 5.1.0-rc.2.                              | 07.12. | #11958 |
| K5         | offen             | Langsame Farbübergänge im Default-Theme entschärfen.                                               | Seit 5.1.0-rc.1 62-mal 0,5 s; rc.2 ändert daran nichts.                     | 07.12. | #11959 |
| K7         | offen             | Ökosystem und Sichtbarkeit stärken.                                                                | 296 GitHub-Sterne gegen 1.983 bis 16.185 (30.12.).                          | 07.12. | –      |
| K9         | offen             | Badge-Farben aus dem Theme statt nur Hex-Werten.                                                   | kol-badge hat weiter nur _color; #9311 ist als nicht geplant geschlossen.   | 07.12. | #10915 |
| K6         | nicht nachgeprüft | Prüfnachweise je Komponente veröffentlichen.                                                       | Prozessthema, nicht messbar in diesem Prüfstand.                            | 07.12. | #11960 |
| K8         | nicht nachgeprüft | Fokus- und Tastaturmuster als Helfer exportieren.                                                  | Idee ohne Messwert.                                                         | 07.12. | #11961 |

### Headless-Basen

| Komponente        | Stand | Befund                                                             | Nachweis                                                 | Seit   | Issue |
| ----------------- | ----- | ------------------------------------------------------------------ | -------------------------------------------------------- | ------ | ----- |
| React Aria, table | offen | Pfeiltasten wandern über Zeilen statt zwischen den Auswahlfeldern. | Scheitert in jedem Lauf; Blättern und Auswahl schwanken. | 28.12. | –     |
| Base UI, combobox | offen | Pos1 und Ende springen nicht in der Liste.                         | Stand 31.12. weiter nicht bestanden.                     | 28.12. | –     |
| Lion, button      | offen | name und value fehlen beim Absenden.                               | Stand 31.12. weiter nicht bestanden.                     | 28.12. | –     |
| Base UI           | offen | Kein Kalender-Baustein.                                            | 14 Kalender-Prüfungen ohne Baustein.                     | 07.12. | –     |

### Messmethode (Review vom 05.12.)

#### Messmethode (Review vom 05.12.): gelöst (10)

| Komponente | Stand  | Befund                                                      | Nachweis                | Seit   | Issue |
| ---------- | ------ | ----------------------------------------------------------- | ----------------------- | ------ | ----- |
| R1         | gelöst | Hochrechnung füllte Lücken pauschal.                        | Behoben laut REVIEW.md. | 05.12. | –     |
| R2         | gelöst | Anzeige-Bausteine galten für Headless-Basen als kostenlos.  | Behoben laut REVIEW.md. | 05.12. | –     |
| R3         | gelöst | Gezählter und gemessener Fink-Stand passten nicht zusammen. | Behoben laut REVIEW.md. | 05.12. | –     |
| R4         | gelöst | Texte und Helfer wurden pauschal verteilt.                  | Behoben laut REVIEW.md. | 05.12. | –     |
| R5         | gelöst | test.fixme versteckte unfertige Nachbauten.                 | Behoben laut REVIEW.md. | 05.12. | –     |
| R6         | gelöst | Ein Lauf mit Wiederholungen verdeckte Schwankungen.         | Behoben laut REVIEW.md. | 05.12. | –     |
| R7         | gelöst | Grundlast und Schriften waren vermischt.                    | Behoben laut REVIEW.md. | 05.12. | –     |
| R8         | gelöst | Prüfstand-Code zählte mit.                                  | Behoben laut REVIEW.md. | 05.12. | –     |
| R9         | gelöst | Die Zeilenzahl hing von der Formatierung ab.                | Behoben laut REVIEW.md. | 05.12. | –     |
| R10        | gelöst | Reportseite mit veralteten, von Hand kopierten Zahlen.      | Behoben laut REVIEW.md. | 05.12. | –     |

## Frühere Stichprobe mit Teilumfang (Code- und Aufwandszahlen überholt)

- **Stichprobe:** 5 Komponenten × 5 Basen

- **Stabil bestanden:** 251 von 251

- **Mehraufwand Headless (Zeilen):** 2.300 – 6.100

- **Mehr geladen, KoliBri mit einem Theme:** +52 – 148 KB

- **Messstand:** 2026-12-31

- Verhalten: Gleichstand — 251 von 251 Prüfungen bestehen stabil, dazu 14 Kalender-Prüfungen ohne Baustein bei Base UI. Keine Prüfung scheitert stabil; der frühere Tabs-Befund im Hochkontrastmodus besteht seit KoliBri 5.1.0-rc.1. Weil die Vorgabe KoliBris eigenes Verhalten ist, ist das Bestehen der Prüfungen kein Vorsprung für KoliBri.
- Code: Der KoliBri-Weg braucht für alle 97 Fink-Komponenten 2.300 bis 6.100 Zeilen weniger eigenen Code als jede Headless-Basis — robust in drei Rechenmodellen, der Betrag hängt am Modell. Der Grund ist nicht bessere Logik, sondern dass KoliBri Gestaltung, Hochkontrastmodus, Rollen und Verkettung in 50 Bausteinen mitbringt.
- Pflege: Jede eigene Zeile bleibt bei Fink — gepflegt, bei jedem Update geprüft, verantwortet. Für alle 97 Komponenten sind das auf KoliBri 8.588 Zeilen, auf den Headless-Basen 11.062 bis 14.677. Beide Wege nutzen ihre Basis: Viele eigene Fink-Bausteine setzen sich aus KoliBri-Bausteinen zusammen, und die Headless-Basen liefern Verhalten für viele Bausteine. Der Unterschied ist, was obendrauf eigen bleibt — auf den Headless-Basen Gestaltung, Hochkontrastmodus und Texte in jedem Baustein. KI macht das Schreiben billig, die Prüfung durch Menschen und die Verantwortung nicht.
- Lade-Größe: KoliBri ist schwerer. Volle Seite mit den vier gemeinsamen Bausteinen, KoliBri mit genau einem Theme als Web Components: 191 KB gegen 43 KB bis 139 KB auf den Headless-Basen. Fink 0.12.0 lädt auf derselben Seite 287 KB: KoliBri 191 KB, der React-Weg +48 KB und die Fink-Schicht +48 KB; KoliBri kommt dabei nur einmal an.
- Tree-Shaking greift: Ein einzelner Import aus KoliBris React-Adapter lädt 58 KB und 2 Komponentenklassen, nicht die ganze Bibliothek. Aus Finks React-Paket sind es 21 KB ohne Komponentenklasse: Finks native Wrapper rendern nur den fink-*-Tag, die Definition kommt über die Registrierung.

## Das Experiment

Die Frage dahinter: Das gängige Modell „Headless-Bibliothek für Verhalten, eigenes CSS für Gestaltung“ gilt als der schnellere Weg. Für ein Design System mit 97 Komponenten, mehreren Frameworks und hohem Anspruch an Barrierefreiheit stimmt das vielleicht nicht. Fünf Komponenten aus fünf interaktiven Arten wurden deshalb je Basis als Baustein mit Eigenschaften neu gebaut:

- `fink-input-text` — Pflichtfeld mit Hinweis, Fehlermeldung und Ereignissen (Art: einfache Bedien- und Formularelemente).
- `fink-dialog` — modaler Dialog mit Fokusfalle, Escape und Zurücksetzen des Fokus (Art: Überlagerungen).
- `fink-tabs` — Reiter mit Pfeiltasten-Führung und deaktiviertem Eintrag (Art: Navigation und Aufklapp-Struktur).
- `fink-table-stateful` — sortierbare Tabelle mit drei Sortierzuständen (Art: Datensammlungen und Tabellen).
- `fink-calendar` — Monatskalender mit Markierungen, gesperrten Tagen und Grenzen (Art: Datumswahl).

Die Spielregeln: Die Vorgabe ist das Verhalten der Fink-Komponente. Alle Nachbauten übernehmen dieselben deutschen Texte und dieselbe Tastaturbedienung und stehen in den Fink-Tokens. Gezählt wird der Baustein (Logik, Gestaltung, interne Bedienwörter), nicht die anwendende Seite und keine Tests; der Code wird erst nach einheitlicher Formatierung gezählt, und der Fink-Code am selben Tag wie die geladenen Pakete (v0.12.0).

**Versionen:** Alle Basen laufen in ihrer neuesten Fassung vom 2026-12-31: Fink 0.12.0, React Aria 1.23.0, Lion 0.29.1, Ark UI 5.40.3, Base UI 1.10.0 (Paket @base-ui/react), dazu React 19.3.1. Alle KoliBri-Seiten, auch Fink 0.12.0, laufen mit KoliBri 5.1.0-rc.2. Fink registriert nur das eigene Theme; gemessen wird also mit genau einem Theme.

Geprüft wird je Komponente derselbe Satz von Verhaltensprüfungen — Aufbau, Tastatur, Auswahl und Meldungen — plus vier allgemeine Prüfungen: axe-core (WCAG 2.2 AA, EN 301 549, Best Practices), deutsche Texte, Reflow bei 320 Pixeln und keine Konsolenfehler. Die Prüfungen laufen dreimal ohne Wiederholungen; „bestanden“ heißt dreimal bestanden, sonst steht die Prüfung als schwankend oder fehlgeschlagen im Protokoll. Ausnahmen tragen einen Grund: „Baustein fehlt“ (die Basis hat nichts dafür), „Prüfstandsgrenze“ (der Prüfstand kann es nicht messen) oder „Abweichung“ (der Nachbau erfüllt die Vorgabe nicht; die Prüfung läuft und muss scheitern).

**Offen benannt:** Die Vorgabe ist KoliBris Verhalten, also besteht KoliBri seine eigenen Verhaltensprüfungen zwangsläufig. Unabhängig von KoliBri sind nur axe-core, Reflow, Konsolenfehler und die Fokusanzeige im Hochkontrastmodus. Die Nachbauten bilden nur den geprüften Ausschnitt nach — die Tabelle etwa ohne Blättern, Auswahl und Spalteneinstellungen —, was die Headless-Werte eher drückt. Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams; jede Aussage zugunsten von KoliBri ist deshalb an Rohdaten des Experiments belegt.

## Die Basen im Vergleich

Fünf Basen, dieselbe Aufgabe: das Verhalten von fünf Fink-Komponenten als Baustein mit Eigenschaften bereitstellen. Diese Tabelle zeigt, was jede Basis schon liefert, bevor der erste Baustein gebaut wird — die Messabschnitte darunter zeigen, was der Bau dann kostet.

| Mitgebracht von der Basis                             | KoliBri                                                                          | React Aria                                                                    | Lion                                                                 | Ark UI                                                                                       | Base UI                                                                           |
| ----------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Version (Messstand)                                   | Fink 0.12.0 (KoliBri 5.1.0-rc.2)                                                 | React Aria 1.23.0                                                             | Lion 0.29.1                                                          | Ark UI 5.40.3                                                                                | Base UI 1.10.0                                                                    |
| Verhalten und Logik                                   | Semantik und Verhalten in 50 von 97 Bausteinen, darunter die sortierbare Tabelle | tief, zum Beispiel Datum mit Zeitzonen, Tabelle, Drag & Drop, Virtualisierung | Formulare, Kalender und Datumswahl, Overlays, Combobox, Datei-Upload | breit, zum Beispiel Datum, Tag-Eingabe, Datei-Upload, Tour, Splitter, PIN-Eingabe, Karussell | Grundbausteine samt Combobox und Einmalcode-Feld, keine Datumswahl, keine Tabelle |
| Gestaltung, Layout, Hochkontrastmodus                 | Theme mit komplettem Layout, Hochkontrastmodus in jeder Komponente               | nichts — das Design System baut und prüft es selbst                           | nichts — das Design System baut und prüft es selbst                  | nichts — das Design System baut und prüft es selbst                                          | nichts — das Design System baut und prüft es selbst                               |
| Anzeige-Bausteine (Alert, Badge, Card und 12 weitere) | 15 von 15, gestaltet                                                             | Verhalten für Meter, Fortschritt, Toolbar, Überschrift; ungestaltet           | Icon und Fortschritt; ungestaltet                                    | Avatar und Fortschritt; ungestaltet                                                          | Avatar, Meter, Fortschritt, Toolbar; ungestaltet                                  |
| Übersetzungen                                         | integriert, erweiterbar                                                          | über 30 Sprachen                                                              | 16 Sprachen, vom Träger gepflegt                                     | englische Standardtexte, je Komponente überschreibbar                                        | nicht enthalten, Texte über Eigenschaften                                         |
| Frameworks                                            | Angular, Vue, React, reines HTML (Web Components)                                | React                                                                         | Angular, Vue, React, reines HTML (Web Components, Lit)               | React, Vue, Solid, Svelte                                                                    | React                                                                             |
| Gemeinde (GitHub-Sterne)                              | 296 (ITZBund)                                                                    | 16.185 (Adobe)                                                                | 1.983 (ING)                                                          | 5.523 (Chakra-Team)                                                                          | 11.790 (MUI-Umfeld)                                                               |

Sterne: GitHub, Stand 2026-12-31 (KoliBri: public-ui/kolibri, React Aria: adobe/react-spectrum). Base UI 1.10.0 ist auf Kalender und Tabelle geprüft: Beides fehlt. Weitere Headless-Bibliotheken (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) sind als Kandidaten geprüft, aber nicht gemessen; die Auswahl ist im Experiment dokumentiert (VARIANTEN-AUSWAHL.md).

## Schritt 1 · Aufwand: eigener Code je Baustein

**Was wäre, wenn Fink mit alternativen Headless-Bibliotheken umgesetzt worden wäre?** Genau das misst der Rest dieser Seite: Jede Spalte ist Fink auf dieser Basis — die KoliBri-Spalte ist die Realität (Fink 0.12.0), die anderen vier Spalten sind die Nachbauten mit denselben fünf Komponenten, derselben Vorgabe und denselben Prüfungen.

| Komponente                              | KoliBri                       | React Aria | Lion | Ark UI | Base UI |
| --------------------------------------- | ----------------------------- | ---------- | ---- | ------ | ------- |
| Pflichtfeld                             | 0                             | 86         | 88   | 78     | 78      |
| Modaler Dialog                          | 0                             | 37         | 50   | 46     | 48      |
| Tabs                                    | 0                             | 77         | 96   | 78     | 78      |
| Sortierbare Tabelle                     | 0                             | 102        | 131  | 132    | 132     |
| Monatskalender                          | 338                           | 205        | 195  | 228    | –       |
| Tag-Eingabe und Datei-Upload (zusammen) | 655 (583 bei gleichem Umfang) | 458        | 477  | –      | –       |

**Warum braucht Fink bei Tag-Eingabe und Datei-Upload mehr Zeilen?** Gezählt sind 655 Zeilen, davon gehen 72 über die gemeinsame Vorgabe hinaus: Sprachwechsel zur Laufzeit (20), ein Chip, der auch als umschaltbarer Filter mit Anzahl und Icons dient (24), und Farbhelfer, die andere Fink-Komponenten nutzen (25). Bei gleichem Umfang bleiben 583 gegen 458 (React Aria) und 477 (Lion). Den Rest erklären zwei Dinge: 28 Zeilen Farbauflösung, weil kol-badge nur Hex-Werte annimmt und keine Farben aus dem Theme (K9), und die Drop-Zone mit Dateiliste, die KoliBri nicht hat — kol-input-file ist nur das Dateifeld, während React Aria (DropZone, FileTrigger) und Lion (lion-input-file) beides mitbringen (K4).

Zeilen ohne Tests, ohne Leerzeilen und Kommentare, erst nach einheitlicher Formatierung gezählt. Die KoliBri-Spalte zählt bei den vier 1:1-Bausteinen 0 (die Basis liefert sie, registriert unter dem Fink-Präfix) und beim Kalender die eigenen Quellen samt deutscher Texte und des ganzen Helfers utils/shared.ts (338); die Hochrechnung verteilt den Helfer nach tatsächlichen Importen und zählt deshalb weniger. Ganz ohne Gestaltung ist die KoliBri-Spalte nicht: Fink legt 192 Zeilen Theme-Overrides über das Default-Theme von KoliBri (14 Theme-Einträge); sie stehen in Schritt 5. Tag-Eingabe und Datei-Upload sind eine zusätzliche Prüfseite, nur auf KoliBri, React Aria und Lion gebaut; die KoliBri-Spalte zählt dort Tag-Eingabe, Chip, Datei-Upload und die genutzten Helfer samt Texten. Kein Baustein: Base UI liefert keine Datumswahl; ein Nachbau wäre eine Neuentwicklung und kein Messwert.

## Schritt 2 · Prüfungen (drei Läufe ohne Wiederholungen)

| Variante   | bestanden (3/3) | Abweichung | schwankend | fehlgeschlagen | Baustein fehlt | Prüfstandsgrenze |
| ---------- | --------------- | ---------- | ---------- | -------------- | -------------- | ---------------- |
| KoliBri    | 53              | 0          | 0          | 0              | 0              | 0                |
| React Aria | 53              | 0          | 0          | 0              | 0              | 0                |
| Lion       | 53              | 0          | 0          | 0              | 0              | 0                |
| Ark UI     | 53              | 0          | 0          | 0              | 0              | 0                |
| Base UI    | 39              | 0          | 0          | 0              | 14             | 0                |

- Die Headless-Basen bestehen jede laufende Prüfung in allen drei Läufen; zusammen 251 von 251, dazu 14 Prüfungen ohne Baustein. Kein Ergebnis schwankt zwischen den Läufen.
- Base UI liefert keinen Kalender: Die 14 Kalender-Prüfungen laufen für diese Basis nicht (Baustein fehlt), sie zählen weder als bestanden noch als Fehler.
- KoliBri besteht 53 von 53. Die bis 5.0.0 stabil gescheiterte Prüfung, der Fokus auf dem gewählten Reiter im Hochkontrastmodus, besteht seit 5.1.0-rc.1 in allen drei Läufen.
- Die bestandenen Prüfungen belegen keinen Vorsprung von KoliBri: Die Vorgabe ist KoliBris eigenes Verhalten. Belegt ist, dass die Headless-Basen dieses Verhalten vollständig erreichen.
- Übergänge: axe prüft den eingeschwungenen Zustand. KoliBris Default-Theme blendet Hintergrund, Text und Rahmen über 0,5 s; der Prüfstand wartet deshalb vor jeder axe-Prüfung 600 ms, für alle Basen gleich. Der Übergang steht als Hebel K5 im Optimierungsplan.

### Was die Prüfungen zur Barrierefreiheit bedeuten

Gemessen wird gegen eine Kette von Regelwerken: WCAG 2.2 AA ist der internationale Standard des W3C; EN 301 549 ist die europäische Norm für digitale Barrierefreiheit und übernimmt die WCAG-Kriterien; die BITV 2.0 macht sie für öffentliche Stellen in Deutschland verbindlich. Der Prüfstand folgt der Kette auf der Technikebene und prüft gegen die A- und AA-Kriterien von WCAG 2.0 und 2.1, die AA-Kriterien von WCAG 2.2, gegen EN 301 549 und die axe-Best-Practices (Tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, EN-301-549, best-practice). Die Verhaltensprüfungen verlangen dazu Rollen, verknüpfte Beschriftungen und Fehlermeldungen am fertigen Baustein.

- axe-core liest den gerenderten DOM und prüft ihn in allen relevanten Zuständen: geladen, nach der Interaktion, mit angezeigter Fehlermeldung. Regeln, die axe nicht abschließend beurteilen kann, zählen nicht als Fund; sie stehen als Hinweis im Protokoll.
- Die Tastatur-Prüfungen bedienen jeden Baustein mit echten Tastenbefehlen: Tab, Pfeiltasten, Enter, Escape, Pos1 und Ende, Bild auf und Bild ab. So ist belegt, dass der Baustein ohne Maus funktioniert.
- Die Fokus-Prüfung schaltet erzwungene Farben ein, den Modus, den Windows als Kontrastmodus anbietet, und vergleicht Bildschirmausschnitte. Sie belegt, dass eine Fokusanzeige erscheint; wie kontrastreich sie ausfällt, sagt sie nicht.
- Der Reflow prüft bei 320 Pixeln Fensterbreite, dass nichts seitlich scrollt (WCAG 1.4.10).

**Was „bestanden“ nicht beweist:** Automatisierbar ist nur ein Teil der WCAG-Kriterien. Ob ein Screenreader einen Baustein verständlich vorliest, ob die Bedienung mit Braillezeile oder Sprachsteuerung gelingt, erfasst der Prüfstand nicht; es gibt keine Prüfung mit Menschen, und alle Läufe laufen nur in Chromium. „Bestanden“ heißt darum genau dies: Dieser Prüfstand hat in drei Läufen nichts gefunden. Es ist kein Zertifikat. Für KoliBri steht daneben ein laufendes BITV-orientiertes Prüfverfahren des Trägers; React Aria gibt an, seine Komponenten mit Screenreadern zu testen. Beides ersetzt nicht die Prüfung der konkreten Anwendung.

## Schritt 3 · Auslieferung: was die Seite lädt

Gemessen wird die ganze Seite in Chromium, gzip, ohne Schriften. Jede Seite ist ein eigener Build, so wie eine Anwendung mit genau dieser Seite ausgeliefert würde; so lädt keine Seite Code mit, den nur eine andere braucht. Fink 0.12.0 registriert nur das Fink-Theme und wird über seinen React-Adapter eingebunden. Daneben steht KoliBri pur als Referenz: KoliBri 5.1.0-rc.2 mit genau einem Theme (@public-ui/theme-default), denselben Tokens und derselben Methode — mit KoliBris React-Adapter plus Lazy-Loader, mit dem Adapter ohne Lazy-Loader (so sieht es KoliBris Anleitung für Adapter vor: register mit [] statt des Loaders) und als reine Web Components, ohne Fink. Die volle Seite enthält die vier Bausteine, die alle Basen und KoliBri haben; der Kalender steht in einer eigenen Zeile, weil weder KoliBri noch Base UI einen haben.

| Seite                                        | Fink 0.12.0 (React-Adapter) | KoliBri pur, React-Adapter | KoliBri pur, React-Adapter ohne Lazy-Loader | KoliBri pur, Web Components | React Aria | Lion  | Ark UI | Base UI |
| -------------------------------------------- | --------------------------- | -------------------------- | ------------------------------------------- | --------------------------- | ---------- | ----- | ------ | ------- |
| Leere Seite (Grundlast)                      | 182 KB                      | 158 KB                     | 132 KB                                      | 93 KB                       | 69 KB      | 7 KB  | 68 KB  | 68 KB   |
| Pflichtfeld                                  | 234 KB                      | 268 KB                     | 194 KB                                      | 142 KB                      | 79 KB      | 30 KB | 73 KB  | 76 KB   |
| Modaler Dialog                               | 225 KB                      | 253 KB                     | 188 KB                                      | 133 KB                      | 89 KB      | 18 KB | 89 KB  | 87 KB   |
| Tabs                                         | 214 KB                      | 238 KB                     | 183 KB                                      | 124 KB                      | 99 KB      | 10 KB | 81 KB  | 79 KB   |
| Sortierbare Tabelle                          | 256 KB                      | 318 KB                     | 224 KB                                      | 163 KB                      | 125 KB     | 9 KB  | 70 KB  | 69 KB   |
| Monatskalender                               | 218 KB                      | –                          | –                                           | –                           | 105 KB     | 25 KB | 112 KB | –       |
| Volle Seite (die vier gemeinsamen Bausteine) | 287 KB                      | 361 KB                     | 239 KB                                      | 191 KB                      | 139 KB     | 43 KB | 97 KB  | 100 KB  |

Die Fink-Seiten laden zusätzlich Schriften (bis 72 KB). Alle React-Seiten — Fink, KoliBri mit Adapter, React Aria, Ark UI, Base UI — tragen die React-Laufzeit, KoliBri als Web Components und Lion keine. Das Default-Theme von KoliBri wiegt allein 61 KB gzip, 66 % der leeren Web-Components-Seite. Lions Bibliothek lädt erst mit dem ersten Baustein.

### Was die Bausteine selbst kosten

Die Grundlast zahlt jede Seite einmal. Was darüber hinaus dazukommt, zeigt der Zuwachs gegenüber der leeren Seite: für einen einzelnen Baustein (kleinster bis größter der vier) und für die volle Seite mit allen vier.

| Basis                                       | Grundlast (leere Seite) | + ein Baustein | + alle vier Bausteine |
| ------------------------------------------- | ----------------------- | -------------- | --------------------- |
| Fink 0.12.0 (React-Adapter)                 | 182 KB                  | +32 – 74 KB    | +105 KB               |
| KoliBri pur, React-Adapter                  | 158 KB                  | +80 – 160 KB   | +203 KB               |
| KoliBri pur, React-Adapter ohne Lazy-Loader | 132 KB                  | +51 – 92 KB    | +107 KB               |
| KoliBri pur, Web Components                 | 93 KB                   | +31 – 70 KB    | +98 KB                |
| React Aria                                  | 69 KB                   | +10 – 56 KB    | +70 KB                |
| Lion                                        | 7 KB                    | +2 – 23 KB     | +36 KB                |
| Ark UI                                      | 68 KB                   | +2 – 21 KB     | +29 KB                |
| Base UI                                     | 68 KB                   | +1 – 19 KB     | +32 KB                |

Wie groß wäre eine Seite mit allen 97 Komponenten? Eine solche Seite gibt es nicht; jede Seite lädt nur, was sie zeigt. Hochrechnen lässt sich deshalb nur der Zuwachs je Baustein, und der ist bei KoliBri nicht kleiner als bei den Headless-Basen: Mehr Bausteine auf einer Seite schließen den Abstand nicht. Bei KoliBri steckt die Gestaltung aller Komponenten schon im Theme und damit in der Grundlast; auf den Headless-Basen bringt jeder Baustein sein CSS selbst mit, es ist im Zuwachs enthalten.

### Woher der Abstand kommt

- KoliBri selbst: Als Web Components lädt die volle Seite 191 KB gegen 43 KB bis 139 KB auf den Headless-Basen. Den größten Teil der Grundlast trägt das Theme.
- Der React-Weg: KoliBri mit React-Adapter lädt 170 KB mehr als die Web Components. 122 KB davon entstehen, weil KoliBri zweimal ankommt: Der Lazy-Loader lädt die Komponenten, und der Adapter importiert sie ein zweites Mal aus dem Custom-Elements-Build. Ohne Lazy-Loader, wie es KoliBris Anleitung für Adapter vorsieht, lädt dieselbe Seite 239 KB. Der Rest (48 KB) ist vor allem die React-Laufzeit, die die Headless-Basen für React ebenso tragen.
- Die Fink-Schicht: Fink 0.12.0 lädt 50 KB (leer) und 48 KB (volle Seite) mehr als KoliBri pur mit einmal geladenem KoliBri (React-Adapter ohne Lazy-Loader) — Fink-Theme mit Tokens und Overrides, Theme-Verwaltung und Fink-Adapter. KoliBri selbst kommt dabei nur einmal an: Die Fink-React-Komponenten sind native Wrapper auf die fink-*-Tags statt Re-Exporte aus dem Custom-Elements-Build.

### Was ein einzelner Import aus dem React-Adapter lädt

@public-ui/components und @fink-ui/components erklären Seiteneffekte nur für Loader, Einstiegsmodule und globales CSS. Der Bundler darf deshalb Komponentenmodule verwerfen, die eine Seite nicht nutzt. Die Probe baut jeweils nur einen Import und zählt, was statisch mitkommt:

| Import                                                         | geladen (gzip) | Komponentenklassen |
| -------------------------------------------------------------- | -------------- | ------------------ |
| `KolBadge aus '@public-ui/react'`                              | 58 KB          | 2                  |
| `FinkBadge aus '@fink-ui/react'`                               | 21 KB          | 0                  |
| `kol-badge direkt aus '@public-ui/components/dist/components'` | 38 KB          | 2                  |

Die Vue- und Angular-Adapter sind gleich gebaut, aber nicht gemessen.

## Schritt 4 · Hochrechnung auf die Gesamtbibliothek (97 Komponenten)

Je Art der Mittelwert der Stichprobe (auf ganze Zeilen gerundet) mal die Zahl der Komponenten der Art. Die Spalte „KoliBri (echt gezählt)“ ist keine Schätzung: Jede der 47 eigenen Fink-Komponenten wurde einzeln gezählt (Tag v0.12.0, ohne Tests), gemeinsame Helfer und deutsche Texte nach tatsächlichen Importen verteilt — sie steht als Gegenprobe zu den Schätzungen der anderen Spalten. „≥“ heißt: Es gibt offene Posten — Arten, für die diese Basis keinen Messwert hat. Nichts wird auf 0 oder pauschal weitergerechnet, was nicht gemessen wurde.

| Art                                   | Komponenten | davon 1:1 von KoliBri | KoliBri (echt gezählt) | React Aria  | Lion        | Ark UI      | Base UI     |
| ------------------------------------- | ----------- | --------------------- | ---------------------- | ----------- | ----------- | ----------- | ----------- |
| Einfache Bedien- und Formularelemente | 18          | 14                    | 543                    | 1.548       | 1.584       | 1.404       | 1.404       |
| Zusammengesetzte Eingaben             | 10          | 4                     | 1.252                  | 2.290       | 2.390       | offen       | offen       |
| Überlagerungen                        | 9           | 5                     | 903                    | 333         | 450         | 414         | 432         |
| Navigation und Aufklapp-Struktur      | 12          | 9                     | 555                    | 924         | 1.152       | 936         | 936         |
| Datensammlungen und Tabellen          | 9           | 2                     | 1.656                  | 918         | 1.179       | 1.188       | 1.188       |
| Datumswahl                            | 2           | 1                     | 330                    | 410         | 390         | 456         | offen       |
| Anzeige, Status und Layout            | 37          | 15                    | 3.349                  | offen       | offen       | offen       | offen       |
| **Summe**                             | 97          | 50                    | **8.588**              | ≥ 6.423 (1) | ≥ 7.145 (1) | ≥ 4.398 (2) | ≥ 3.960 (3) |

So ist die Tabelle zu lesen: Die Spalten messen Verschiedenes. Die KoliBri-Spalte zählt nur Finks eigenen Code — die 1:1-Bausteine kommen von KoliBri und kosten 0. Die Headless-Spalten rechnen den Nachbau aller Komponenten der Art hoch, denn dort liefert die Basis nichts vor. Beispiel „Überlagerungen“: KoliBris 903 Zeilen sind die vier eigenen Komponenten (Consent-Banner, Menü, Popconfirm, Tour); React Aria 333 Zeilen sind der Dialog-Nachbau mal 9. Damit kosten auf der Headless-Seite auch Tour und Menü nur so viel wie ein Dialog — genau diesen Einwand prüft Schritt 5 mit drei Modellen.

**Brauchen die anderen weniger Code als der KoliBri-Weg?** Nur die Summenzeile sieht so aus, und sie ist eine Untergrenze: Ark UI und Base UI wirken niedrig, weil die größten Arten offen sind. Fair vergleichbar sind nur die Arten, die jede Basis belegt hat — und dort liegt jede Headless-Basis über dem KoliBri-Weg:

- **React Aria**: 6.423 Zeilen auf denselben 60 Komponenten — der KoliBri-Weg 5.239.
- **Lion**: 7.145 Zeilen auf denselben 60 Komponenten — der KoliBri-Weg 5.239.
- **Ark UI**: 4.398 Zeilen auf denselben 50 Komponenten — der KoliBri-Weg 3.987.
- **Base UI**: 3.960 Zeilen auf denselben 48 Komponenten — der KoliBri-Weg 3.657.

Der einzige direkt gemessene Fall mit weniger Code auf einer alternativen Basis ist der Kalender: 195 bis 228 Zeilen auf React Aria, Lion und Ark UI gegen 338 auf KoliBri, weil diese Basen die Kalender-Logik mitliefern. Bei den anderen vier Bausteinen liefert KoliBri den Baustein selbst; der alternative Weg kostet dort 37 bis 132 Zeilen, wo der KoliBri-Weg bei 0 liegt.

React Aria: Anzeige, Status und Layout (37). Lion: Anzeige, Status und Layout (37). Ark UI: Zusammengesetzte Eingaben (10); Anzeige, Status und Layout (37). Base UI: Zusammengesetzte Eingaben (10); Datumswahl (2); Anzeige, Status und Layout (37). Offen heißt vor allem: Gestaltete Anzeige-, Status- und Layout-Bausteine (37 Komponenten) liefert keine Headless-Basis — Alert, Badge, Card & Co. müssten dort selbst gebaut werden; für einige der 15 übernommenen (Meter, Fortschritt, Avatar, Toolbar) gibt es ungestaltetes Verhalten.

## Schritt 5 · Gesamtbild: eigener Code in drei Modellen

Die Hochrechnung lässt die größten Arten offen. Diese Rechnung vervollständigt sie: offene Zusammengesetzte Eingaben wie auf React Aria und Lion, offene Datumswahl wie der Eigenbau auf KoliBri, die 22 eigenen Anzeige-Bausteine wie auf KoliBri gezählt. Die Basis-Bibliothek selbst ist nicht eingerechnet. Modell A ist das Modell des Berichts: die 15 übernommenen Anzeige-Bausteine zum Mittel der eigenen (2.283 Zeilen).

| Basis      | Verhaltensarten | Anzeige-Schicht | Gesamt (Modell A) |
| ---------- | --------------- | --------------- | ----------------- |
| KoliBri    | 5.239           | 3.349           | **8.588**         |
| React Aria | 6.423           | 5.632           | **12.055**        |
| Lion       | 7.145           | 5.632           | **12.777**        |
| Ark UI     | 6.738           | 5.632           | **12.370**        |
| Base UI    | 6.630           | 5.632           | **12.262**        |

### Sensitivität: drei Modelle

Modell A hat eine Schwäche: Es rechnet die eigenen Fink-Komponenten auf der Headless-Seite zum Preis eines einfachen Vertreters (Tour zum Preis eines Dialogs, Transfer-Liste zum Preis einer Tabelle). Modell B rechnet einheitlich — eigene Komponenten kosten auf jeder Basis so viel wie auf KoliBri. Modell C ist Headless-freundlich — die 15 übernommenen Anzeige-Bausteine kosten nur so viel wie ein Pflichtfeld.

| Basis      | Modell A (Bericht) | Modell B (einheitlich) | Modell C (Headless-freundlich) |
| ---------- | ------------------ | ---------------------- | ------------------------------ |
| KoliBri    | 8.588              | 8.588                  | 8.588 (8.780 mit Overrides)    |
| React Aria | 12.055             | 14.275                 | 11.062                         |
| Lion       | 12.777             | 14.677                 | 11.814                         |
| Ark UI     | 12.370             | 14.373                 | 11.257                         |
| Base UI    | 12.262             | 14.257                 | 11.149                         |

Mehraufwand der Headless-Basen: Modell A 3.467 bis 4.189 Zeilen; über alle Modelle 2.282 bis 6.089 Zeilen (Untergrenze mit den 192 Zeilen Fink-Overrides auf der KoliBri-Seite). Gegen Modell B spricht, dass Ark UI viele Fink-Eigenkomponenten fertig mitbringt (Tour, Stepper, Inhaltsverzeichnis, Karussell, Bewertung, PIN- und Tag-Eingabe, Datei-Upload, Segment-Auswahl, Splitter); gegen Modell A, dass der Dialog der einfachste Vertreter seiner Art ist. Die Richtung ist in allen drei Modellen gleich.

**Ist KoliBri die bessere Basis für Fink?** Beim eigenen Code ja, in allen drei Modellen. Das gilt für Finks Anforderungsprofil — vier Framework-Welten, hoher Anspruch an Barrierefreiheit, ein breites gestaltetes Set. Für ein reines React-Produkt mit eigenem Design-Team ist das Urteil ausdrücklich nicht gefällt. Der Unterschied liegt darin, wer welche Arbeit übernimmt: KoliBri übernimmt Gestaltung und Barrierefreiheits-Ränder, die Headless-Basen die tiefere Widget-Logik.

## Schritt 6 · Pflegeanteil: wer die eigenen Zeilen dauerhaft verantwortet

Zeilen zählen misst nur den Bau. Jede eigene Zeile bleibt danach bei Fink: Sie muss dauerhaft gepflegt, bei jedem Update der Basis erneut geprüft, bei Fehlern selbst behoben und gegenüber den Nutzenden verantwortet werden — für Richtigkeit und für Barrierefreiheit. Dieser Pflegeanteil endet nicht mit der Auslieferung, und er wächst mit jedem eigenen Baustein.

| Dauerhafte Aufgabe                                   | KoliBri-Weg                                                                                                        | Headless-Weg (jede Basis)                                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| Eigener Code, dauerhaft zu pflegen (Modelle A bis C) | 8.588 Zeilen (8.780 mit Overrides)                                                                                 | 11.062 bis 14.677 Zeilen                                                                       |
| Was die Basis abnimmt                                | 50 Bausteine fertig samt Gestaltung; die 47 eigenen setzen sich zum großen Teil aus KoliBri-Bausteinen zusammen    | Verhalten für viele Bausteine; Gestaltung, Hochkontrastmodus und Texte in jedem Baustein eigen |
| Gestaltung und Hochkontrastmodus prüfen              | 192 Zeilen Overrides auf einem Theme, das KoliBri pflegt                                                           | vollständig eigen, in jedem Baustein                                                           |
| Barrierefreiheit verantworten                        | für die eigenen Bausteine; die übernommenen im Prüfverfahren des Trägers (läuft, Nachweis je Komponente steht aus) | für alle Bausteine                                                                             |
| Brüche der Basis nachziehen                          | ja, für die übernommenen Bausteine                                                                                 | ja — dazu die eigene Gestaltungsschicht, wenn sich Struktur oder Zustände der Basis ändern     |

Alle Zeilen ohne Tests: Gezählt sind nur die Quellen der Bausteine (Logik, Gestaltung, Helfer und deutsche Texte), ohne Leerzeilen und Kommentare. Die Headless-Bibliotheken pflegen ihr Verhalten selbst; was dort fehlt, ist die Schicht darüber, und die trägt Fink. Ein Pflegeaufwand in Personentagen ist nicht gemessen: Er hängt an Team, Prüftiefe und Update-Takt.

### Was KI daran ändert — und was nicht

- Bauen ist billig geworden: Alle Nachbauten dieses Experiments sind KI-gestützt entstanden, mit Fink als Vorlage. Zeilen zu schreiben ist kein Engpass mehr — der Zeilenvergleich unterschätzt deshalb eher, was den Unterschied ausmacht.
- Gewissheit entsteht dadurch nicht: Die Nachbauten haben bestanden, weil es eine geprüfte Vorlage gab, gegen die gemessen wurde. Ohne Vorlage muss ein Mensch festlegen, was richtig ist — fachlich, sprachlich und in der Bedienung.
- Automatische Prüfungen decken nur einen Teil ab: axe-core und Verhaltenstests finden technische Fehler. Ob ein Screenreader einen Ablauf verständlich ansagt, ob Fokus und Texte im echten Einsatz tragen, prüft ein Mensch — bei einer BITV-Prüfung gehören diese Prüfschritte dazu.
- Verantwortung lässt sich nicht abgeben: Für Barrierefreiheit, Sicherheit und Fehlerbehebung steht das Team gerade, das den Code ausliefert — egal, wer oder was ihn geschrieben hat.

**Wie viel Mensch einzuplanen ist:** Der menschliche Anteil hängt nicht an den getippten Zeilen, sondern an dem, was jemand fachlich vorgeben, durchsehen, mit Hilfsmitteln prüfen und freigeben muss — einmal beim Bau und wieder bei jedem Update der Basis. Auf dem KoliBri-Weg betrifft das vor allem die 47 eigenen Bausteine; die 50 übernommenen bringt KoliBri gestaltet und geprüft mit. Auf einer Headless-Basis betrifft es jeden der 97 Bausteine, auch wenn die Basis das Verhalten liefert, denn Gestaltung, Hochkontrastmodus und Ränder sind dort eigen. Freiheit bei DOM und Gestaltung ist auf den Headless-Basen echt; bezahlt wird sie mit dieser dauerhaften Verantwortung, nicht nur mit dem Schreiben.

## Schritt 7 · Tiefenblick: vier Features auf allen Basen

Zeilen messen Menge, nicht Mühe. Deshalb vier repräsentative Features im Detail: was jede Basis selbst liefert und welche Hürden der Nachbau tatsächlich nahm. Die Stolpersteine sind die echten aus dem Experiment.

### Datumswahl mit Markierungen, gesperrten Wochenenden und Grenzen

- KoliBri: liefert nichts; Fink baute die Monatsansicht komplett selbst (338 Zeilen) — der größte eigene Baustein der Stichprobe.
- React Aria: Logik fertig (Fokusführung, Sprachen, Grenzen). Hürden: Tastatur-Handler am Raster werden gefiltert — Pos1 und Ende mussten außerhalb abgefangen werden; Beschreibungen an Zellen ebenfalls, die Markierungserklärung braucht einen Umweg. 205 Zeilen.
- Lion: Kalender fertig inklusive deutscher Texte. Hürden: alles, was lion-calendar nicht vorsieht — Markierungen, Auswahl am Gitter, volle Tagesnamen — erfordert Nachbearbeitung im Schatten-DOM nach jedem Rendern. 195 Zeilen.
- Ark UI: Kalender fast fertig. Hürden: Kalenderdaten statt JavaScript-Datum (ohne die stürzt die Komponente ab), der Inhaltsbereich trägt die application-Rolle und braucht das Content-Element für die Fokusfalle, der Dokument-Fokus muss nach Pos1 und Ende manuell gesetzt werden. 228 Zeilen.
- Base UI: keine Datumswahl in 1.10.0 — die Monatsansicht wäre ein kompletter Eigenbau wie auf KoliBri.

### Modaler Dialog mit Fokusfalle und Escape

- KoliBri: fertig; der Baustein kommt mit 0 eigenen Zeilen aus.
- React Aria: Fokusführung fertig; der mitgelieferte Auslöser passte nicht in die Prüfseite und wurde umgangen. 37 Zeilen.
- Lion: Overlay-System fertig; der Dialog trägt seine Rolle am Host-Element (axe-Befund aria-allowed-role, im Nachbau behoben) und schließt über die Eigenschaft opened, nicht über eine Methode. 50 Zeilen.
- Ark UI: die Fokusfalle greift erst mit dem Content-Element; ohne es verliert der Dialog den Fokus nach draußen. 46 Zeilen.
- Base UI: Portal, Viewport und Backdrop sind selbst zu kombinieren — ohne sie fehlt die Positionierung. 48 Zeilen.

### Sortierbare Tabelle mit drei Sortierzuständen

- KoliBri: fertig (table-stateful), 0 eigene Zeilen — mit Blättern, Auswahl und Spalteneinstellungen, die der Nachbau nicht abbildet.
- React Aria: Sortierlogik fertig; die Tabelle ist ein Raster mit einem Tab-Stopp, die Kopfzellen werden mit Pfeiltasten erreicht. Alle neun Prüfungen bestehen, auch die Fokusanzeige im Hochkontrastmodus. 102 Zeilen.
- Lion: keine Tabelle — kompletter Eigenbau mit aria-sort und Sortier-Ereignis. 131 Zeilen.
- Ark UI: keine Tabelle — Eigenbau. 132 Zeilen.
- Base UI: keine Tabelle in 1.10.0 — Eigenbau. 132 Zeilen.

### Pflichtfeld mit Fehlermeldung als Alert

- KoliBri: fertig, 0 eigene Zeilen.
- React Aria: Validierung fertig; FieldError verkettet die Meldung, filtert aber die Rolle heraus — weil die Vorgabe eine alarmierende Meldung verlangt, ist sie ein eigenes alert-Element. 86 Zeilen.
- Lion: Validierung fertig; die Verkettung läuft über die eigene API (addToAriaDescribedBy), die Meldung liegt im Licht-DOM. 88 Zeilen.
- Ark UI: Field.ErrorText muss explizit die alert-Rolle bekommen. 78 Zeilen.
- Base UI: Description wird automatisch verknüpft, die Fehlermeldung über match — hier ist die Integration am glattesten. 78 Zeilen.

Das Muster über alle vier Features: Die Logik ist bei React Aria, Lion und Ark UI oft fertig — die Mühe steckt in den Rändern (Rollen, Verkettung, Fokusführung) und in der Gestaltung, und genau die liefert KoliBri in jeder Komponente mit. Ein Teil dieser Ränder ist allerdings Vorgabe von KoliBri (etwa die alarmierende Rolle), nicht Pflicht der WCAG.

## Stärken und Schwächen von KoliBri

Gegenüber den vier Headless-Basen, je mit Beleg aus der Messung:

### Das spricht für KoliBri

- Weniger eigener Code: 50 der 97 Bausteine kommen 1:1 von KoliBri; über alle Komponenten spart der KoliBri-Weg je nach Modell 2.300 bis 6.100 Zeilen.
- Weniger dauerhafte Verantwortung: Für 50 Bausteine pflegt KoliBri Code, Gestaltung und Barrierefreiheit vollständig, und die eigenen Fink-Bausteine bauen auf KoliBri-Bausteinen auf. Auf den Headless-Basen bleiben Gestaltung und Ränder in jedem Baustein bei Fink (Schritt 6).
- Gestaltung, Layout und Hochkontrastmodus sind fertig in jeder Komponente. Keine Headless-Basis liefert Gestaltung.
- Gestaltete Anzeige-Bausteine: Alert, Badge, Card und 12 weitere sind einfach da. Headless-Basen liefern für höchstens vier davon ungestaltetes Verhalten.
- Vier Framework-Welten mit einem gestalteten Set: Web Components laufen in Angular, Vue, React und reinem HTML. Lion ist ebenfalls framework-übergreifend (ohne Gestaltung), Ark UI deckt React, Vue, Solid und Svelte ab (ohne Angular); React Aria und Base UI binden an React.
- Tree-shakebar: Ein einzelner Import lädt 58 KB und 2 Komponentenklassen; ungenutzte Komponenten verwirft der Bundler.
- Zentral behoben, überall angekommen: Korrekturen an Semantik und Übersetzungen ziehen in alle Komponenten und in jedes darauf gebaute System.
- Öffentlicher Träger (ITZBund), EUPL-Lizenz, laufendes BITV-orientiertes Prüfverfahren.
- Feste innere Struktur als Strategie: Das Innere einer kol-Komponente ist nicht austauschbar. So setzt KoliBri Barrierefreiheit früh und verbindlich durch (Shift Left): Wer KoliBri einsetzt, kann Rollen, Verkettung und Tastaturführung nicht versehentlich brechen. KoliBri konzentriert sich deshalb auf Komponenten, deren barrierefreie Umsetzung sich so festlegen lässt. Der Preis: Gestaltungswünsche jenseits von Theme und Varianten lassen sich nicht im Inneren der Komponente lösen.

### Das spricht gegen KoliBri

- Lade-Größe: Mit genau einem Theme lädt die volle Seite 191 KB als Web Components, gegen 43 KB bis 139 KB auf den Headless-Basen. Die leere Seite trägt 93 KB, davon 61 KB Theme. Auch der Zuwachs je Baustein ist größer als auf den Headless-Basen.
- Keine Datumswahl: Der Kalender ist der größte eigene Fink-Baustein (338 Zeilen samt Texten und Helfer). Drei der vier Headless-Basen liefern die Logik dafür fertig; nur Base UI nicht.
- Schmaleres Set bei zusammengesetzten Eingaben: Ark UI bringt Tag-Eingabe, Einmalcode, Datei-Upload, Segment-Auswahl, Splitter, Stepper, Tour und Karussell fertig mit; auf KoliBri sind das Fink-Eigenbauten.
- Langsame Farbübergänge: Das Default-Theme blendet Hintergrund, Text und Rahmen gleichzeitig über 0,5 s; tauscht ein Zustand Vorder- und Hintergrund, kann der Kontrast im Übergang kurz einbrechen (K5).
- Kleinste Gemeinde im Vergleich: 296 GitHub-Sterne gegen 1.983 (Lion), 5.523 (Ark UI), 11.790 (Base UI) und 16.185 (React Aria); weniger Beispiele und community-gepflegte Lösungen.
- Prüfnachweis: Das BITV-orientierte Verfahren läuft, ein veröffentlichter Nachweis je Komponente fehlt; React Aria dokumentiert Screenreader-Tests je Komponente.

## Optimierungsplan

Die offenen Hebel, nach gemessener Wirkung sortiert und dem Ort zugeordnet, an dem sie zu beheben sind: F für Fink, K für KoliBri. KoliBri-Hebel werden nur in KoliBri behoben; die Spalte Issue verlinkt den Stand dort. „Gemessen“ heißt in diesem Messlauf belegt, „geschätzt“ aus Paketinhalten abgeleitet, „gefolgert“ aus Code oder Regeln abgeleitet.

| Prio | Adressat | Hebel                                                                                                                                                                                                                                   | Beleg und Wirkung                                                                                                                                                                                                                                                                                                                                                             | Status                               | Issue                          |
| ---- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ------------------------------ |
| F1   | Fink     | Die Fink-Schicht über KoliBri verschlanken: die Theme-Verwaltung nur laden, wenn eine Seite Themes wechselt, und die kleinen Zusatzmodule der Registrierung prüfen.                                                                     | Fink lädt 50 KB mehr als KoliBri pur mit einmal geladenem KoliBri (volle Seite: 48 KB). Größter Posten der leeren Seite ist die Theme-Verwaltung (theme-store, 23 KB); der Rest verteilt sich auf kleine Module wie i18n, bem-registry, prop.validators und devtools, keines über 5 KB. Das Stylesheet der Seite wiegt 2 KB.                                                  | gemessen                             | –                              |
| K1   | KoliBri  | Theme-Stile je Komponente nachladen statt das ganze Theme beim Registrieren.                                                                                                                                                            | Das Default-Theme wiegt allein 61 KB gzip und lädt vollständig mit der leeren Seite — 66 % der 93 KB von KoliBri pur. Nachladen beschränkt das auf die genutzten Bausteine.                                                                                                                                                                                                   | gemessen (Theme), Wirkung geschätzt  | #11956                         |
| K2   | KoliBri  | Datumswahl als Kernbaustein: Kalender-Raster mit Markierungen, Sperrtagen und Grenzen in kol-input-date.                                                                                                                                | Größter Eigenbaustein von Fink (338 Zeilen); React Aria, Lion und Ark UI liefern die Logik (195 bis 228 Zeilen Nachbau).                                                                                                                                                                                                                                                      | gemessen                             | #11957                         |
| K3   | KoliBri  | Bedien-Bausteine aufnehmen, die Ark UI fertig mitbringt: Tag-Eingabe, Einmalcode, Segment-Auswahl, Splitter, Stepper, Tour, Bewertung, Karussell.                                                                                       | Finks zusammengesetzte Eingaben kosten 1.252 eigene Zeilen in sechs Komponenten. Für Einmalcode, Segment-Auswahl, Bewertung und Splitter gibt es Issues; Tag-Eingabe, Stepper, Tour und Karussell haben keins.                                                                                                                                                                | gemessen (Zeilen)                    | #11658, #11659, #11661, #11662 |
| K4   | KoliBri  | kol-input-file um eine Dateiliste mit Entfernen je Datei und eine Größenbegrenzung ergänzen; Drag & Drop hat KoliBri schon.                                                                                                             | Finks Datei-Upload legt 156 Zeilen Logik und 165 Zeilen CSS (Komponente und Theme) um fink-input-file; React Aria (DropZone, FileTrigger) und Lion (lion-input-file) bringen Drop-Zone und Dateiliste mit.                                                                                                                                                                    | gemessen                             | #11958                         |
| K5   | KoliBri  | Farbübergänge im Default-Theme entschärfen: color aus transition-property nehmen; Zustände, die Vorder- und Hintergrund tauschen, ohne oder mit höchstens 100 ms Übergang; bei prefers-reduced-motion: reduce überall transition: none. | 62 Regeln im Default-Theme setzen transition-property: background-color, color, border-color mit 0,5 s; prefers-reduced-motion greift im Theme an 2 Stellen (gemessen). Tauscht ein Zustand Vorder- und Hintergrundfarbe, laufen beide Farben gleichzeitig ineinander und können in der Mitte fast gleich hell sein (gefolgert); eingeschwungen ist der Kontrast einwandfrei. | gemessen (Regeln), Wirkung gefolgert | #11959                         |
| K6   | KoliBri  | Prüfnachweise veröffentlichen: Screenreader-Matrix je Komponente und Abschluss des BITV-orientierten Verfahrens.                                                                                                                        | Heute ist „geprüft“ ein laufendes Verfahren, kein Nachweis je Komponente; React Aria dokumentiert Tests mit Screenreadern.                                                                                                                                                                                                                                                    | Prozess                              | #11960                         |
| K7   | KoliBri  | Ökosystem stärken: Beispiele, Starter, Rezepte, Sichtbarkeit.                                                                                                                                                                           | 296 Sterne gegen 1.983 bis 16.185.                                                                                                                                                                                                                                                                                                                                            | Prozess                              | –                              |
| K8   | KoliBri  | Idee: Fokus- und Tastaturmuster (Fokusfalle, Roving Tabindex) als exportierte Helfer.                                                                                                                                                   | Nicht gemessen.                                                                                                                                                                                                                                                                                                                                                               | Idee                                 | #11961                         |
| K9   | KoliBri  | Badge-Farben aus dem Theme: kol-badge feste Farbkombinationen je Theme geben, wie es das Issue zur Trennung von Badge und Chip vorsieht.                                                                                                | kol-badge nimmt nur Hex-Werte oder Farbpaare an und setzt sie als Inline-Style; Theme-Farben und CSS-Variablen kommen nicht an. Fink löst seine Token-Farben deshalb zur Laufzeit auf (utils/resolve-color.ts, 56 Zeilen, genutzt von Chip, Avatar-Gruppe und Status), allein im Chip 28 Zeilen. Mit Varianten fällt das weg.                                                 | gemessen (Zeilen)                    | #10915                         |

**Erwartetes Bild:** Eine volle Fink-Seite lädt heute 287 KB. KoliBri pur lädt mit demselben React-Adapter 361 KB, ohne Lazy-Loader 239 KB, als Web Components 191 KB. F1 zielt auf den Abstand zwischen Fink und KoliBri pur, K1 auf das Theme, das jede KoliBri-Seite vorab lädt. Zum Vergleich: React Aria 139 KB, Ark UI 97 KB, Base UI 100 KB, Lion 43 KB.

## Gesamtfazit

Die Waage in einem Bild: KoliBri spart 2.300 bis 6.100 Zeilen eigenen Code und kostet dafür, mit einem Theme als Web Components gemessen, 52 bis 148 KB mehr auf einer vollen Seite und hat die kleinste Gemeinde; die feste innere Struktur ist gewollt, sie macht Barrierefreiheit verbindlich. Die Headless-Basen kaufen Lade-Größe, tiefere Widget-Logik und freies DOM mit dem Aufwand, Gestaltung, Hochkontrastmodus und Anzeige-Bausteine selbst zu bauen und auf Dauer zu pflegen und zu verantworten. Fink 0.12.0 lädt auf derselben Seite 287 KB; 48 KB davon entfallen auf die Fink-Schicht — der größte offene Hebel bei Fink selbst (F1).

Wie die Umsetzung auf den anderen Basen gewesen wäre: Auf React Aria am schnellsten bei Kalender und Tabelle, aber nur für React und ohne jede Gestaltung. Auf Ark UI mit den meisten fertigen Bausteinen für Finks Eigenkomponenten, aber ohne Tabelle und ohne Angular. Auf Lion framework-übergreifend und am leichtesten, aber ohne Tabelle und mit Nacharbeit im Schatten-DOM. Auf Base UI ohne Datumswahl und Tabelle. In jedem Fall wären Gestaltung, Hochkontrastmodus und die gestalteten Anzeige-Bausteine Eigenarbeit gewesen.

- Mehrere Frameworks, hoher Anspruch an Barrierefreiheit, breites gestaltetes Set: KoliBri. Es ist die einzige Basis im Vergleich, die Gestaltung, Hochkontrastmodus und Anzeige-Bausteine für alle vier Framework-Welten mitliefert.
- Ein React-Team mit Schwerpunkt Datum und Tabellen und eigenem Design-Team: React Aria. Die tiefste Logik; Gestaltung und alle Anzeige-Bausteine entstehen in Eigenregie.
- Breites Set für React, Vue, Solid oder Svelte: Ark UI. Tour, Splitter, PIN- und Tag-Eingabe inklusive, keine Tabelle.
- Web Components mit Formular-Fokus und kleiner Lade-Größe: Lion. Robust in allen Frameworks, schmaler im Set.
- Grundbausteine in React: Base UI. Datumswahl und Tabelle fehlen.
- Für Fink bleibt KoliBri die tragfähigere Basis. Der Preis ist die Lade-Größe; die größten offenen Hebel sind die Fink-Schicht (F1) und das Nachladen der Theme-Stile (K1).

Das verbreitete Kostenmodell, Headless spare je Baustein 15 bis 60 % gegenüber dem Eigenbau, ließ sich in der Stichprobe nicht bestätigen: Bei vier von fünf Bausteinen liegt der Nachbau-Aufwand auf Fink-Niveau oder darüber. Beträge aus solchen Modellen sind Obergrenzen, keine belegten Ersparnisse.

## Die Prüfstände selber ansehen

Alle fünf Basen liegen als startbare Seiten im Experiment (experiments/basis-vergleich). Jede Seite zeigt die Komponenten in den Fink-Tokens mit dem Ereignisprotokoll des Prüfstands. Die Referenzseiten von KoliBri pur liegen unter ein-theme/ (React-Adapter), ein-theme-ce/ (React-Adapter ohne Lazy-Loader) und ein-theme-wc/ (Web Components).

| Basis      | Alle Komponenten                  | Einzelne Komponente                       |
| ---------- | --------------------------------- | ----------------------------------------- |
| KoliBri    | `stichprobe/alle-fink.html`       | `stichprobe/<komponente>-fink.html`       |
| React Aria | `stichprobe/alle-react-aria.html` | `stichprobe/<komponente>-react-aria.html` |
| Lion       | `stichprobe/alle-lion.html`       | `stichprobe/<komponente>-lion.html`       |
| Ark UI     | `stichprobe/alle-ark.html`        | `stichprobe/<komponente>-ark.html`        |
| Base UI    | `stichprobe/alle-base-ui.html`    | `stichprobe/<komponente>-base-ui.html`    |

Starten (im Experiment-Ordner):

```bash
corepack pnpm@10.34.5 install
corepack pnpm@10.34.5 stichprobe:build
node node_modules/vite/bin/vite.js preview --config vite.stichprobe.config.ts --port 4319
```

Danach stehen die Seiten unter http://localhost:4319 bereit (zum Beispiel /stichprobe/alle-fink.html).

Die Seite der KoliBri-Variante zeigt die Fink-Komponenten, deshalb heißen die Dateien `alle-fink.html` und `stichprobe/<komponente>-fink.html`.

## Grenzen des Experiments

- Die Vorgabe ist KoliBris Verhalten; die Prüfungen belegen Gleichstand, keinen Vorsprung. Unabhängig von KoliBri sind nur axe-core, Reflow, Konsolenfehler und die Fokusanzeige im Hochkontrastmodus.
- Fünf von 97 Fink-Komponenten, je Art einer. Komplexe Nachbarn wie Baum, Combobox oder Datumsfeld mit Eingabe vertreten ihre Art noch dünn.
- Die Hochrechnung hängt am Modell: 2.300 bis 6.100 Zeilen Mehraufwand über drei Modelle. Offene Posten: Zusammengesetzte Eingaben (Ark UI, Base UI), Datumswahl (Base UI), gestaltete Anzeige-Bausteine (alle Headless-Basen).
- Die Referenz „KoliBri pur“ misst geladene Bytes und dass die Komponenten rendern; die Verhaltensprüfungen laufen auf den Fink-Seiten, nicht auf KoliBri pur.
- Der Vergleich misst vier Headless-Basen; Radix, Reka UI, Ariakit, Headless UI und Angular CDK sind als Kandidaten geprüft, aber nicht gemessen.
- Aufwand nur als Codezeilen, nicht als Arbeitszeit. Alle Varianten sind KI-gestützt entstanden, die Nachbauten mit Fink als Vorlage.
- Nur Chromium; keine Prüfung von Hand mit Screenreadern.
- Pflege, Updates und BITV-Prüfungen über Jahre sind nicht erfasst.
- Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams; jede Aussage zugunsten von KoliBri ist an Rohdaten des Experiments belegt.
- Nächster Schritt: TanStack Table als Spezialist für die Tabelle; Verhaltensprüfungen für KoliBri pur.

Quelle: experiments/basis-vergleich (STICHPROBE.md, results/), Messstand 2026-12-31, Fink-Quellen am Tag v0.12.0. Frühere Messstände und das Protokoll der Fachjury liegen zur Orientierung in berichte/headless-jury; sie sind nicht Teil dieses Berichts.
