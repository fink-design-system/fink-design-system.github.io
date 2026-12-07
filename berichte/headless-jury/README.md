# Kreuzverhör des Headless-Reports durch eine Fachjury

> **Historisch.** Dieses Protokoll und die Nachmessungen in `nachmessung/` gehören zum Messstand vom 05.12.2026
> (Fink 0.1.1 bis 0.1.7, KoliBri bis 5.0.0-beta.5). Der aktuelle Bericht unter `/reuse/headless` ist am 06.12.2026 mit
> Fink 0.1.8, KoliBri 5.0.0-beta.6 und den neuesten Headless-Fassungen neu gemessen; dieser Ordner dient nur zur Orientierung.
> Das Archiv-Repository, auf das sich die Commit- und Branch-Angaben unten beziehen, wird aufgelöst; das Experiment
> liegt jetzt mit dem aktuellen Messstand unter `experiments/basis-vergleich` in diesem Repository.

Stand 05.12.2026. Gegenstand ist die Reportseite `/reuse/headless` (Quellcode `website/src/pages/ReuseHeadless.tsx`,
Messwerte `website/src/site/headless-ergebnis.ts`) und das Experiment dahinter (`experiments/basis-vergleich` im
Archiv-Repository, Branch `analysen/stichprobe-sieben`, Commit `7ee519e`). Leitfrage: **Wie wäre die Umsetzung von
Fink auf React Aria, Lion, Ark UI und Base UI tatsächlich gewesen, und wie gut oder schlecht steht KoliBri da?**

## Die Jury

Fünf Mitglieder, jedes mit eigener Fachsicht. Offen ausgesprochen: Die Jurorinnen und Juroren sind KI-Rollen, keine
Menschen. Jeder Befund wurde vor dem Urteil am Code, an den Rohdaten oder durch eine eigene Nachmessung belegt; was
sich nicht belegen ließ, steht als „nicht belegt“ im Protokoll.

| Kürzel | Rolle | Sicht |
| --- | --- | --- |
| J1 | Messmethodik und Statistik (Vorsitz) | Zählregeln, Hochrechnung, Reproduzierbarkeit |
| J2 | Staff-Frontend-Engineer, Headless-Praxis | React Aria, Ark UI, Base UI im Produktivbetrieb |
| J3 | Web-Components- und Build-Architektur | Stencil, Lit/Lion, Bundling, Tree-Shaking |
| J4 | Barrierefreiheit (BITV-Prüfpraxis) | WCAG/EN 301 549, Prüfaussagen, Hilfsmittel |
| J5 | Produktverantwortung öffentliche Verwaltung | Betrieb, Governance, Beschaffung, Wartung |

**Verfahren je Runde:** Jedes Mitglied legt Einwände vor (Kreuzverhör der Aussagen des Reports). Der Einwand wird
belegt oder verworfen. Das Urteil muss **einstimmig** sein; wo die Jury zunächst uneins war, steht unter „Einigung“,
wie der Konsens zustande kam. Urteile: **begründet** (Korrektur), **teilweise begründet** (Präzisierung),
**unbegründet** (bleibt). Danach werden die Befunde im Report behoben, und die nächste Runde prüft den korrigierten
Stand.

**Interessenlage:** Fink und dieser Report entstehen im Umfeld des KoliBri-Teams (der Report sagt selbst, dass
Meldung und Umsetzung der KoliBri-Korrekturen von derselben Person stammten). Die Jury hat deshalb jede Aussage zugunsten von KoliBri
mit besonderer Strenge geprüft — und umgekehrt jede Aussage zulasten der Headless-Basen.

---

## Runde 1 · Fakten, Daten und Darstellung

