<!-- Stand 2026-12-11. Erzeugt aus website/src/pages/ReuseHeadless.tsx (deutsche Fassung) mit `node scripts/headless-report.mjs`; der Report ist vorerst nicht auf der Website verlinkt. -->

# Headless-Vergleich

Welche Basis trägt ein Design System wie Fink? KoliBri wird gegen vier Headless-Bibliotheken gestellt — React Aria, Lion, Ark UI und Base UI, jede in ihrer neuesten Fassung. Fünf Komponenten aus fünf interaktiven Arten werden je Basis als Baustein mit denselben Eigenschaften nachgebaut, in denselben Fink-Tokens, mit demselben Prüfstand und drei Messläufen ohne Wiederholungen. Alle Zahlen stammen aus einem Messlauf vom 2026-12-11 mit Fink 0.1.12.

- **Stichprobe:** 5 Komponenten × 5 Basen

- **Stabil bestanden:** 251 von 251

- **Mehraufwand Headless (Zeilen):** 2.900 – 5.900

- **Mehr geladen, KoliBri mit einem Theme:** +54 – 150 KB

- **Messstand:** 2026-12-11

- Verhalten: Gleichstand — alle Basen bestehen die Prüfungen stabil (251 von 251, dazu 14 Kalender-Prüfungen ohne Baustein bei Base UI). Weil die Vorgabe KoliBris eigenes Verhalten ist, ist das kein Vorsprung für KoliBri.
- Code: Der KoliBri-Weg braucht für alle 97 Fink-Komponenten 2.900 bis 5.900 Zeilen weniger eigenen Code als jede Headless-Basis — robust in drei Rechenmodellen, der Betrag hängt am Modell. Der Grund ist nicht bessere Logik, sondern dass KoliBri Gestaltung, Hochkontrastmodus, Rollen und Verkettung in 50 Bausteinen mitbringt.
- Pflege: Jede eigene Zeile bleibt bei Fink — gepflegt, bei jedem Update geprüft, verantwortet. Für alle 97 Komponenten sind das auf KoliBri 7.542 Zeilen, auf den Headless-Basen 10.576 bis 13.463. Beide Wege nutzen ihre Basis: Viele eigene Fink-Bausteine setzen sich aus KoliBri-Bausteinen zusammen, und die Headless-Basen liefern Verhalten für viele Bausteine. Der Unterschied ist, was obendrauf eigen bleibt — auf den Headless-Basen Gestaltung, Hochkontrastmodus und Texte in jedem Baustein. KI macht das Schreiben billig, die Prüfung durch Menschen und die Verantwortung nicht.
- Lade-Größe: KoliBri ist schwerer. Volle Seite mit den vier gemeinsamen Bausteinen, KoliBri mit genau einem Theme als Web Components: 193 KB gegen 43 KB bis 139 KB auf den Headless-Basen. Fink 0.1.12 lädt auf derselben Seite 340 KB: KoliBri 193 KB, der React-Weg +44 KB und die Fink-Schicht +103 KB. Seit Fink 0.1.10 kommt KoliBri dabei nur noch einmal an; mit Fink 0.1.8 entfielen 127 KB auf den doppelten KoliBri-Build (F1, umgesetzt).
- Tree-Shaking greift: Ein einzelner Import aus KoliBris React-Adapter lädt 56 KB und 2 Komponentenklassen, nicht die ganze Bibliothek. Aus Finks React-Paket sind es 22 KB ohne Komponentenklasse: Finks native Wrapper rendern nur den fink-*-Tag, die Definition kommt über die Registrierung.

## Das Experiment

Die Frage dahinter: Das gängige Modell „Headless-Bibliothek für Verhalten, eigenes CSS für Gestaltung“ gilt als der schnellere Weg. Für ein Design System mit 97 Komponenten, mehreren Frameworks und hohem Anspruch an Barrierefreiheit stimmt das vielleicht nicht. Fünf Komponenten aus fünf interaktiven Arten wurden deshalb je Basis als Baustein mit Eigenschaften neu gebaut:

- `fink-input-text` — Pflichtfeld mit Hinweis, Fehlermeldung und Ereignissen (Art: einfache Bedien- und Formularelemente).
- `fink-dialog` — modaler Dialog mit Fokusfalle, Escape und Zurücksetzen des Fokus (Art: Überlagerungen).
- `fink-tabs` — Reiter mit Pfeiltasten-Führung und deaktiviertem Eintrag (Art: Navigation und Aufklapp-Struktur).
- `fink-table-stateful` — sortierbare Tabelle mit drei Sortierzuständen (Art: Datensammlungen und Tabellen).
- `fink-calendar` — Monatskalender mit Markierungen, gesperrten Tagen und Grenzen (Art: Datumswahl).

Die Spielregeln: Die Vorgabe ist das Verhalten der Fink-Komponente. Alle Nachbauten übernehmen dieselben deutschen Texte und dieselbe Tastaturbedienung und stehen in den Fink-Tokens. Gezählt wird der Baustein (Logik, Gestaltung, interne Bedienwörter), nicht die anwendende Seite und keine Tests; der Code wird erst nach einheitlicher Formatierung gezählt, und der Fink-Code am selben Tag wie die geladenen Pakete (v0.1.12).

**Versionen:** Alle Basen laufen in ihrer neuesten Fassung vom 2026-12-11: Fink 0.1.12, React Aria 1.23.0, Lion 0.28.1, Ark UI 5.40.3, Base UI 1.9.0 (Paket @base-ui/react), dazu React 19.3.1. Alle KoliBri-Seiten, auch Fink 0.1.12, laufen mit KoliBri 5.0.0-beta.7. Fink registriert nur das eigene Theme; gemessen wird also mit genau einem Theme.

Geprüft wird je Komponente derselbe Satz von Verhaltensprüfungen — Aufbau, Tastatur, Auswahl und Meldungen — plus vier allgemeine Prüfungen: axe-core (WCAG 2.2 AA, EN 301 549, Best Practices), deutsche Texte, Reflow bei 320 Pixeln und keine Konsolenfehler. Die Prüfungen laufen dreimal ohne Wiederholungen; „bestanden“ heißt dreimal bestanden, sonst steht die Prüfung als schwankend oder fehlgeschlagen im Protokoll. Ausnahmen tragen einen Grund: „Baustein fehlt“ (die Basis hat nichts dafür), „Prüfstandsgrenze“ (der Prüfstand kann es nicht messen) oder „Abweichung“ (der Nachbau erfüllt die Vorgabe nicht; die Prüfung läuft und muss scheitern).

