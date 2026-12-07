# Review der Metrik durch eine Fachjury

## Aufbau

Die Stichprobe und ihre Metrik (eigener Code in Zeilen, geladene gzip-Bytes, bestandene Prüfungen) wurden
am 05.12.2026 einem Review unterzogen: vier unabhängige Rezensenten in den Rollen **Engineering-Managerin**,
**Staff-Frontend-Entwickler**, **Barrierefreiheits-Prüferin** und **Messdaten-Analytiker** haben Skripte,
Daten, Prüfstände und Reportseite geprüft — ohne Austausch untereinander, jeder mit dem Auftrag, die Metrik
zu kritisieren.

Offen ausgesprochen: Die Rezensenten sind KI-Reviewer mit zugewiesener Rolle, keine Menschen. Die Rollen
geben die Sichten eines realen Reviews wieder; verifiziert wurden alle Befunde nachfolgend von Hand am
Code und an den Daten.

**Urteil aller vier: „Nein, in der heutigen Form“** — die Messung ist brauchbar, die Darstellung und einige
Zählregeln nicht. Die Befunde im Einzelnen, mit Bewertung und Ergebnis:

## Befunde und Ergebnisse

| # | Befund | Bewertung | Ergebnis |
| --- | --- | --- | --- |
| 1 | Die Hochrechnung füllt Löcher pauschal: „ruhe“ erhält in allen Spalten den echten Fink-Wert, auch wo die Basis keinen Baustein liefert; fehlende Nachbauten erscheinen als 0. | Verifiziert: Base UI ohne Kalender erschien als 0 Zeilen / 0 KB. | **Behoben.** Löcher stehen als offene Posten (`≥`-Summen, offene Arten je Spalte benannt); fehlende Bausteine sind „–“, kein Messwert. |
| 2 | Die 15 von KoliBri übernommenen Anzeige-Bausteine sind für Headless-Basen kein Gratispaket — eine Basis ohne Komponenten müsste Alert, Badge, Card & Co. selbst bauen. | Verifiziert: die alte Regel „in jeder Variante derselbe Aufwand“ galt nur für die *eigenen* 22. | **Behoben.** Anzeige/Status/Layout ist in allen Headless-Spalten offener Posten; nur Fink zeigt den echten Wert als Gegenprobe. |
| 3 | Fink wurde im Arbeitsverzeichnis (develop, 0.1.6) gezählt, während die Seiten die npm-Pakete 0.1.1 laden — Messstand und Messung passten nicht zusammen. | Verifiziert: `git diff v0.1.1..develop` zeigt Unterschiede in gezählten Dateien. | **Behoben.** Der Fink-Code wird am Tag `v0.1.1` gezählt (gleiches Feld wie die Messung). |
| 4 | Die deutschen Texte gingen pauschal als „249 Zeilen“ in die Gegenprobe; die gemeinsamen Helfer (utils/) wurden pauschal nach Komponentenzahl verteilt. | Verifiziert: 249 war die Dateigröße, nicht der Anteil der betroffenen Komponenten. | **Behoben.** Texte werden aus `i18n/locales.ts` gezählt; Helfer und Texte werden nach tatsächlichen Importen verteilt. |
| 5 | `test.fixme` versteckt Baustellen: Ein nicht gebauter Nachbau läuft als „nicht simulierbar“ durch und unterscheidet sich nicht von einer echten Grenze des Prüfstands. | Verifiziert: der unfertige Ark-Kalender stand als fixme im Protokoll. | **Behoben.** Ausnahmen tragen einen Grund (`baustein-fehlt`, `pruefstand-grenze`, `abweichung`); Abweichungen laufen mit `test.fail` und müssen scheitern — ein Reparaturpull löst einen unerwarteten Erfolg aus, keine überholte Ausnahme bleibt stehen. |
| 6 | Prüfergebnisse wurden als eine Zahl je Variante berichtet (bestanden / fixme / fehlgeschlagen) aus einem Lauf mit Retries — Retries kaschieren Schwankungen. | Verifiziert. | **Behoben.** Drei Läufe ohne Retries; Kategorien: bestanden (3/3), abweichung, schwankend, fehlgeschlagen, Baustein fehlt, Prüfstandsgrenze. Schwankende Prüfungen zählen in der Hochrechnung nicht als erfüllt. |
| 7 | Die geladenen Bytes mischten Grundlast und Schriften: Die Fink-Seiten laden die Fink-Schriften, die Nachbauten nicht; die leere Seite fehlte in der Berichtstabelle. | Verifiziert: Fink-Schriftanteil ging in Komponenten-Differenzen ein. | **Behoben.** Grundlast wird je Variante ausgewiesen, Schriften separat; es gibt zusätzlich eine Seite mit allen fünf Komponenten (gemeinsame Chunks). |
| 8 | Gezählt wurde alles auf der Seite — inklusive Prüfstand-Verdrahtung, die in jeder Variante anders aussieht. | Verifiziert: die alten Nachbauten legten Logik in die Seite. | **Behoben.** Gezählte Einheit ist der **Baustein mit Eigenschaften** (Logik, Gestaltung, interne Bedienwörter); die Anwendung (Seite) übergibt Beschriftungen, Daten und Meldungen und bleibt ungezählt — symmetrisch zu Fink. |
| 9 | Die Zeilenzahl misst, wer wie formatiert hat: eine 257-Zeichen-Zeile zählt wie eine mit 20. | Verifiziert. | **Behoben.** Gezählt wird erst nach einheitlicher Formatierung (prettier, eine Konfiguration für alle Varianten, auch für die Fink-Quellen). |
| 10 | Reportseite /reuse/headless: veraltete Zahlen im Fließtext („drei Basen“, „17 Prüfungen“, KoliBri-Version, 46/49 statt 97), Zahlen von Hand kopiert, EN-Übersetzungen fehlten. | Verifiziert. | **Behoben.** Die Seite liest Zahlen aus den Ergebnisdateien; Formulierungen und Übersetzungen sind angeglichen (siehe Website-Commit). |