| # | Einwand (wer) | Beleg | Urteil |
| --- | --- | --- | --- |
| 1.1 | Die Prüfungstabelle zeigt für **jede** Basis dieselbe Zeile (251 bestanden, 14 „Baustein fehlt“); die Kachel meldet „1.255 von 1.255“. (J1) | Gerenderte Seite ausgelesen: alle fünf Zeilen `251 0 0 0 14 0`. Ursache: `pruefSumme(id)` ignoriert `id` und summiert über alle Varianten. Richtig: je 53, Base UI 39 + 14; gesamt 251 von 251. | **begründet** — Rechenfehler, behoben |
| 1.2 | „KoliBri lädt 514 KB Grundlast“ rechnet KoliBri zu, was das **Fink-Paket** bündelt. (J3) | Der Kernchunk von `@fink-ui/components` enthält drei vollständige KoliBri-Themes (`default`, `bwst`, `desy-v11`, zusammen rund 166 KB gzip) und 14 Marken-Themes; Sourcemap 28.11.: „Fink core 410 KB gzip“. Nachmessung mit **genau einem Theme** (separates Paket `@public-ui/theme-default`, dieselben Tokens, dieselbe Methode): KoliBri pur als Web Components **139 KB** leer, **237 KB** mit allen vier Bausteinen; mit KoliBris React-Adapter 197 / 469 KB. | **begründet** — Fink darf nur mit einem Theme gemessen werden; KoliBri-Zahlen neu |
| 1.3 | Neu aufgedeckt: Ein **einziger** Import aus dem React-Adapter lädt **alle** Komponenten. (J3) | Probe: `import { KolBadge } from '@public-ui/react-v19'` → 182 KB gzip, 63 Komponentenklassen statisch geladen; `kol-badge.js` direkt: 42 KB, 2 Klassen. `FinkBadge` aus `@fink-ui/react`: identisch 182 KB. Ursache: `"sideEffects": true` in `@public-ui/components`; der Adapter importiert alle `dist/components/kol-*.js` statisch, der Bundler darf keines verwerfen. Gegenprobe (Komponentenmodule seiteneffektfrei): 55 KB, 2 Klassen; Laufzeitprobe rendert korrekt, keine Konsolenfehler; Stichprobenseiten −70 KB (KoliBri pur + Adapter: 469 → 398 KB) bzw. −105 KB (Fink: 820 → 714 KB). | **begründet** — neue KoliBri-Schwäche, mit Fix belegt |
| 1.4 | Zeile „Frameworks“: Ark UI steht als „React“. (J2) | Ark UI gibt es für React, Vue, Solid und Svelte (so auch `VARIANTEN-AUSWAHL.md` des Experiments). Der Satz „React Aria, Ark UI und Base UI binden an React“ ist falsch. | **begründet** — korrigiert |
| 1.5 | Zeile „Gemeinde“: Zahlen nur für KoliBri und Lion, Ark UI als „klein“. (J2, J5) | `VARIANTEN-AUSWAHL.md` (05.12.): React Aria 16.110, Base UI 11.577, Ark UI 5.494, Lion 1.980 Sterne; KoliBri 292 (20.11.). Ark UI ist fast 19-mal so groß wie KoliBri. | **begründet** — Zahlen für alle |
| 1.6 | Base UI wurde als `1.0.0-rc.0` gemessen. (J2) | Das Paket heißt seit 1.0 `@base-ui/react`; stabil seit 11.12.2025, aktuell 1.9.0. Paketinhalt 1.9.0 geprüft: weiterhin **keine** Datumswahl und **keine** Tabelle, aber Avatar, Meter, Progress, Toolbar, OTP-Feld, Drawer. Seit der Messung erschienen außerdem React Aria 1.23.0 und Lion 0.28.0. | **teilweise begründet** — Messstand bleibt, Aktualität offen ausgewiesen |
| 1.7 | Tiefenblick: React-Aria-Tabelle „Prüfstandsgrenze“. (J4) | Rohdaten: „Fokus ist im Hochkontrastmodus sichtbar“ ist für React Aria **3/3 bestanden**; die Kategorie Prüfstandsgrenze ist 0. Der Satz stammt aus einem älteren Stand. | **begründet** — korrigiert |
| 1.8 | Tiefenblick: React Arias `FieldError` übernehme „weder Rollen noch aria-Merkmale“. (J2) | Code-Kommentar im Nachbau: FieldError **verkettet** die Meldung, filtert aber `role` heraus. Nur die alarmierende Rolle fehlt. | **begründet** — präzisiert |
| 1.9 | „Stencil-Laufzeit (92 KB)“ neben „514 KB gzip“. (J1) | 92 KB ist minifiziert (Tabelle „Bibliothek gegen Bibliothek“), 514 KB gzip — Einheiten vermischt. | **begründet** — Einheit genannt |
| 1.10 | Kalender: 314 Zeilen in Schritt 1, 302 in der Hochrechnung. (J1) | 314 = Kalenderquellen + ganzer Helfer `utils/shared.ts` (15) + Texte (1); die Hochrechnung verteilt Helfer nach tatsächlichen Importen. | **teilweise begründet** — Erklärung ergänzt |
| 1.11 | „Gerundet wird erst am Schluss“ — Lion „Zusammengesetzte Eingaben“ 2.390 statt 2.385. (J1) | `hochrechnung.json`: Mittelwert 238,5 → 239 gerundet, × 10. | **teilweise begründet** — Satz korrigiert (Mittelwerte ganzzahlig) |
| 1.12 | Fußnote: Lion-Bibliothek 42 KB + 13 KB + Grundlast 12 KB > gemessene 57 KB. (J3) | Die 42 + 13 KB stammen aus der Sourcemap der früheren Prüfseite (Combobox, Datei-Upload); die Stichprobenseiten laden davon nur einen Teil (+45 KB). | **begründet** — Fußnote korrigiert |
| 1.13 | „Keine Headless-Basis liefert auch nur einen Anzeige-Baustein.“ (J2) | Paketinhalte: React Aria Meter, ProgressBar, Toolbar, Heading; Base UI Avatar, Meter, Progress, Toolbar; Ark UI Avatar, Progress; Lion Icon, Progress-Indicator — jeweils ohne Gestaltung. Kein Headless-Paket liefert Alert, Badge, Card. | **teilweise begründet** — „Verhalten für 2 bis 4 der 15, ohne Gestaltung“ |
| 1.14 | Reproduzierbarkeit der Ladewerte. (J1) | Nachmessung derselben Seiten: alle Headless-Werte **exakt** gleich; Fink-Seiten +28 KB (542 statt 514 KB leer), vermutlich andere Auflösung der Fink-Abhängigkeiten. | **teilweise begründet** — Abweichung ausgewiesen |