**Offen benannt:** Die Vorgabe ist KoliBris Verhalten, also besteht KoliBri seine eigene Vorgabe zwangsläufig. Unabhängig von KoliBri sind nur axe-core, Reflow und Konsolenfehler. Die Nachbauten bilden nur den geprüften Ausschnitt nach — die Tabelle etwa ohne Blättern, Auswahl und Spalteneinstellungen —, was die Headless-Werte eher drückt. Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams; jede Aussage zugunsten von KoliBri ist deshalb an Rohdaten des Experiments belegt.

## Die Basen im Vergleich

Fünf Basen, dieselbe Aufgabe: das Verhalten von fünf Fink-Komponenten als Baustein mit Eigenschaften bereitstellen. Diese Tabelle zeigt, was jede Basis schon liefert, bevor der erste Baustein gebaut wird — die Messabschnitte darunter zeigen, was der Bau dann kostet.

| Mitgebracht von der Basis                             | KoliBri                                                                          | React Aria                                                                    | Lion                                                                 | Ark UI                                                                                       | Base UI                                                                           |
| ----------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Version (Messstand)                                   | Fink 0.1.12 (KoliBri 5.0.0-beta.7)                                               | React Aria 1.23.0                                                             | Lion 0.28.1                                                          | Ark UI 5.40.3                                                                                | Base UI 1.9.0                                                                     |
| Verhalten und Logik                                   | Semantik und Verhalten in 50 von 97 Bausteinen, darunter die sortierbare Tabelle | tief, zum Beispiel Datum mit Zeitzonen, Tabelle, Drag & Drop, Virtualisierung | Formulare, Kalender und Datumswahl, Overlays, Combobox, Datei-Upload | breit, zum Beispiel Datum, Tag-Eingabe, Datei-Upload, Tour, Splitter, PIN-Eingabe, Karussell | Grundbausteine samt Combobox und Einmalcode-Feld, keine Datumswahl, keine Tabelle |
| Gestaltung, Layout, Hochkontrastmodus                 | Theme mit komplettem Layout, Hochkontrastmodus in jeder Komponente               | nichts — das Design System baut und prüft es selbst                           | nichts — das Design System baut und prüft es selbst                  | nichts — das Design System baut und prüft es selbst                                          | nichts — das Design System baut und prüft es selbst                               |
| Anzeige-Bausteine (Alert, Badge, Card und 12 weitere) | 15 von 15, gestaltet                                                             | Verhalten für Meter, Fortschritt, Toolbar, Überschrift; ungestaltet           | Icon und Fortschritt; ungestaltet                                    | Avatar und Fortschritt; ungestaltet                                                          | Avatar, Meter, Fortschritt, Toolbar; ungestaltet                                  |
| Übersetzungen                                         | integriert, erweiterbar                                                          | über 30 Sprachen                                                              | 16 Sprachen, vom Träger gepflegt                                     | englische Standardtexte, je Komponente überschreibbar                                        | nicht enthalten, Texte über Eigenschaften                                         |
| Frameworks                                            | Angular, Vue, React, reines HTML (Web Components)                                | React                                                                         | Angular, Vue, React, reines HTML (Web Components, Lit)               | React, Vue, Solid, Svelte                                                                    | React                                                                             |
| Gemeinde (GitHub-Sterne)                              | 292 (ITZBund)                                                                    | 16.125 (Adobe)                                                                | 1.981 (ING)                                                          | 5.506 (Chakra-Team)                                                                          | 11.612 (MUI-Umfeld)                                                               |

Sterne: GitHub, Stand 2026-12-11 (KoliBri: public-ui/kolibri, React Aria: adobe/react-spectrum). Base UI 1.9.0 ist auf Kalender und Tabelle geprüft: Beides fehlt weiterhin. Weitere Headless-Bibliotheken (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) sind als Kandidaten geprüft, aber nicht gemessen; die Auswahl ist im Experiment dokumentiert (VARIANTEN-AUSWAHL.md).

## Schritt 1 · Aufwand: eigener Code je Baustein

**Was wäre, wenn Fink mit alternativen Headless-Bibliotheken umgesetzt worden wäre?** Genau das misst der Rest dieser Seite: Jede Spalte ist Fink auf dieser Basis — die KoliBri-Spalte ist die Realität (Fink 0.1.12), die anderen vier Spalten sind die Nachbauten mit denselben fünf Komponenten, derselben Vorgabe und denselben Prüfungen.

| Komponente                              | KoliBri                       | React Aria | Lion | Ark UI | Base UI |
| --------------------------------------- | ----------------------------- | ---------- | ---- | ------ | ------- |
| Pflichtfeld                             | 0                             | 86         | 88   | 78     | 78      |
| Modaler Dialog                          | 0                             | 37         | 50   | 46     | 48      |
| Tabs                                    | 0                             | 77         | 96   | 78     | 78      |
| Sortierbare Tabelle                     | 0                             | 102        | 131  | 132    | 132     |
| Monatskalender                          | 314                           | 205        | 195  | 228    | –       |
| Tag-Eingabe und Datei-Upload (zusammen) | 615 (546 bei gleichem Umfang) | 458        | 477  | –      | –       |

**Warum braucht Fink bei Tag-Eingabe und Datei-Upload mehr Zeilen?** Gezählt sind 615 Zeilen, davon gehen 69 über die gemeinsame Vorgabe hinaus: Sprachwechsel zur Laufzeit (20), ein Chip, der auch als umschaltbarer Filter mit Anzahl und Icons dient (24), und Farbhelfer, die andere Fink-Komponenten nutzen (25). Bei gleichem Umfang bleiben 546 gegen 458 (React Aria) und 477 (Lion). Den Rest erklären zwei Dinge: 28 Zeilen Farbauflösung, weil kol-badge nur Hex-Werte annimmt und keine Farben aus dem Theme (K9), und die Drop-Zone mit Dateiliste, die KoliBri nicht hat — kol-input-file ist nur das Dateifeld, während React Aria (DropZone, FileTrigger) und Lion (lion-input-file) beides mitbringen (K4).