### Geprüft und nicht geändert

- **„Zeilenzahl misst kein gutes Engineering“** — richtig, und genau deshalb ist sie nur eine von drei
  Kennzahlen und wird als Aufwand, nicht als Qualität berichtet. Eine Metrik für Wartbarkeit war nicht
  Gegenstand der Messung.
- **„Fink erscheint bei 1:1-Komponenten mit 0 — das suggeriert Überlegenheit“** — die 0 ist der Befund
  (KoliBri liefert den Baustein), keine Wertung; die Reportseite nennt die Herkunft je Komponente.
- **„Byte-Vergleich über Versionen ist unfair“** — richtig; deshalb steht der Messstand (Fink 0.1.1 auf
  KoliBri 5.0.0-beta.3, React Aria 1.22.1, Lion 0.27.0, Ark UI 5.40.1, Base UI 1.0.0-rc.0) in der
  Reportseite, und der Vergleich wird je Stichproben-Stand wiederholt.
- **„Der Prüfstand sollte Verhalten und unabhängige Prüfungen trennen“** — umgesetzt in der Berichts-
  struktur: Verhaltensprüfungen je Komponente und die vier allgemeinen Prüfungen (axe, Texte, Reflow,
  Konsolenfehler) werden getrennt ausgewiesen; eine Trennung in eigenen Testdateien brächte keinen
  zusätzlichen Messwert.

## Was das Review nicht abdeckt

Die Hochrechnung bleibt eine Schätzung aus fünf Komponenten je Art. Die Bandbreite innerhalb einer Art ist
größer als die Zahl der Stichprobe es wünschen lässt; die offenen Posten (Zusammengesetzte Eingaben auf
Ark UI und Base UI, Datumswahl auf Base UI, Anzeige/Status/Layout auf allen Headless-Basen) sind im Bericht
benannt. Wer die Zahl zitiert, zitiert sie mit „mindestens“.