**Einigung Runde 1:** Uneins war die Jury nur bei 1.2. J5 wollte die 514 KB als „Realität, die Fink-Nutzer laden“
stehen lassen; J3 hielt dagegen, dass ein Vergleich der **Basen** nicht die Paketierung einer Anwendung messen darf.
Konsens: Beide Zahlen bleiben, aber getrennt benannt — „Fink 0.1.1 wie ausgeliefert (alle Themes)“ und „KoliBri mit
einem Theme“ — und die Bündelung aller Themes ist ein Optimierungshebel **für Fink**, nicht eine Schwäche von KoliBri.

---

## Runde 2 · Methodik und Modell (geprüft am Stand nach Runde 1)

| # | Einwand (wer) | Beleg | Urteil |
| --- | --- | --- | --- |
| 2.1 | Zirkularität: Die Vorgabe **ist** das Verhalten der Fink/KoliBri-Komponente; „KoliBri besteht 53 von 53“ ist damit kein Qualitätsbeleg. Der Report nennt den Prüfstand „unabhängig“. (J4, J1) | `stichprobe.manifest.mjs`: „Die Vorgabe je Komponente ist das Verhalten der Fink-Komponente.“ Unabhängig sind nur axe-core, Reflow und Konsolenfehler. Beispiel: die alarmierende Rolle der Feldmeldung ist eine KoliBri-Entscheidung, kein WCAG-Muss. | **begründet** — offen benannt, „unabhängig“ gestrichen |
| 2.2 | Hochrechnung uneinheitlich: Headless-Spalten rechnen den Mittelwert eines **übernommenen** Bausteins auch auf die **eigenen** Fink-Komponenten hoch (z. B. Tour, Menü, Transfer-Liste zum Preis eines Dialogs bzw. einer Tabelle); bei der Anzeige-Schicht dagegen wird der echte Eigenaufwand angesetzt. (J1) | Drei Modelle durchgerechnet (`nachmessung/modelle.py`): **A** wie im Report: 11.228–11.950 Zeilen. **B** einheitlich (eigene Komponenten kosten auf jeder Basis so viel wie auf KoliBri): 13.004–13.452. **C** Headless-freundlich (die 15 übernommenen Anzeige-Bausteine kosten nur so viel wie ein Pflichtfeld): 10.570–11.322. | **begründet** — Spanne statt Punktwert |
| 2.3 | Die KoliBri-Spalte zählt 0 Zeilen Gestaltung, obwohl Fink KoliBri umstylt. (J2) | Fink-Theme = `@public-ui/theme-default` + Fink-Overrides; gezählt **173 Zeilen** Overrides in 13 Theme-Schlüsseln (Fink 0.1.6), dazu die Tokens, die alle Varianten teilen. Mit Overrides: 7.708 statt 7.535. | **teilweise begründet** — ausgewiesen; ändert das Ergebnis nicht |
| 2.4 | Die Nachbauten bilden nur den geprüften Ausschnitt nach (Tabelle ohne Blättern, Auswahl, Spalteneinstellungen; Kalender ohne alle Optionen). (J2, J5) | Nachbau-Quellen gelesen. Volle Funktionsgleichheit kostet auf Headless-Basen mehr, nicht weniger. | **teilweise begründet** — als Grenze benannt, wirkt zugunsten der Headless-Werte |
| 2.5 | Lade-Fazit vergleicht nur leere Seiten. (J3) | Volle Seite „alle Bausteine“: Fink 0.1.1 791 KB; KoliBri pur ein Theme 237 KB (WC) / 469 KB (React-Adapter); Lion 57, Base UI 100, Ark UI 129, React Aria 166 KB. | **begründet** — volle Seiten im Fazit |
| 2.6 | „Skalierbarkeit: 1.927 → 196 KB über Versionen“ steht unkommentiert neben 868 KB heute. (J3, J5) | Die 196 KB sind KoliBri 4.7.0-rc.1 pur (zwei Komponenten); die 868 KB sind das Fink-Paket mit allen Themes. Kein Widerspruch der Basis, aber ein Rückschritt der Paketierung. | **begründet** — eingeordnet |
| 2.7 | „Kurze Wege beim Träger“ als Stärke, obwohl Meldung und Umsetzung von derselben Person stammen. (J5) | Report sagt es selbst. Ein Selbstbeleg ist kein Beleg. | **begründet** — aus den Stärken gestrichen |
| 2.8 | „Geprüfte Barrierefreiheit“ nur bei KoliBri; React Aria wird mit Screenreadern getestet. (J4) | React Aria dokumentiert Tests mit VoiceOver, JAWS, NVDA und TalkBack je Komponente. Das KoliBri-Prüfverfahren ist BITV-orientiert und laufend, kein abgeschlossenes Zertifikat. | **begründet** — beidseitig benannt |
| 2.9 | Codezeilen ≠ Aufwand; KI-gestützte Nachbauten. (J5) | Im Report benannt. | **unbegründet** — bleibt, wie es ist |