Zeilen ohne Tests, ohne Leerzeilen und Kommentare, erst nach einheitlicher Formatierung gezählt. Die KoliBri-Spalte zählt bei den vier 1:1-Bausteinen 0 (die Basis liefert sie, registriert unter dem Fink-Präfix) und beim Kalender die eigenen Quellen samt deutscher Texte und des ganzen Helfers utils/shared.ts (314); die Hochrechnung verteilt den Helfer nach tatsächlichen Importen und zählt deshalb weniger. Ganz ohne Gestaltung ist die KoliBri-Spalte nicht: Fink legt 181 Zeilen Theme-Overrides über das Default-Theme von KoliBri (14 Theme-Einträge); sie stehen in Schritt 5. Tag-Eingabe und Datei-Upload sind eine zusätzliche Prüfseite, nur auf KoliBri, React Aria und Lion gebaut; die KoliBri-Spalte zählt dort Tag-Eingabe, Chip, Datei-Upload und die genutzten Helfer samt Texten. Kein Baustein: Base UI liefert keine Datumswahl; ein Nachbau wäre eine Neuentwicklung und kein Messwert.

## Schritt 2 · Prüfungen (drei Läufe ohne Wiederholungen)

| Variante   | bestanden (3/3) | Abweichung | schwankend | fehlgeschlagen | Baustein fehlt | Prüfstandsgrenze |
| ---------- | --------------- | ---------- | ---------- | -------------- | -------------- | ---------------- |
| KoliBri    | 53              | 0          | 0          | 0              | 0              | 0                |
| React Aria | 53              | 0          | 0          | 0              | 0              | 0                |
| Lion       | 53              | 0          | 0          | 0              | 0              | 0                |
| Ark UI     | 53              | 0          | 0          | 0              | 0              | 0                |
| Base UI    | 39              | 0          | 0          | 0              | 14             | 0                |

- Jede Basis besteht jede laufende Prüfung in allen drei Läufen; zusammen 251 von 251, dazu 14 Prüfungen ohne Baustein.
- Base UI liefert keinen Kalender: Die 14 Kalender-Prüfungen laufen für diese Basis nicht (Baustein fehlt), sie zählen weder als bestanden noch als Fehler.
- KoliBris 53 von 53 belegen keinen Vorsprung: Die Vorgabe ist KoliBris eigenes Verhalten. Belegt ist, dass die Headless-Basen dieses Verhalten vollständig erreichen.
- Übergänge: axe prüft den eingeschwungenen Zustand. Direkt nach einem Klick blendet KoliBris Default-Theme den Sekundärbutton 0,5 s lang über die Primärfarbe zurück; in diesem Zwischenzustand misst axe am Auslöser des Fink-Dialogs einen Kontrast von 1,2:1. Der Prüfstand wartet deshalb vor jeder axe-Prüfung 600 ms, für alle Basen gleich. Der Übergang steht als Hebel K5 im Optimierungsplan.

### Was die Prüfungen zur Barrierefreiheit bedeuten

Gemessen wird gegen eine Kette von Regelwerken: WCAG 2.2 AA ist der internationale Standard des W3C; EN 301 549 ist die europäische Norm für digitale Barrierefreiheit und übernimmt die WCAG-Kriterien; die BITV 2.0 macht sie für öffentliche Stellen in Deutschland verbindlich. Der Prüfstand folgt der Kette auf der Technikebene und prüft gegen die A- und AA-Kriterien von WCAG 2.0 und 2.1, die AA-Kriterien von WCAG 2.2, gegen EN 301 549 und die axe-Best-Practices (Tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, EN-301-549, best-practice). Die Verhaltensprüfungen verlangen dazu Rollen, verknüpfte Beschriftungen und Fehlermeldungen am fertigen Baustein.

- axe-core liest den gerenderten DOM und prüft ihn in allen relevanten Zuständen: geladen, nach der Interaktion, mit angezeigter Fehlermeldung. Regeln, die axe nicht abschließend beurteilen kann, zählen nicht als Fund; sie stehen als Hinweis im Protokoll.
- Die Tastatur-Prüfungen bedienen jeden Baustein mit echten Tastenbefehlen: Tab, Pfeiltasten, Enter, Escape, Pos1 und Ende, Bild auf und Bild ab. So ist belegt, dass der Baustein ohne Maus funktioniert.
- Die Fokus-Prüfung schaltet erzwungene Farben ein, den Modus, den Windows als Kontrastmodus anbietet, und vergleicht Bildschirmausschnitte. Sie belegt, dass eine Fokusanzeige erscheint; wie kontrastreich sie ausfällt, sagt sie nicht.
- Der Reflow prüft bei 320 Pixeln Fensterbreite, dass nichts seitlich scrollt (WCAG 1.4.10).

**Was „bestanden“ nicht beweist:** Automatisierbar ist nur ein Teil der WCAG-Kriterien. Ob ein Screenreader einen Baustein verständlich vorliest, ob die Bedienung mit Braillezeile oder Sprachsteuerung gelingt, erfasst der Prüfstand nicht; es gibt keine Prüfung mit Menschen, und alle Läufe laufen nur in Chromium. „Bestanden“ heißt darum genau dies: Dieser Prüfstand hat in drei Läufen nichts gefunden. Es ist kein Zertifikat. Für KoliBri steht daneben ein laufendes BITV-orientiertes Prüfverfahren des Trägers; React Aria gibt an, seine Komponenten mit Screenreadern zu testen. Beides ersetzt nicht die Prüfung der konkreten Anwendung.

## Schritt 3 · Auslieferung: was die Seite lädt

Gemessen wird die ganze Seite in Chromium, gzip, ohne Schriften. Jede Seite ist ein eigener Build, so wie eine Anwendung mit genau dieser Seite ausgeliefert würde; so lädt keine Seite Code mit, den nur eine andere braucht. Fink 0.1.12 registriert nur das Fink-Theme und wird über seinen React-Adapter eingebunden. Daneben steht KoliBri pur als Referenz: KoliBri 5.0.0-beta.7 mit genau einem Theme (@public-ui/theme-default), denselben Tokens und derselben Methode — mit KoliBris React-Adapter plus Lazy-Loader (so band Fink KoliBri bis 0.1.9 ein), mit dem Adapter ohne Lazy-Loader (so sieht es KoliBris Anleitung für Adapter vor: register mit [] statt des Loaders) und als reine Web Components, ohne Fink. Die volle Seite enthält die vier Bausteine, die alle Basen und KoliBri haben; der Kalender steht in einer eigenen Zeile, weil weder KoliBri noch Base UI einen haben.

