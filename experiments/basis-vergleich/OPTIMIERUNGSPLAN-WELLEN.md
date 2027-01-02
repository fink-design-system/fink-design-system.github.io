# Optimierungsplan in Wellen: KoliBri-Render-Performance (fortlaufend)

Stand 02.01.2027. Ziel: Die Render-Regression von 5.1.0-rc.2 gegen 4.5.0 (+8,0 % bei 450 Elementen,
+12,4 % bei 900 gemischt, Pi 5) zurückholen — getrennt vom Size-Track (der ist erledigt: PR #12141,
−14,5 % Theme-dist). Dieser Plan ist die fortlaufende Arbeitsgrundlage: Erkenntnisse, Testsuiten und die
Wellen mit Gates. Ergebnisse hängen an KOLIBRI-OPTIMIERUNG.md, der Gesamtreport an
GESAMT-REPORT-RENDER-REGRESSION.md.

## 1. Grundlage: Messstand und Erkenntnisse (alle nachgemessen, nicht geschätzt)

**Regression** (Pi 5, Gate-Lauf 01.01., 10 Blöcke je Version, Kontrolldoppel bestanden):

| | 4.5.0 | 5.1.0-rc.2 | Rückstand |
| --- | ---: | ---: | ---: |
| Rendern 450 El. | 538 ms | 581 ms | +43 ms (+8,0 %) |
| Rendern 900 El. gemischt | 1.046 ms | 1.176 ms | +130 ms (+12,4 %) |
| Durchsatz 450 El. | 836 El./s | 775 El./s | −61 El./s |

**Komponenten-Zerlegung** (`typ-bisect.mjs`, je Typ 150 Elemente): input-text +171 µs/El. (größter
Posten, +25,6 ms im Block), heading +106 µs/El. (+16 ms), badge +109, button +51; **quote −110 µs und
progress −92 µs sind in rc.2 SCHNELLER** — die Regression ist komponentenspezifisch, keine Kern-Strafe.

**Entkräftet** (je mit Nachmessung — diese Wege sind tot, nicht wieder öffnen):