**Einigung Runde 2:** Uneins war die Jury bei 2.2. J2 hielt Modell B für zu KoliBri-freundlich, weil Ark UI viele
Fink-Eigenkomponenten mitliefert (Tour, Steps, TOC, Carousel, Rating, PIN-Eingabe, Tags-Input, Datei-Upload,
Segment-Group, Splitter); J1 hielt Modell A für zu Headless-freundlich, weil der Dialog der einfachste Vertreter
seiner Art ist. Konsens: **Kein Modell ist „das richtige“**; der Report nennt die Spanne **2.900 bis 5.900 Zeilen
Mehraufwand** (Untergrenze Modell C abzüglich 173 Zeilen Fink-Overrides, Obergrenze Modell B) und zitiert die
Modell-A-Werte nur noch als „Modell des Berichts“. Die **Richtung** ist in allen drei Modellen gleich.

---

## Runde 3 · Gesamturteil und Optimierungsplan (geprüft am Stand nach Runde 2)

| # | Einwand (wer) | Beleg | Urteil |
| --- | --- | --- | --- |
| 3.1 | „Ist KoliBri die beste Basis? Nach diesen Messwerten ja.“ ist zu stark. (J1, J2) | Der Messwert trägt „weniger eigener Code“ (robust), nicht „beste Basis“ — die Lade-Größe spricht dagegen, das Ökosystem ebenfalls. | **begründet** — auf das Anforderungsprofil von Fink eingegrenzt |
| 3.2 | „Einzige Basis, die framework-übergreifend …“ und Framework-Argument. (J2) | Lion ist ebenfalls Web Components; Ark UI deckt vier Frameworks ab (ohne Angular, ohne reines HTML). KoliBri ist im Vergleich die einzige Basis **mit Gestaltung**, die Angular, Vue, React und reines HTML bedient. | **teilweise begründet** — präzisiert |
| 3.3 | Zahlen in „Das Wichtigste zuerst“, Fazit und Grenzen müssen nach den Korrekturen übereinstimmen. (J1) | Gegengelesen: Code-Spanne, Lade-Werte, Prüfzahlen, Versionen. | **begründet** — angeglichen |
| 3.4 | Die Optimierungshebel müssen nach Wirkung sortiert, gemessen und dem richtigen Adressaten (KoliBri oder Fink) zugeordnet sein. (J5) | Siehe Plan unten. | **begründet** — Plan neu |
| 3.5 | `kol-input-file` (144 von 175 CSS-Zeilen) stammt aus der Vorgängermessung mit KoliBri 4.x. (J3) | In 5.0.0-beta.3 nicht erneut gemessen. | **teilweise begründet** — mit Prüfvermerk |