| Seite                                        | Fink 0.1.12 (React-Adapter) | KoliBri pur, React-Adapter | KoliBri pur, React-Adapter ohne Lazy-Loader | KoliBri pur, Web Components | React Aria | Lion  | Ark UI | Base UI |
| -------------------------------------------- | --------------------------- | -------------------------- | ------------------------------------------- | --------------------------- | ---------- | ----- | ------ | ------- |
| Leere Seite (Grundlast)                      | 237 KB                      | 164 KB                     | 134 KB                                      | 98 KB                       | 69 KB      | 7 KB  | 68 KB  | 68 KB   |
| Pflichtfeld                                  | 287 KB                      | 269 KB                     | 193 KB                                      | 145 KB                      | 79 KB      | 30 KB | 73 KB  | 76 KB   |
| Modaler Dialog                               | 279 KB                      | 255 KB                     | 187 KB                                      | 137 KB                      | 89 KB      | 18 KB | 89 KB  | 86 KB   |
| Tabs                                         | 268 KB                      | 241 KB                     | 183 KB                                      | 128 KB                      | 99 KB      | 10 KB | 81 KB  | 78 KB   |
| Sortierbare Tabelle                          | 309 KB                      | 319 KB                     | 222 KB                                      | 166 KB                      | 125 KB     | 9 KB  | 70 KB  | 69 KB   |
| Monatskalender                               | 295 KB                      | –                          | –                                           | –                           | 105 KB     | 25 KB | 112 KB | –       |
| Volle Seite (die vier gemeinsamen Bausteine) | 340 KB                      | 361 KB                     | 237 KB                                      | 193 KB                      | 139 KB     | 43 KB | 97 KB  | 99 KB   |

Die Fink-Seiten laden zusätzlich Schriften (bis 5 KB). Alle React-Seiten — Fink, KoliBri mit Adapter, React Aria, Ark UI, Base UI — tragen die React-Laufzeit, KoliBri als Web Components und Lion keine. Das Default-Theme von KoliBri wiegt allein 59 KB gzip, 60 % der leeren Web-Components-Seite. Lions Bibliothek lädt erst mit dem ersten Baustein.

### Was die Bausteine selbst kosten

Die Grundlast zahlt jede Seite einmal. Was darüber hinaus dazukommt, zeigt der Zuwachs gegenüber der leeren Seite: für einen einzelnen Baustein (kleinster bis größter der vier) und für die volle Seite mit allen vier.

| Basis                                       | Grundlast (leere Seite) | + ein Baustein | + alle vier Bausteine |
| ------------------------------------------- | ----------------------- | -------------- | --------------------- |
| Fink 0.1.12 (React-Adapter)                 | 237 KB                  | +31 – 72 KB    | +103 KB               |
| KoliBri pur, React-Adapter                  | 164 KB                  | +77 – 155 KB   | +197 KB               |
| KoliBri pur, React-Adapter ohne Lazy-Loader | 134 KB                  | +49 – 88 KB    | +103 KB               |
| KoliBri pur, Web Components                 | 98 KB                   | +30 – 68 KB    | +95 KB                |
| React Aria                                  | 69 KB                   | +10 – 56 KB    | +70 KB                |
| Lion                                        | 7 KB                    | +2 – 23 KB     | +36 KB                |
| Ark UI                                      | 68 KB                   | +2 – 21 KB     | +29 KB                |
| Base UI                                     | 68 KB                   | +1 – 18 KB     | +31 KB                |

Wie groß wäre eine Seite mit allen 97 Komponenten? Eine solche Seite gibt es nicht; jede Seite lädt nur, was sie zeigt. Hochrechnen lässt sich deshalb nur der Zuwachs je Baustein, und der ist bei KoliBri nicht kleiner als bei den Headless-Basen: Mehr Bausteine auf einer Seite schließen den Abstand nicht. Bei KoliBri steckt die Gestaltung aller Komponenten schon im Theme und damit in der Grundlast; auf den Headless-Basen bringt jeder Baustein sein CSS selbst mit, es ist im Zuwachs enthalten.

### Woher der Abstand kommt

- KoliBri selbst: Als Web Components lädt die volle Seite 193 KB gegen 43 KB bis 139 KB auf den Headless-Basen. Den größten Teil der Grundlast trägt das Theme.
- Der React-Weg: KoliBri mit React-Adapter lädt 168 KB mehr als die Web Components. 124 KB davon entstehen, weil KoliBri zweimal ankommt: Der Lazy-Loader lädt die Komponenten, und der Adapter importiert sie ein zweites Mal aus dem Custom-Elements-Build. Ohne Lazy-Loader, wie es KoliBris Anleitung für Adapter vorsieht, lädt dieselbe Seite 237 KB. Der Rest (44 KB) ist vor allem die React-Laufzeit, die die Headless-Basen für React ebenso tragen.
- Die Fink-Schicht: Fink 0.1.12 lädt 103 KB (leer) und 103 KB (volle Seite) mehr als KoliBri pur mit einmal geladenem KoliBri (React-Adapter ohne Lazy-Loader) — Fink-Theme mit Tokens und Overrides, Icon-Schriften, Theme-Verwaltung und Fink-Adapter. Den doppelten KoliBri-Build trägt Fink seit 0.1.10 nicht mehr: Die Fink-React-Komponenten sind native Wrapper auf die fink-*-Tags statt Re-Exporte aus dem Custom-Elements-Build.

### Was ein einzelner Import aus dem React-Adapter lädt

@public-ui/components und @fink-ui/components erklären Seiteneffekte nur für Loader, Einstiegsmodule und globales CSS. Der Bundler darf deshalb Komponentenmodule verwerfen, die eine Seite nicht nutzt. Die Probe baut jeweils nur einen Import und zählt, was statisch mitkommt:

| Import                                                         | geladen (gzip) | Komponentenklassen |
| -------------------------------------------------------------- | -------------- | ------------------ |
| `KolBadge aus '@public-ui/react-v19'`                          | 56 KB          | 2                  |
| `FinkBadge aus '@fink-ui/react'`                               | 22 KB          | 0                  |
| `kol-badge direkt aus '@public-ui/components/dist/components'` | 38 KB          | 2                  |

Die Vue- und Angular-Adapter sind gleich gebaut, aber nicht gemessen.

## Schritt 4 · Hochrechnung auf die Gesamtbibliothek (97 Komponenten)

Je Art der Mittelwert der Stichprobe (auf ganze Zeilen gerundet) mal die Zahl der Komponenten der Art. Die Spalte „KoliBri (echt gezählt)“ ist keine Schätzung: Jede der 47 eigenen Fink-Komponenten wurde einzeln gezählt (Tag v0.1.12, ohne Tests), gemeinsame Helfer und deutsche Texte nach tatsächlichen Importen verteilt — sie steht als Gegenprobe zu den Schätzungen der anderen Spalten. „≥“ heißt: Es gibt offene Posten — Arten, für die diese Basis keinen Messwert hat. Nichts wird auf 0 oder pauschal weitergerechnet, was nicht gemessen wurde.