| Kandidat | Entkräftung | Beleg |
| --- | --- | --- |
| DOM-Menge | Knotenzählung: 2.400 = 2.400 Shadow-DOM-Knoten (450 El.); input-text 1.650 → 1.500 (weniger) | `dom-zaehlung.mjs` |
| CSS-Regeln/-Bytes (Layout-Ursache) | Sheets 3 = 3, Regeln +0,2 %, Bytes −17 % (komprimiert) | `stylesheet-zaehlung.mjs` |
| contrast-Modul neu | existiert in 4.5.0 (6 Referenzen im Badge-Entry), nur Chunk-verschoben | Bundle-Kontext-Grep |
| Stencil-Runtime 4.38.3 → 4.45.3 | Reverse-Bisect: 4.5-Code mit 4.45.3 rendert gleich schnell/schneller | typ-bisect + Build-Varianten |
| Render-Pässe je Element | Aufrufzählung: setAccessor 18,67 vs 19,0, createElement 7,33 vs 7,0, Attribut-Verteilung wortgleich | `aufruf-zaehlung.mjs` |
| Listener-Registrierung als dominante Ursache | deferred-Patch misst keinen belastbaren Gewinn (4,1 %/2,1 %, im Toleranzbereich) — die Registrierungen sind real (16 vs 2,33 je Element), aber ihre Zeit trägt die Differenz nicht | deferred-Patch `perf/host-events-deferred` |
| Prop-Watcher-Pfad (#11722/#11684) | Watcher auf `setRenderProp` (4.5-Weg) misst identisch (0,408 vs 0,406-0,409) | heading-diag |

**Bewiesener Posten:** die Basis-Klassen-Struktur der 5.x — die 4.5.0-Basisklasse im rc.2-Build halbiert
den heading-Rest (+17,1 % → +9,4 %; Branch `perf/basis45-diag`). Und: der props-from-config/BemRootNodeFC-
Mechanismus (−28 µs/El. heading, Branch `perf/heading-resolve-diag`).

**Unverändert offen:** heading-Rest ~81 µs/El. (nach den drei Diagnose-Patches), Form-Field-Layout
(100 → 128 ms, CSS-Menge entkräftet — Rest-Ursache in der Feld-DOM-Geometrie oder im Interaktions-Wiring),
die Feld-Rückstände input/badge/button.

## 2. Testsuiten (je Optimierungsschritt Pflicht)

**Mess-Suite (Performance-Gate)** — `scripts/perf-inprocess-5.1.mjs`:
- In-Process, eine Chromium-Instanz je Serie, Blöcke rotierend, 3 Warmup verworfen, ≥ 10 Blöcke wertet
  (`ROUNDS=13` auf dem Pi).
- **Kontrolldoppel 4.5-ctrl ±5 %** = Notausstieg-Gate; Ergebnis nur gültig, wenn bestanden (`gueltig: true`).
- Zusatz-Slots per CLI, Messports per `PORTBASIS` verschiebbar. Messmaschine Pi 5 (ruhend — Load vor
  jedem Lauf prüfen), `PW_CHROMIUM=/usr/bin/chromium`.
- Absolute Werte nur innerhalb eines Laufs vergleichbar; Mac/Pi nicht mischbar; Cross-Day-Vergleiche
  verboten (Faktor-3-Schwankung dokumentiert).

**Rückfall-Gates (je Code-Patch, vor dem Merge)**:
1. a11y-Suite des KoliBri-Klons (Playwright/axe, voll).
2. Visuelle Snapshots, Zero-Delta (Docker-Pipeline).
3. Unit-Tests + Snapshots der packages/components.
4. Size-Gate #11625 (keine Größen-Rücknahme der 5.x-Gewinne: ≤ 136 KB gzip Integrationsseite).

**Diagnose-Suiten (Ursachensuche, keine Zeitwerte)**:
- `typ-bisect.mjs` — Rückstand je Komponententyp isolieren (ms/El., Kontrolldoppel-Pflicht auch hier).
- `aufruf-zaehlung.mjs` — Stencil-Funktionsaufrufe je Element in PROD-Bundles (route-Interception).
- `dom-zaehlung.mjs` / `klasse-zaehlung.mjs` / `stylesheet-zaehlung.mjs` — DOM-Knoten, Klassen, Sheets/
  Regeln/Bytes je Version.
- `listener-bisect.mjs` — addEventListener-Registrierungen (Zählung gültig; Zeitvergleiche mit Wrapper
  sind verboten — Faktor-4,5-Verzerrung).
- `profil.mjs` — CPU-Verteilung, nur unminified Builds aussagekräftig.

**Diagnose-Regel:** Jedes Diagnose-Zeitergebnis braucht denselben Lauf-Kontroll-Rahmen wie die Mess-Suite;
Zählungen sind gate-frei. Ein bewiesenes „nicht die Ursache" wird in KOLIBRI-OPTIMIERUNG.md als
Entkräftung festgehalten — entkräftete Wege nicht wieder öffnen.

## 3. Wellen

### Welle 1 — Kontroll-Basis absichern (kein Code, ½ Tag)
1. Kontrolldoppel-Nachtrag für die drei Diagnose-Messungen, die ohne 4.5-ctrl liefen (SpanFC-Rückport,
   applyProp-Watcher, resolveFcProps-Weg): je Variante ein Lauf mit 4 Slots (4.5, rc.2, Variante, 4.5-ctrl),
   Pi ruhig. Ergebnis: die „bewiesenen Posten" (resolveFcProps −28 µs) sind erst danach belastbar.
2. Erwartung: Bestätigung; Abweichung > ±5 % → Variante verwerfen, Entkräftung bleibt.
**Gate:** Alle drei Varianten mit bestandenem Kontrolldoppel oder als verworfen dokumentiert.

### Welle 2 — Basis-Struktur (der bewiesene Pfad: Basis-Klasse halbiert den heading-Rest)
1. Basis-Delta-Diff in Methoden zerlegen (Basis-Diff: stateLess, rawProps, renderProps/seed, requiredSet,
   applyProp, renderProp-Getter-Kette) und je Mechanismus als Diagnose-Patch deaktivieren/ersetzen,
   Kontroll-Lauf je Variante (Mess-Suite + Diagnose-Regel).
2. Ziel: Die ~23 µs/El.-Stelle in der rc.2-Basisklasse auf eine Methode festnageln.
3. Optimierungs-Patch: Die Stelle cache/vereinfachen (Muster: wie seed-cache — je Config statt je Instanz),
   ohne #11449/#11475/#11722-Semantik zu brechen (die Mechaniken sind Features).
**Gate:** heading ≤ 0,33 ms/El. (+10 %) und input unverändert verbessert; alle vier Rückfall-Gate grün.
**Abbruch:** Wenn kein Methoden-Delta > 10 µs isolierbar ist — dann ist der Preis verteilt und nur durch
Schicht-Reduktion (Design-Entscheidung) hebelbar → Welle 4 vorziehen.

### Welle 3 — heading-Rest (~81 µs/El. nach Welle 2)
1. Basis-Lifecycle-Bisect: `connectedCallback`/Bootstrap-Delta 4.5 → rc.2 je Abschnitt deaktivieren
   (HeadingFC-Umfeld ist entkräftet — der Rest sitzt außerhalb der bisher gepatchten Stellen).
2. Je Abschnitt Mess-Gate + Rückfall-Gate; je Ergebnis Entkräftung oder Patch.
**Gate:** heading ≤ 0,31 ms/El. oder dokumentierte Entkräftung aller Abschnitte.

### Welle 4 — Form-Field-Layout + Feld-Rückstände (900-Block)
1. Layout-Bisect: die Feld-DOM-Geometrie (Struktur/Dimensionierung der Feld-Struktur zwischen den
   Versionen) isolieren — CSS-Menge ist entkräftet, DOM-Knotenzahl ist kleiner in rc.2.
2. Feld-Rückstände (input +171 µs, badge +109, button +51): je Komponente Quell-Diff 4.5 → rc.2 mit den
   Beweisen aus den Wellen 2/3.
**Gate:** 900er-Layout ≤ 105 ms; pixelgleich.

### Welle 5 — Size-Track (getrennt, kein Render-Ziel)
1. PR #12141 (FA-Entfernung) begleiten (Review/CI bei public-ui/kolibri).
2. „Theme nur für genutzte Komponenten" (−19-24 KB gzip, API-Entscheidung) — separater PR.
3. ReusePerformance.tsx Renderzeit-Spalte korrigieren (Doku-Fix, Website).

## 4. Regeln für alle Wellen

- Jede Änderung: eigener Branch im KoliBri-Worktree `kolibri-perf`, ein Commit je Diagnose/Optimierung,
  Mess-Suite + Rückfall-Gate vor dem „fertig".
- Entkräftete Wege werden dokumentiert und nicht wiederholt (diese Datei + KOLIBRI-OPTIMIERUNG.md).
- Kein Push, kein PR ohne Freigabe; Diagnose-Branches bleiben lokal.
- Build-Rezepte: Icons vor components-Build; pnpm 10 (`CI=true`) für 4.5.0-Builds, pnpm 12 für rc.2;
  unminified Builds nur fürs Profiling.

## Wellen-Status nach Phase 2 (02.01.2027)

- **W1** Kontrolldoppel-Nachtrag: erledigt — die Diagnose-Läufe dieser Phase liefen mit 4.5-ctrl.
- **W2** Basis-Struktur: überholt durch die optimierte Kette — Seed-/Defaults-/Kontrast-Cache gemerged (rc.3), JS-Self-Time im gemischt-Block unter 4.5 (Prod-Profil).
- **W3** heading-Rest: verdrängt durch die Gesamtbewertung — die JS-Rest-Zuwächse sind breit verteilt (Prod-Profil, kein Single-Hotspot).
- **W4** Form-Field-Layout: Entkräftung zahlenbasiert (Vermessung: 0 Differenzen im Komponenten-DOM, computed Properties identisch; Layout/Stil-Delta = nicht-JS-Phasen).
- Listener-Posten: passive-Erweiterung entkräftet (perf/phase2 53efc11ee2), Entwurf um Messwerte ergänzt.