**Einigung Runde 3:** J5 wollte das Gesamturteil „KoliBri ist die bessere Basis für Fink“ ohne Einschränkung; J2
bestand darauf, dass ein React-Team mit Fokus Daten und Datum mit React Aria oder Ark UI schneller ist. Konsens: Das
Urteil gilt **für das Anforderungsprofil von Fink** (vier Framework-Welten, BITV-Pflicht, breites Set mit
Gestaltung) und ist an die Behebung der Lade-Hebel K1 und F1 gebunden; für ein reines React-Produkt mit eigenem
Design-Team ist es ausdrücklich nicht gefällt.

### Gesamturteil der Jury (einstimmig)

1. **Eigener Code:** Der KoliBri-Weg braucht für die 97 Fink-Komponenten **2.900 bis 5.900 Zeilen weniger** als jede
   Headless-Basis. Grund ist nicht bessere Logik — die liefern React Aria, Ark UI und Lion bei Datum und Tabellen
   tiefer —, sondern dass KoliBri Gestaltung, Hochkontrastmodus, Rollen und Verkettung in 50 Bausteinen fertig
   mitbringt. Robust in allen drei Modellen.
2. **Verhalten und Barrierefreiheit:** Alle Basen erfüllen die Vorgabe stabil. Weil die Vorgabe KoliBris Verhalten
   ist, ist das ein Gleichstand, kein Vorsprung für KoliBri.
3. **Lade-Größe:** KoliBri ist schwerer, aber weit weniger als der Report behauptete. Volle Seite mit allen
   Bausteinen: KoliBri pur mit einem Theme 237 KB gegen 57 (Lion) bis 166 KB (React Aria) — **+70 bis +180 KB**,
   nicht +625 bis +734 KB. Der Rest ist Fink-Paketierung (alle Themes gebündelt) und der React-Adapter
   (lädt alle Komponenten).
4. **Ökosystem:** KoliBri ist die mit Abstand kleinste Gemeinde (292 Sterne gegen 1.980 bis 16.110).
5. **Wie die Umsetzung auf den anderen Basen gewesen wäre:** Auf **React Aria** am schnellsten bei Kalender und
   Tabelle, aber React-only und ohne jede Gestaltung; auf **Ark UI** mit den meisten fertigen Bausteinen für Finks
   Eigenkomponenten, aber ohne Tabelle und Angular; auf **Lion** framework-übergreifend und am leichtesten, aber
   ohne Tabelle und mit Nacharbeit im Schatten-DOM; auf **Base UI** (auch in 1.9) ohne Datumswahl und Tabelle. In
   jedem Fall wären Gestaltung, Hochkontrastmodus und 35 bis 37 Anzeige-Bausteine Eigenarbeit gewesen.

## Optimierungsplan für KoliBri (und für Fink)

Sortiert nach gemessener Wirkung. „Gemessen“ heißt: in dieser Nachmessung belegt; „geschätzt“ heißt: aus
Paketinhalten abgeleitet, noch nicht als Build belegt.