| Art                                   | Komponenten | davon 1:1 von KoliBri | KoliBri (echt gezählt) | React Aria  | Lion        | Ark UI      | Base UI     |
| ------------------------------------- | ----------- | --------------------- | ---------------------- | ----------- | ----------- | ----------- | ----------- |
| Einfache Bedien- und Formularelemente | 18          | 14                    | 477                    | 1.548       | 1.584       | 1.404       | 1.404       |
| Zusammengesetzte Eingaben             | 10          | 4                     | 1.117                  | 2.290       | 2.390       | offen       | offen       |
| Überlagerungen                        | 9           | 5                     | 806                    | 333         | 450         | 414         | 432         |
| Navigation und Aufklapp-Struktur      | 12          | 9                     | 490                    | 924         | 1.152       | 936         | 936         |
| Datensammlungen und Tabellen          | 9           | 2                     | 1.487                  | 918         | 1.179       | 1.188       | 1.188       |
| Datumswahl                            | 2           | 1                     | 302                    | 410         | 390         | 456         | offen       |
| Anzeige, Status und Layout            | 37          | 15                    | 2.863                  | offen       | offen       | offen       | offen       |
| **Summe**                             | 97          | 50                    | **7.542**              | ≥ 6.423 (1) | ≥ 7.145 (1) | ≥ 4.398 (2) | ≥ 3.960 (3) |

So ist die Tabelle zu lesen: Die Spalten messen Verschiedenes. Die KoliBri-Spalte zählt nur Finks eigenen Code — die 1:1-Bausteine kommen von KoliBri und kosten 0. Die Headless-Spalten rechnen den Nachbau aller Komponenten der Art hoch, denn dort liefert die Basis nichts vor. Beispiel „Überlagerungen“: KoliBris 806 Zeilen sind die vier eigenen Komponenten (Consent-Banner, Menü, Popconfirm, Tour); React Aria 333 Zeilen sind der Dialog-Nachbau mal 9. Damit kosten auf der Headless-Seite auch Tour und Menü nur so viel wie ein Dialog — genau diesen Einwand prüft Schritt 5 mit drei Modellen.

**Brauchen die anderen weniger Code als der KoliBri-Weg?** Nur die Summenzeile sieht so aus, und sie ist eine Untergrenze: Ark UI und Base UI wirken niedrig, weil die größten Arten offen sind. Fair vergleichbar sind nur die Arten, die jede Basis belegt hat — und dort liegt jede Headless-Basis über dem KoliBri-Weg:

- **React Aria**: 6.423 Zeilen auf denselben 60 Komponenten — der KoliBri-Weg 4.679.
- **Lion**: 7.145 Zeilen auf denselben 60 Komponenten — der KoliBri-Weg 4.679.
- **Ark UI**: 4.398 Zeilen auf denselben 50 Komponenten — der KoliBri-Weg 3.562.
- **Base UI**: 3.960 Zeilen auf denselben 48 Komponenten — der KoliBri-Weg 3.260.

Der einzige direkt gemessene Fall mit weniger Code auf einer alternativen Basis ist der Kalender: 195 bis 228 Zeilen auf React Aria, Lion und Ark UI gegen 314 auf KoliBri, weil diese Basen die Kalender-Logik mitliefern. Bei den anderen vier Bausteinen liefert KoliBri den Baustein selbst; der alternative Weg kostet dort 37 bis 132 Zeilen, wo der KoliBri-Weg bei 0 liegt.

React Aria: Anzeige, Status und Layout (37). Lion: Anzeige, Status und Layout (37). Ark UI: Zusammengesetzte Eingaben (10); Anzeige, Status und Layout (37). Base UI: Zusammengesetzte Eingaben (10); Datumswahl (2); Anzeige, Status und Layout (37). Offen heißt vor allem: Gestaltete Anzeige-, Status- und Layout-Bausteine (37 Komponenten) liefert keine Headless-Basis — Alert, Badge, Card & Co. müssten dort selbst gebaut werden; für einige der 15 übernommenen (Meter, Fortschritt, Avatar, Toolbar) gibt es ungestaltetes Verhalten.

## Schritt 5 · Gesamtbild: eigener Code in drei Modellen

Die Hochrechnung lässt die größten Arten offen. Diese Rechnung vervollständigt sie: offene Zusammengesetzte Eingaben wie auf React Aria und Lion, offene Datumswahl wie der Eigenbau auf KoliBri, die 22 eigenen Anzeige-Bausteine wie auf KoliBri gezählt. Die Basis-Bibliothek selbst ist nicht eingerechnet. Modell A ist das Modell des Berichts: die 15 übernommenen Anzeige-Bausteine zum Mittel der eigenen (1.952 Zeilen).

| Basis      | Verhaltensarten | Anzeige-Schicht | Gesamt (Modell A) |
| ---------- | --------------- | --------------- | ----------------- |
| KoliBri    | 4.679           | 2.863           | **7.542**         |
| React Aria | 6.423           | 4.815           | **11.238**        |
| Lion       | 7.145           | 4.815           | **11.960**        |
| Ark UI     | 6.738           | 4.815           | **11.553**        |
| Base UI    | 6.602           | 4.815           | **11.417**        |

### Sensitivität: drei Modelle

Modell A hat eine Schwäche: Es rechnet die eigenen Fink-Komponenten auf der Headless-Seite zum Preis eines einfachen Vertreters (Tour zum Preis eines Dialogs, Transfer-Liste zum Preis einer Tabelle). Modell B rechnet einheitlich — eigene Komponenten kosten auf jeder Basis so viel wie auf KoliBri. Modell C ist Headless-freundlich — die 15 übernommenen Anzeige-Bausteine kosten nur so viel wie ein Pflichtfeld.

| Basis      | Modell A (Bericht) | Modell B (einheitlich) | Modell C (Headless-freundlich) |
| ---------- | ------------------ | ---------------------- | ------------------------------ |
| KoliBri    | 7.542              | 7.542                  | 7.542 (7.723 mit Overrides)    |
| React Aria | 11.238             | 13.061                 | 10.576                         |
| Lion       | 11.960             | 13.463                 | 11.328                         |
| Ark UI     | 11.553             | 13.159                 | 10.771                         |
| Base UI    | 11.417             | 13.015                 | 10.635                         |

Mehraufwand der Headless-Basen: Modell A 3.696 bis 4.418 Zeilen; über alle Modelle 2.853 bis 5.921 Zeilen (Untergrenze mit den 181 Zeilen Fink-Overrides auf der KoliBri-Seite). Gegen Modell B spricht, dass Ark UI viele Fink-Eigenkomponenten fertig mitbringt (Tour, Stepper, Inhaltsverzeichnis, Karussell, Bewertung, PIN- und Tag-Eingabe, Datei-Upload, Segment-Auswahl, Splitter); gegen Modell A, dass der Dialog der einfachste Vertreter seiner Art ist. Die Richtung ist in allen drei Modellen gleich.

**Ist KoliBri die bessere Basis für Fink?** Beim eigenen Code ja, in allen drei Modellen. Das gilt für Finks Anforderungsprofil — vier Framework-Welten, hoher Anspruch an Barrierefreiheit, ein breites gestaltetes Set. Für ein reines React-Produkt mit eigenem Design-Team ist das Urteil ausdrücklich nicht gefällt. Der Unterschied liegt darin, wer welche Arbeit übernimmt: KoliBri übernimmt Gestaltung und Barrierefreiheits-Ränder, die Headless-Basen die tiefere Widget-Logik.

## Schritt 6 · Pflegeanteil: wer die eigenen Zeilen dauerhaft verantwortet

Zeilen zählen misst nur den Bau. Jede eigene Zeile bleibt danach bei Fink: Sie muss dauerhaft gepflegt, bei jedem Update der Basis erneut geprüft, bei Fehlern selbst behoben und gegenüber den Nutzenden verantwortet werden — für Richtigkeit und für Barrierefreiheit. Dieser Pflegeanteil endet nicht mit der Auslieferung, und er wächst mit jedem eigenen Baustein.

| Dauerhafte Aufgabe                                   | KoliBri-Weg                                                                                                        | Headless-Weg (jede Basis)                                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| Eigener Code, dauerhaft zu pflegen (Modelle A bis C) | 7.542 Zeilen (7.723 mit Overrides)                                                                                 | 10.576 bis 13.463 Zeilen                                                                       |
| Was die Basis abnimmt                                | 50 Bausteine fertig samt Gestaltung; die 47 eigenen setzen sich zum großen Teil aus KoliBri-Bausteinen zusammen    | Verhalten für viele Bausteine; Gestaltung, Hochkontrastmodus und Texte in jedem Baustein eigen |
| Gestaltung und Hochkontrastmodus prüfen              | 181 Zeilen Overrides auf einem Theme, das KoliBri pflegt                                                           | vollständig eigen, in jedem Baustein                                                           |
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

- KoliBri: liefert nichts; Fink baute die Monatsansicht komplett selbst (314 Zeilen) — der größte eigene Baustein der Stichprobe.
- React Aria: Logik fertig (Fokusführung, Sprachen, Grenzen). Hürden: Tastatur-Handler am Raster werden gefiltert — Pos1 und Ende mussten außerhalb abgefangen werden; Beschreibungen an Zellen ebenfalls, die Markierungserklärung braucht einen Umweg. 205 Zeilen.
- Lion: Kalender fertig inklusive deutscher Texte. Hürden: alles, was lion-calendar nicht vorsieht — Markierungen, Auswahl am Gitter, volle Tagesnamen — erfordert Nachbearbeitung im Schatten-DOM nach jedem Rendern. 195 Zeilen.
- Ark UI: Kalender fast fertig. Hürden: Kalenderdaten statt JavaScript-Datum (ohne die stürzt die Komponente ab), der Inhaltsbereich trägt die application-Rolle und braucht das Content-Element für die Fokusfalle, der Dokument-Fokus muss nach Pos1 und Ende manuell gesetzt werden. 228 Zeilen.
- Base UI: keine Datumswahl in 1.9.0 — die Monatsansicht wäre ein kompletter Eigenbau wie auf KoliBri.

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
- Base UI: keine Tabelle in 1.9.0 — Eigenbau. 132 Zeilen.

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

- Weniger eigener Code: 50 der 97 Bausteine kommen 1:1 von KoliBri; über alle Komponenten spart der KoliBri-Weg je nach Modell 2.900 bis 5.900 Zeilen.
- Weniger dauerhafte Verantwortung: Für 50 Bausteine pflegt KoliBri Code, Gestaltung und Barrierefreiheit vollständig, und die eigenen Fink-Bausteine bauen auf KoliBri-Bausteinen auf. Auf den Headless-Basen bleiben Gestaltung und Ränder in jedem Baustein bei Fink (Schritt 6).
- Gestaltung, Layout und Hochkontrastmodus sind fertig in jeder Komponente. Keine Headless-Basis liefert Gestaltung.
- Gestaltete Anzeige-Bausteine: Alert, Badge, Card und 12 weitere sind einfach da. Headless-Basen liefern für höchstens vier davon ungestaltetes Verhalten.
- Vier Framework-Welten mit einem gestalteten Set: Web Components laufen in Angular, Vue, React und reinem HTML. Lion ist ebenfalls framework-übergreifend (ohne Gestaltung), Ark UI deckt React, Vue, Solid und Svelte ab (ohne Angular); React Aria und Base UI binden an React.
- Tree-shakebar: Ein einzelner Import lädt 56 KB und 2 Komponentenklassen; ungenutzte Komponenten verwirft der Bundler.
- Zentral behoben, überall angekommen: Korrekturen an Semantik und Übersetzungen ziehen in alle Komponenten und in jedes darauf gebaute System.
- Öffentlicher Träger (ITZBund), EUPL-Lizenz, laufendes BITV-orientiertes Prüfverfahren.
- Feste innere Struktur als Strategie: Das Innere einer kol-Komponente ist nicht austauschbar. So setzt KoliBri Barrierefreiheit früh und verbindlich durch (Shift Left): Wer KoliBri einsetzt, kann Rollen, Verkettung und Tastaturführung nicht versehentlich brechen. KoliBri konzentriert sich deshalb auf Komponenten, deren barrierefreie Umsetzung sich so festlegen lässt. Der Preis: Gestaltungswünsche jenseits von Theme und Varianten lassen sich nicht im Inneren der Komponente lösen.

### Das spricht gegen KoliBri