| Prio | Adressat | Hebel | Beleg und Wirkung | Status |
| --- | --- | --- | --- | --- |
| **K1** | KoliBri | `"sideEffects"` in `@public-ui/components` auf die wirklich seiteneffektbehafteten Dateien begrenzen (Loader, globales CSS), damit `dist/components/*.js` tree-shakebar wird. Alternativ: Adapter mit Unterpfaden je Komponente. | Ein Import aus `@public-ui/react-v19` lädt heute alle 63 Komponentenklassen (182 KB gzip); mit Fix 55 KB. Seiten: −70 KB (KoliBri + Adapter), −105 KB (Fink). Laufzeitprobe grün. Betrifft auch die Vue- und Angular-Adapter (gleiche Bauart, nicht gemessen). | gemessen |
| **K2** | KoliBri | Theme-Stile je Komponente nachladen statt das ganze Theme beim Registrieren. | Das Default-Theme lädt Stile aller ~47 Komponenten vorab (Chunk 93 KB gzip auf der leeren Seite); eine Seite mit vier Bausteinen braucht davon einen Bruchteil (Vorgängermessung 4.6: 84 von 975 KB roh). Erwartet: −60 bis −75 KB. | geschätzt |
| **K3** | KoliBri | Datumswahl als Kernbaustein (Kalender-Raster mit Markierungen, Sperrtagen, Grenzen in `kol-input-date`). | Größter Eigenbaustein von Fink (314 Zeilen). React Aria, Lion und Ark UI liefern die Logik; React Aria 205, Lion 195, Ark UI 228 Zeilen. | gemessen |
| **K4** | KoliBri | Fehlende Bedien-Bausteine aufnehmen, die Ark UI fertig mitbringt: Tag-Eingabe, Einmalcode, Segment-Auswahl, Splitter, Stepper, Tour, Bewertung, Karussell. | Finks „Zusammengesetzte Eingaben“ kosten 1.117 eigene Zeilen in sechs Komponenten; Issues #11658 bis #11662 (otp-input, skeleton, segmented, splitter) liegen vor. | gemessen (Zeilen), Aufnahme offen |
| **K5** | KoliBri | `kol-input-file` mit Drop-Zone und Dateiliste. | 144 von 175 CSS-Zeilen des Fink-Bausteins (Stand KoliBri 4.x); in 5.0 erneut zu prüfen. | Prüfvermerk |
| **K6** | KoliBri | Prüfnachweise offenlegen: Screenreader-Matrix je Komponente (wie React Aria) und Abschluss des BITV-orientierten Verfahrens. | Heute ist „geprüft“ ein Verfahren, kein veröffentlichter Nachweis je Komponente. | Prozess |
| **K7** | KoliBri | Ökosystem: Beispiele, Starter, Rezepte, Sichtbarkeit. | 292 Sterne gegen 1.980 bis 16.110. | Prozess |
| **K8** | KoliBri | Idee: Fokus- und Tastaturmuster (Fokusfalle, Roving Tabindex) als exportierte Helfer. | Nicht gemessen. | Idee |
| **F1** | Fink | Themes als getrennte Pakete; der Kern registriert nur das Fink-Theme. | Fink-Kernchunk bündelt 3 KoliBri-Themes (~166 KB gzip) und 14 Marken-Themes. Leere Seite: Fink 542 KB gegen KoliBri + Adapter + ein Theme 197 KB — **−345 KB** sind Paketierung, nicht Basis. | gemessen |
| **F2** | Fink | Laufzeit-Farbauflösung im `fink-chip` (37 Zeilen) auf `_variant` umstellen. | Seit KoliBri 4 entbehrlich. | Aufräumen |

### Erwartetes Bild nach K1, K2 und F1

Volle Seite mit allen Bausteinen der Stichprobe: Fink heute 791 KB (Messung) bzw. 820 KB (Nachmessung). Nach F1 nahe
KoliBri + Adapter + ein Theme (469 KB), nach K1 398 KB (gemessen), nach K2 geschätzt 325 bis 340 KB; ohne
React-Adapter (Web Components) heute schon 237 KB. Zum Vergleich React Aria 166 KB, Ark UI 129 KB.

---