- Lade-Größe: Mit genau einem Theme lädt die volle Seite 193 KB als Web Components, gegen 43 KB bis 139 KB auf den Headless-Basen. Die leere Seite trägt 98 KB, davon 59 KB Theme. Auch der Zuwachs je Baustein ist größer als auf den Headless-Basen.
- Keine Datumswahl: Der Kalender ist der größte eigene Fink-Baustein (314 Zeilen samt Texten und Helfer). Drei der vier Headless-Basen liefern die Logik dafür fertig; nur Base UI nicht.
- Schmaleres Set bei zusammengesetzten Eingaben: Ark UI bringt Tag-Eingabe, Einmalcode, Datei-Upload, Segment-Auswahl, Splitter, Stepper, Tour und Karussell fertig mit; auf KoliBri sind das Fink-Eigenbauten.
- Langsame Farbübergänge: Das Default-Theme blendet Hintergrund, Text und Rahmen gleichzeitig über 0,5 s; tauscht ein Button nach einem Klick Vorder- und Hintergrund, fällt der Kontrast kurz auf 1,2:1 (K5).
- Kleinste Gemeinde im Vergleich: 292 GitHub-Sterne gegen 1.981 (Lion), 5.506 (Ark UI), 11.612 (Base UI) und 16.125 (React Aria); weniger Beispiele und community-gepflegte Lösungen.
- Prüfnachweis: Das BITV-orientierte Verfahren läuft, ein veröffentlichter Nachweis je Komponente fehlt; React Aria dokumentiert Screenreader-Tests je Komponente.

## Optimierungsplan

Die offenen Hebel, nach gemessener Wirkung sortiert und dem richtigen Adressaten zugeordnet: F für Fink, K für KoliBri. „Gemessen“ heißt in diesem Messlauf belegt, „geschätzt“ aus Paketinhalten abgeleitet. F1 ist in Fink 0.1.10 umgesetzt und steht zur Einordnung mit in der Tabelle.

| Prio | Adressat | Hebel                                                                                                                                                                                                                                                                                                                | Beleg und Wirkung                                                                                                                                                                                                                                                                                                                                                                         | Status                              |
| ---- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| F1   | Fink     | KoliBri im React-Weg nur einmal laden: Der FinkProvider startet den Lazy-Loader (defineCustomElements), die Fink-React-Komponenten importieren zusätzlich den Custom-Elements-Build des KoliBri-Adapters. Einer der beiden Wege genügt; KoliBris Anleitung sieht bei Adaptern register mit [] statt des Loaders vor. | Umgesetzt in Fink 0.1.10 (native React-Wrapper auf die fink-*-Tags statt Re-Exporte aus dem Adapter). Fink 0.1.8 lud die volle Seite mit 488 KB, davon 127 KB doppelter KoliBri-Build; Fink 0.1.12 lädt 340 KB (darin auch der Wechsel auf KoliBri 5.0.0-beta.7). An KoliBri pur gemessen spart der Hebel 124 KB.                                                                         | umgesetzt (Fink 0.1.10), gemessen   |
| F2   | Fink     | Die Fink-Schicht über KoliBri verschlanken: Tokens und Icon-Schriften nur laden, wenn sie gebraucht werden, Theme-Verwaltung prüfen.                                                                                                                                                                                 | Fink lädt 103 KB mehr als KoliBri pur mit einmal geladenem KoliBri (volle Seite: 103 KB). Die größten Posten der leeren Seite (gemessen mit Fink 0.1.8): das Stylesheet mit Tokens und Icon-Schriften (28 KB, bei KoliBri pur 1 KB) und die Theme-Verwaltung (23 KB).                                                                                                                     | gemessen                            |
| K1   | KoliBri  | Theme-Stile je Komponente nachladen statt das ganze Theme beim Registrieren.                                                                                                                                                                                                                                         | Das Default-Theme wiegt allein 59 KB gzip und lädt vollständig mit der leeren Seite — 60 % der 98 KB von KoliBri pur. Nachladen beschränkt das auf die genutzten Bausteine.                                                                                                                                                                                                               | gemessen (Theme), Wirkung geschätzt |
| K2   | KoliBri  | Datumswahl als Kernbaustein: Kalender-Raster mit Markierungen, Sperrtagen und Grenzen in kol-input-date.                                                                                                                                                                                                             | Größter Eigenbaustein von Fink (314 Zeilen); React Aria, Lion und Ark UI liefern die Logik (195 bis 228 Zeilen Nachbau).                                                                                                                                                                                                                                                                  | gemessen                            |
| K3   | KoliBri  | Bedien-Bausteine aufnehmen, die Ark UI fertig mitbringt: Tag-Eingabe, Einmalcode, Segment-Auswahl, Splitter, Stepper, Tour, Bewertung, Karussell.                                                                                                                                                                    | Finks zusammengesetzte Eingaben kosten 1.117 eigene Zeilen in sechs Komponenten; die Issues #11658 bis #11662 sind offen.                                                                                                                                                                                                                                                                 | gemessen (Zeilen)                   |
| K4   | KoliBri  | kol-input-file mit Drop-Zone und Dateiliste.                                                                                                                                                                                                                                                                         | Finks Datei-Upload legt rund 150 Zeilen Logik und 146 Zeilen CSS um fink-input-file; React Aria (DropZone, FileTrigger) und Lion (lion-input-file) bringen Drop-Zone und Dateiliste mit.                                                                                                                                                                                                  | gemessen                            |
| K5   | KoliBri  | Farbübergänge im Default-Theme entschärfen: color aus transition-property nehmen; Zustände, die Vorder- und Hintergrund tauschen, ohne oder mit höchstens 100 ms Übergang; bei prefers-reduced-motion: reduce überall transition: none.                                                                              | 62 Regeln im Default-Theme setzen transition-property: background-color, color, border-color mit 0,5 s. Tauscht ein Button Vorder- und Hintergrundfarbe, laufen beide Farben gleichzeitig ineinander und sind in der Mitte fast gleich hell: axe misst im Zwischenzustand 1,2:1, eingeschwungen ist der Kontrast einwandfrei. prefers-reduced-motion greift im Theme bisher an 2 Stellen. | gemessen                            |
| K6   | KoliBri  | Prüfnachweise veröffentlichen: Screenreader-Matrix je Komponente und Abschluss des BITV-orientierten Verfahrens.                                                                                                                                                                                                     | Heute ist „geprüft“ ein laufendes Verfahren, kein Nachweis je Komponente; React Aria dokumentiert Tests mit Screenreadern.                                                                                                                                                                                                                                                                | Prozess                             |
| K7   | KoliBri  | Ökosystem stärken: Beispiele, Starter, Rezepte, Sichtbarkeit.                                                                                                                                                                                                                                                        | 292 Sterne gegen 1.981 bis 16.125.                                                                                                                                                                                                                                                                                                                                                        | Prozess                             |
| K8   | KoliBri  | Idee: Fokus- und Tastaturmuster (Fokusfalle, Roving Tabindex) als exportierte Helfer.                                                                                                                                                                                                                                | Nicht gemessen.                                                                                                                                                                                                                                                                                                                                                                           | Idee                                |
| K9   | KoliBri  | Badge-Farben aus dem Theme: kol-badge eine Variante (_variant) geben, deren Farben im Theme hinterlegt sind (Issue #9311).                                                                                                                                                                                           | kol-badge nimmt heute nur Hex-Werte oder Farbpaare an und setzt sie als Inline-Style; Theme-Farben und CSS-Variablen kommen nicht an. Fink löst seine Token-Farben deshalb zur Laufzeit auf (utils/resolve-color.ts, 53 Zeilen, genutzt von Chip, Avatar-Gruppe und Status), allein im Chip 28 Zeilen. Mit Varianten fällt das weg.                                                       | gemessen (Zeilen)                   |

**Erwartetes Bild:** Eine volle Fink-Seite lädt heute 340 KB. KoliBri pur lädt mit demselben React-Adapter 361 KB, ohne Lazy-Loader 237 KB, als Web Components 193 KB. F1 (den doppelten KoliBri-Build) hat Fink 0.1.10 umgesetzt, F2 zielt auf den Abstand zwischen Fink und KoliBri pur, K1 auf das Theme, das jede KoliBri-Seite vorab lädt. Zum Vergleich: React Aria 139 KB, Ark UI 97 KB, Base UI 99 KB, Lion 43 KB.

## Gesamtfazit

Die Waage in einem Bild: KoliBri spart 2.900 bis 5.900 Zeilen eigenen Code und kostet dafür, mit einem Theme als Web Components gemessen, 54 bis 150 KB mehr auf einer vollen Seite und hat die kleinste Gemeinde; die feste innere Struktur ist gewollt, sie macht Barrierefreiheit verbindlich. Die Headless-Basen kaufen Lade-Größe, tiefere Widget-Logik und freies DOM mit dem Aufwand, Gestaltung, Hochkontrastmodus und Anzeige-Bausteine selbst zu bauen und auf Dauer zu pflegen und zu verantworten. Fink 0.1.12 lädt auf derselben Seite 340 KB; den doppelten KoliBri-Build im React-Weg (F1) hat Fink mit 0.1.10 beseitigt, 103 KB entfallen auf die Fink-Schicht — der größte offene Hebel bei Fink selbst (F2).

Wie die Umsetzung auf den anderen Basen gewesen wäre: Auf React Aria am schnellsten bei Kalender und Tabelle, aber nur für React und ohne jede Gestaltung. Auf Ark UI mit den meisten fertigen Bausteinen für Finks Eigenkomponenten, aber ohne Tabelle und ohne Angular. Auf Lion framework-übergreifend und am leichtesten, aber ohne Tabelle und mit Nacharbeit im Schatten-DOM. Auf Base UI ohne Datumswahl und Tabelle. In jedem Fall wären Gestaltung, Hochkontrastmodus und die gestalteten Anzeige-Bausteine Eigenarbeit gewesen.

- Mehrere Frameworks, hoher Anspruch an Barrierefreiheit, breites gestaltetes Set: KoliBri. Es ist die einzige Basis im Vergleich, die Gestaltung, Hochkontrastmodus und Anzeige-Bausteine für alle vier Framework-Welten mitliefert.
- Ein React-Team mit Schwerpunkt Datum und Tabellen und eigenem Design-Team: React Aria. Die tiefste Logik; Gestaltung und alle Anzeige-Bausteine entstehen in Eigenregie.
- Breites Set für React, Vue, Solid oder Svelte: Ark UI. Tour, Splitter, PIN- und Tag-Eingabe inklusive, keine Tabelle.
- Web Components mit Formular-Fokus und kleiner Lade-Größe: Lion. Robust in allen Frameworks, schmaler im Set.
- Grundbausteine in React: Base UI. Datumswahl und Tabelle fehlen.
- Für Fink bleibt KoliBri die tragfähigere Basis. Der Preis ist die Lade-Größe; die größten offenen Hebel sind die Fink-Schicht (F2) und das Nachladen der Theme-Stile (K1); den doppelten KoliBri-Build im React-Weg (F1) hat Fink 0.1.10 beseitigt.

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

- Die Vorgabe ist KoliBris Verhalten; die Prüfungen belegen Gleichstand, keinen Vorsprung. Unabhängig von KoliBri sind nur axe-core, Reflow und Konsolenfehler.
- Fünf von 97 Fink-Komponenten, je Art einer. Komplexe Nachbarn wie Baum, Combobox oder Datumsfeld mit Eingabe vertreten ihre Art noch dünn.
- Die Hochrechnung hängt am Modell: 2.900 bis 5.900 Zeilen Mehraufwand über drei Modelle. Offene Posten: Zusammengesetzte Eingaben (Ark UI, Base UI), Datumswahl (Base UI), gestaltete Anzeige-Bausteine (alle Headless-Basen).
- Die Referenz „KoliBri pur“ misst geladene Bytes und dass die Komponenten rendern; die Verhaltensprüfungen laufen auf den Fink-Seiten, nicht auf KoliBri pur. Die Wirkung von F1 ist an Fink gemessen (0.1.8 gegen 0.1.12), enthält aber zugleich den Wechsel auf KoliBri 5.0.0-beta.7.
- Der Vergleich misst vier Headless-Basen; Radix, Reka UI, Ariakit, Headless UI und Angular CDK sind als Kandidaten geprüft, aber nicht gemessen.
- Aufwand nur als Codezeilen, nicht als Arbeitszeit. Alle Varianten sind KI-gestützt entstanden, die Nachbauten mit Fink als Vorlage.
- Nur Chromium; keine Prüfung von Hand mit Screenreadern.
- Pflege, Updates und BITV-Prüfungen über Jahre sind nicht erfasst.
- Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams; jede Aussage zugunsten von KoliBri ist an Rohdaten des Experiments belegt.
- Nächster Schritt: TanStack Table als Spezialist für die Tabelle; Verhaltensprüfungen für KoliBri pur.

Quelle: experiments/basis-vergleich (STICHPROBE.md, results/), Messstand 2026-12-11, Fink-Quellen am Tag v0.1.12. Frühere Messstände und das Protokoll der Fachjury liegen zur Orientierung in berichte/headless-jury; sie sind nicht Teil dieses Berichts.