## Nachtrag · Pflegeanteil und die Rolle von KI (06.12.2026, nicht von der Jury geprüft)

Auf Hinweis des Auftraggebers ergänzt: Der Zeilenvergleich misst nur den Bau. Jede eigene Zeile bleibt dauerhaft bei
Fink: Sie wird gepflegt, bei jedem Update der Basis neu geprüft, bei Fehlern selbst behoben und gegenüber den
Nutzenden verantwortet, auch für Barrierefreiheit. Der Report hat dafür einen eigenen Abschnitt („Schritt 6 ·
Pflegeanteil“), der bisherige Schritt 6 ist jetzt Schritt 7.

- Fink baut, pflegt und verantwortet auf KoliBri 47 von 97 Bausteinen selbst, auf jeder Headless-Basis alle 97.
  Quelle: Hochrechnung (`eigen` und `n` je Art in `website/src/site/headless-ergebnis.ts`).
- Eigener Code, dauerhaft zu pflegen: 7.535 Zeilen (7.708 mit Overrides) gegen 10.570 bis 13.452 auf den
  Headless-Basen (Modelle A bis C). Alle Zeilen ohne Tests: gezählt sind nur die Quellen der Bausteine (Logik,
  Gestaltung, Helfer, deutsche Texte).
- KI: Alle Nachbauten sind KI-gestützt mit Fink als Vorlage entstanden. Schreiben ist damit kein Engpass mehr;
  Gewissheit entsteht dadurch nicht. Die Nachbauten bestanden, weil eine geprüfte Vorlage den Maßstab setzte.
  Automatische Prüfungen (axe-core, Verhaltenstests) decken nur einen Teil ab, Screenreader-Bedienung und Texte im
  echten Einsatz prüft ein Mensch, und die Verantwortung bleibt beim ausliefernden Team.
- Der menschliche Anteil hängt an den Bausteinen, die vorgegeben, durchgesehen, mit Hilfsmitteln geprüft und
  freigegeben werden müssen: 47 auf KoliBri gegen 97, rund doppelt so viele. Ein Aufwand in Personentagen ist nicht
  gemessen.

## Nachmessung und Proben

Alle Dateien in `nachmessung/`. Sie laufen im Ordner `experiments/basis-vergleich` des Archiv-Branches
`analysen/stichprobe-sieben` (Abhängigkeiten dort; zusätzlich `@public-ui/react-v19@5.0.0-beta.3`):

```bash
corepack pnpm@10.34.5 install --ignore-workspace
node node_modules/vite/bin/vite.js build --config vite.ein-theme.config.ts
node scripts/ein-theme-messen.mjs
SE=1 node node_modules/vite/bin/vite.js build --config vite.ein-theme.config.ts
SE=1 node scripts/ein-theme-messen.mjs
```

- `src/ein-theme`, `seiten/ein-theme`: KoliBri 5.0.0-beta.3 + `@public-ui/theme-default` (ein Theme) mit KoliBris
  React-Adapter; `src/ein-theme-wc`, `seiten/ein-theme-wc`: dasselbe als reine Web Components mit Lazy-Loader.
- `results/ein-theme.json`: Nachmessung aller Stichprobenseiten (Headless-Werte exakt reproduziert);
  `results/ein-theme-se.json`: dieselben Seiten mit seiteneffektfreien Komponentenmodulen (Fix K1).
- `fink-0.1.7/`: Nachmessung der Fink-App mit KoliBri 5.0.0-beta.5 und der `sideEffects`-Liste (Simulation von
  Fink 0.1.7): −165 KB Start-JS gzip (−24 %); dazu die Befunde für den Release (Toast, ein Theme).
- `probe/`: Tree-Shaking-Proben (`a`–`f`, Auswertung `statisch.cjs`), Laufzeitprobe (`g-render`, `render-check.mjs`),
  Theme-Zählung (`theme-extract.cjs`, `theme-zeilen.mjs`, `overrides-zeilen.mjs`, `theme-gzip.cjs`).
- `modelle.py`: die drei Hochrechnungsmodelle aus Runde 2.

Nicht nachgemessen: die Prüfungen (Verhalten, axe) für „KoliBri pur, ein Theme“ — gemessen wurden dort nur die
geladenen Bytes und dass die Komponenten rendern.
