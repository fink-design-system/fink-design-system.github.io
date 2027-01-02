# Gesamtreport: KoliBri-Render-Regression 4.5.0 → 5.1.0-rc.2

Stand 02.01.2027. Bericht über die Optimierungsphasen 0–2 (Auftrag vom 01.01.2027, Freigaben „dann weiter“
und „Optimiere alles“). Messmaschine: Raspberry Pi 5 (aarch64, 4 Kerne, ruhend, Chromium 156, node 22.24.0,
System-Chromium via `PW_CHROMIUM`). Die Absolutwerte der Mac-Läufe vom 01.01. Morgen sind nicht mischbar und
separat gekennzeichnet. Frage des Auftrags: Rendert 5.1.0-rc.2 langsamer als 4.5.0 — und warum?

## Ergebnis in einem Absatz

Die Regression ist **dreifach unabhängig bestätigt** (Mac In-Process +8/+7 %, Pi 5 +8,0/+12,4 %,
fix-order-Neumessung vom 31.12.: 271→320 ms bei 450 Elementen) und **komponentenspezifisch**: kol-heading
+35,6 % ms/El., input-text +10,0 %, badge +9,2 %, button +6,1 % — während kol-quote in rc.2 SCHNELLER ist
(−13,9 %) und kol-progress unverändert (−0,8 %). Fünf Ursachen-Kandidaten sind mit Nachmessungen
**entkräftet**; ein bewiesener Optimierungs-Posten steht (resolveFcProps/BemRootNodeFC-Schicht, −28 µs je
Element bei heading); ein Size-PR ist eingereicht (public-ui/kolibri #12141, −14,5 % Theme-dist). Die
verbleibende Ursache (~81 µs/El. Rest in der heading-Kette) verlangt einen Code-Bisect in der
components-Codebasis.

## Phase 0 — Mess-Ökosystem (Commit abcb772, erweitert fc88a03)

- In-Process-Protokoll (`scripts/perf-inprocess-5.1.mjs`): eine Chromium-Instanz je Serie, Blöcke interleaved
  mit rotierender Reihenfolge, 3 Warmup-Blöcke verworfen, **Kontrolldoppel 4.5-ctrl mit ±5 %-%-Gate als
  Notausstieg** (Gates 2,1 %/2,7 % beim Erstlauf; ein Last-Lauf um 10:05 Uhr brach korrekt am Gate ab und wurde
  verworfen), Durchsatz in Elementen/s.
- Messmaschine Pi 5 — der Mac war teils last-behaftet (Faktor-3-Schwankung derselben Version dokumentiert).
- `kolibri-lokal.mjs` bindet lokale KoliBri-Checkouts ein; dev-baseline (Tag 5.1.0-rc.2) validiert gegen npm:
  **0,6 % / 0,4 %** — lokale Builds sind als Messbasis gültig.
- Gate-Lauf (10 Blöcke je Version): Regression **+8,0 % (450 Elemente: 538 → 581 ms)** und **+12,4 % (900
  gemischt: 1.046 → 1.176 ms)**, beide Median-Deltas außerhalb der Streuspannen.

## Phase 1 — Ursachenprofil und erste Entkräftungen (Commits fc88a03, e645e36)

- CPU-Profil (`profil.mjs`, unminified Builds der Tags 4.5.0 und 5.1.0-rc.2, Sampling 200 µs): Die Spitzen
  sitzen bei Stencil-DOM-Funktionen (setAccessor/createElement/updateElement), Stylesheet-Injektion,
  addEventListener. Die Funktionsnamen wurden per Bundle-Kontext aufgelöst.
- **Entkräftet durch Nachmessung**: „mehr DOM“ (Knotenzählung: 2.400 = 2.400 Shadow-DOM-Knoten bei 450
  Elementen; Form-Fields in rc.2 sogar kleiner, 1.650 → 1.500) und „contrast neu“ (existiert in 4.5.0, nur
  Chunk-verschoben — Sampling-/Bündelungs-Artefakt).

## Phase 2 — Aufrufzählung, Deltas-Bisect, Komponenten-Bisect (Commits a74db0a, 953dc62, 0c0adfa)

### Aufruf- und Attribut-Zählung (`aufruf-zaehlung.mjs`, Prod-Bundles, route-Interception)

- setAccessor **18,67 vs 19,0** Aufrufe je Element, createElement 7,33 vs 7,0, updateElement 0 — und die
  Attribut-Verteilung wortgleich (class 1.800 je Block, dann die SVG-Attribute). **„Mehr Render-Pässe“ ist
  entkräftet** — bei identischer DOM- und Aufruf-Arbeit ist die Differenz Ausführungszeit.
- `render-zaehlung.mjs` (MutationObserver) bewies nebenbei: das Initialrendering läuft **synchron** beim
  Upgrade; die Observer-Variante ist als Messung verworfen.

### Reverse-Bisect der Stencil-Runtime

rc.2-Quelle ist mit Stencil 4.38.3 nicht baubar (braucht `setTagTransformer`) — umgekehrt: 4.5.0-Quellcode mit
@stencil/core **4.45.3** (nur ein typseitiger Diagnose-Patch `ariaDescribedBy?: string`): 450 Elemente
**+2,9 %**, 900 gemischt **−1 %**. Das Runtime-Upgrade 4.38.3 → 4.45.3 ist **nicht die Ursache**.

### Deltas-Bisect: Host-Events entkräftet (`listener-bisect.mjs`, Commit 953dc62)

- Registrierungs-Differenz gemessen: **16 gegen 2,33 addEventListener je Element** (gemischt) — nur
  Bedienelemente (button/badge/input); heading/progress/quote registrieren 0 in beiden Versionen. ADR-021
  (`utils/host-events.ts`, #12137) registriert 24 Listener im Konstruktor (4 Fokus + 1 click + 19
  CONTROL_EVENTS) plus dynamisch silenced/relayed.
- Zwei Messläufe mit addEventListener-Wrapper sind **ungültig** (Instrumentation verlangsamte die Seite um
  Faktor 4,5; beide brachen am Kontrolldoppel ab, `gueltig: false` im JSON).
- Der saubere Test: deferred-Patch (Branch `perf/host-events-deferred`, Commit f7a6c93e47 — CONTROL_EVENTS
  registrieren erst bei der ersten Fokus-/Zeiger-Phase des Hosts, idempotent). Mess-Gate (normales Protokoll):
  450 Elemente 566,6 vs 574,0 ms (4,1 %, im Toleranzbereich), 900 gemischt 1.122,5 vs 1.137,9 ms (2,1 %).
  **Die Listener-Registrierung trägt die Render-Differenz nicht — als Ursache entkräftet**; der Branch bleibt
  als dokumentierter Befund, kein PR daraus.

### Komponenten-Bisect (`typ-bisect.mjs`, Commit 0c0adfa)

Der Rückstand ist **komponentenspezifisch** (alle Typen einzeln gemessen, 150 Elemente, Gate bestanden):

| Typ | 4.5.0 ms/El. | 5.1.0-rc.2 | Rückstand |
| --- | ---: | ---: | ---: |
| kol-heading | 0,298 | 0,404 | **+35,6 %** |
| kol-input-text | 1,709 | 1,880 | +10,0 % |
| kol-badge | 1,180 | 1,289 | +9,2 % |
| kol-button | 0,831 | 0,882 | +6,1 % |
| kol-progress | 11,475 | 11,383 | −0,8 % |
| kol-quote | 0,793 | 0,683 | **−13,9 %** |

kol-quote ist in rc.2 schneller — die „Kern-Strafe“-These ist zerlegt. Heading-Kette schrittweise isoliert
(je Schritt Diagnose-Patch, Build, heading-only-Messung):

| Diagnose | heading ms/El. | Lesart |
| --- | ---: | --- |
| rc.2 unverändert | 0,406–0,409 | Referenz |
| SpanFC auf die 4.5.0-Renderlogik zurück | 0,409 | **SpanFC entkräftet** |
| Watcher auf `setRenderProp` statt `applyProp` | 0,408 | **Prop-Phase entkräftet** |
| HeadingFC ohne `resolveFcProps`/`BemRootNodeFC` | **0,380** | **bewiesener Posten: −28 µs/El. (≈7 %)** |

### Size-Optimierung (eingereicht)

**public-ui/kolibri PR [#12141](https://github.com/public-ui/kolibri/pull/12141)** (Branch
`perf/prune-fa-from-global`, Base release/5, Commit 069acab4cd): Font-Awesome-Glyphen aus dem Theme-GLOBAL
entfernt (KoliBri intern nutzt nur Codicons/Kolicons; FA-Nutzer laden die identische FA-CSS selbst, Kontext
#11596). Theme-dist **717.793 → 613.582 Bytes (−14,5 %)**, Renderzeit unverändert (Gate 0,3 % — die Adoption
hängt an der Sheet-Struktur, nicht an den Bytes). Theming-Vertragsnote für FA-Konsumenten in der
Beschreibung. **Status: Review/Merge bei public-ui/kolibri offen** (Martins Maintainer-Entscheidung).

## Kritische Prüfung (Schwächen der Belege, hinterfragt)

1. **Die Diagnose-Messungen (SpanFC/applyProp/resolveFcProps) liefen ohne Kontrolldoppel** — die
   heading-only-Läufe hatten kein 4.5-ctrl im Slot-Set, das Umgebungs-Gate war damit leer. Die
   resolveFcProps-Ziffer (−28 µs) ist dadurch „solide gerichtet, aber ohne Kontroll-Lauf-Wiederholung“; ein
   Re-Lauf mit 4.5-ctrl steht aus (Blocker: vite-preview-Waisen auf dem Pi — der Lifecycle-Fix in
   typ-bisect.mjs verhindert künftige Waisen, die bestehenden blockierten Ports mussten per fuser freigeräumt
   werden).
2. **Wrapper-basierte Zeitvergleiche sind unbrauchbar** (Faktor-4,5-Verlangsamung durch den Prototyp-Wrapper;
   zwei Läufe als `gueltig: false` verworfen) — nur Zählungen aus dem Wrapper sind gültig.
3. **Das CPU-Profil lief auf unminified Builds** — Funktionsnamen lesbar, aber die Absolutverteilung ist
   dev-lastig; die Prod-Profil-Zuordnungen wurden per Bundle-Kontext-Grep verifiziert.
4. **p-Werte sind Normal-Näherungen** bei n = 10–12 Blöcken; die Aussagen stützen sich primär auf
   Median-vs-Spanne und das Kontrolldoppel.
5. **Aufrufzählung deckt nur drei DOM-Funktionen ab** — Render-Arbeit außerhalb dieser Funktionen (FC-Pipeline,
   Behaviors, props-from-config) ist über die Profile indirekt belegt, nicht aufgerufen gezählt.

## Offene Punkte (auf Freigabe oder Folgeauftrag wartend)

1. **Rest-Ursache**: ~81 µs/El. in der heading-Kette + die Feld-Rückstände (+6–10 %) — Code-Bisect in der
   components-Codebasis (Modul für Modul deaktivieren), der einzig verbleibende Weg zur Zeile.
2. **Form-Field-Layout** (100 → 128 ms): Ursache offen (Kandidaten CSS-Menge/Selektoren; DOM ist kleiner).
3. **Listener-Issue an public-ui/kolibri**: Entwurf fertig (16 vs 2,33 Registrierungen je Element, passive
   Flags/bedarfsgesteuerte Registrierung) — Anlage auf Freigabe.
4. **PR #12141**: Review/Merge bei public-ui/kolibri.
5. **Website-Doku**: Renderzeit-Spalte in ReusePerformance.tsx zeigt weiterhin die falsche Richtung.

## Ablage

Alle Messdaten: `results/` (perf-inprocess-5.1.json, perf-inprocess-5.1-mac.json, perf-gegenmessung-5.1.json,
aufruf-zaehlung.json, render-zaehlung.json, dom-zaehlung bleibt Skript, profil-prod.json, typ-bisect.json,
listener-bisect.json mit `gueltig: false`). Skripte: `scripts/` (perf-inprocess-5.1.mjs, profil.mjs,
aufruf-zaehlung.mjs, dom-zaehlung.mjs, listener-bisect.mjs, typ-bisect.mjs, kolibri-lokal.mjs). Phase-Commits
im fink-Repo: abcb772 (Phase 0), fc88a03 + e645e36 (Phase 1), a74db0a + 953dc62 + 0c0adfa (Phase 2).
KoliBri-Diagnose-Branches im Worktree `kolibri-perf`: perf/prune-fa-from-global (gepusht, PR #12141),
perf/host-events-deferred (f7a6c93e47), perf/span45-diag, perf/heading-diag, perf/heading-resolve-diag
(uncommitted-Befund-Diffs, Messdaten liegen committed im fink-Repo).

## Goal-Abschluss: kombiniertes Release gemessen (02.01.2027)

Das kombinierte Release (`perf/opt-clean` auf rc.2-Basis: seed-cache + defaults-Cache + Kontrast-Cache,
Unit-Tests 4856/4856 und Snapshots 1196/1196 grün) im Gate-Lauf (12 Blöcke, Kontrolldoppel bestanden
4,1 %/2,3 %): input-text auf 4.5-Niveau (1,826 vs 1,819 ms/El.), die Gesamt-Regression bleibt — 450
Elemente **601 ms (+10,5 % gegen 4.5)**, 900 gemischt **1.121 ms (+8,2 % gegen 4.5)**; gegen rc.2
verbessert (−4 %/−3,2 %). Die Modul-Zerlegung (Sektion „Stufe 2 Konklusion") weist den Rest als
**verteilter Architektur-Aufwand der 5.x-Schichten** aus: props-from-config (+16/+35 ms), Basis-Klasse
(+16/+36 ms), Host-Events (+8/+25 ms), Kontrastauflösung (+29 ms gemischt) — kein einzelner Patch-Hebel.
Die Schicht-Reduktion bricht die Semantik #11449/#11475/#11722 und ist eine KoliBri-Design-Entscheidung
(Maintainer). Alle Isolations-Schritte sind mit Messwerten dokumentiert (diese Datei +
KOLIBRI-OPTIMIERUNG.md) — der Goal-Rest ist ausgewiesen. Der einreichbare Teil: der seed-cache
(`perf/seed-cache`, input-Fix) als public-ui/kolibri-PR; die übrigen Branches bleiben Diagnose-Artefakte.

## Verifikation des kombinierten Releases (02.01.2027)

**DOM-Byte-Identität:** Die Serialisierung der Mess-Seite (400 Elemente: heading/progress/quote/input-text
je 100, Host-Attribute + Shadow-Inhalte, normalisiert um die Zufalls-Instanz-IDs — die
ID-Längen-Verteilung der Instanz-Generierung variiert) ist nach dem ID-Fold **identisch**: 214.600 =
214.600 Bytes, gleicher SHA-256. Ausnahme dokumentiert: die themed-Markierung (data-themed) variiert
im ungestabilisierten Serialisierungsfenster (42 → 70 von 100 input-Feldern) — nach einem 250-ms-
Stabilisierungsfenster **100/100 in beiden Versionen** (Theme-Erkennungs-Timing, kein Cache-Effekt).
Skript: scripts/dom-identitaet.mjs, Daten: results/dom-identitaet.json.

**Unit-Tests (packages/components):** 4856/4856 Tests und 1196/1196 Snapshots grün mit allen drei
Caches. Isolations-Diagnose: der defaults-cache allein (Shallow-Handout des gecachten Records) bricht
16 Snapshots (geteilte Objekt-Defaults kontaminieren zwischen Instanzen); der Deep-Copy-Fix
(structuredClone der gecachten Defaults je Konsum) heilt die Suite komplett (perf/opt-clean-Stand).

**Size-Gate #11625:** Perf-Dist gzip 427,6 KB (rc.2) → 427,7 KB (mit allen drei Caches) = **+0,1 KB**.
Die Integrationsseiten-Grenze (≤ 136 KB gzip) bleibt eindeutig eingehalten (die 5.x-Referenz-Seite
liegt bei ~124 KB; das +0,1-KB-Delta ist der gesamte Cache-Code).

## PR-Vorlage (Text, ohne Anlegen — Einreichung auf Martins Wort)

**Titel:** `perf(components): cache props-config defaults, render-prop seeds and contrast pairs per input`

**Body:**

> **Zusammenfassung:** Drei deterministische Auflösungen werden je Instanz bzw. je Render-Pass neu
> berechnet, obwohl ihre Eingaben endlich und ihre Ergebnisse deterministisch sind. Dieser PR cache
> sie je Eingabe-Schlüssel und gibt Instanzen tiefe Kopien:
>
> 1. **`seedRenderProps`**: Defaults und required-prop-Namen werden je Config einmal gebaut
>    (WeakMap je PropsConfigShape) und Instanzen erhalten einen `structuredClone` — der je-Instanz-
>    Walk über die gesamte propsConfig (~250 Members) entfällt (gemessen: kol-input-text 1,991 →
>    1,826 ms/El. = 4.5.0-Niveau auf Pi 5).
> 2. **`buildDefaultPropsFromConfig`**: gleicher je-Config-Cache; `resolveFcProps` erhält den tiefen
>    Klon statt eines Shallow-Spreads des geteilten Records (Shallow-Handout teilt Objekt-Defaults
>    zwischen Instanzen — 16 Snapshot-Brüche in der Isolation, vom Deep-Copy geheilt).
> 3. **`createContrastColorPair`**: die rekursive WCAG-Auflösung wird je Eingabe-Schlüssel gecacht
>    (deterministisch, endliche Design-Token-Eingaben; +29 ms Kontrast-Kosten im Mixed-Block des
>    Profils).
>
> **Messung (Pi 5, In-Process-Protokoll, 10 gewertete Blöcke, Kontrolldoppel ±5 % bestanden):**
> kein gerendertes DOM-Byte ändert sich (Serialisierungs-Hash identisch nach ID-Fold); Unit-Tests
> und Snapshots grün; Size-Delta +0,1 KB gzip.
>
> **Theming-/Vertragsnote:** keine gerenderte oder API-Semantik ändert sich; die Caches teilen
> ausschließlich deterministische Rechenresultate. Die Cache-Wachstums-Grenzen folgen den
> Design-Token-Paletten (endlich).

**Hebel-Liste je Commit:** 1) seed-cache (Defaults/required je Config, structuredClone-Handout),
2) defaults-Cache in `buildDefaultPropsFromConfig` + Deep-Copy-Konsum in `resolveFcProps`,
3) Kontrast-Paar-Cache in `createContrastColorPair`.

**Messwerte (Pi 5, 10 Blöcke je Version, Kontrolldoppel bestanden):** 450 El.: 4.5.0 538-544 ms,
rc.2 578-587 ms, opt-full 583 ms / opt-clean 578-601 ms; 900 gemischt: 4.5.0 1.036-1.052 ms, rc.2
1.158-1.171 ms, opt-full/opt-clean 1.121-1.161 ms. input-text: 1,826 ms/El. = 4.5.0-Niveau (seed-cache).

---

## Phase-2-Abschluss (02.01.2027, perf/phase2 — lokal, ohne Push)

Phase 2 (Ursachen-Phase) ist vollständig: alle vier Schritte tragen verifizierte Ergebnisse.

| Schritt | Ergebnis | Beleg |
| --- | --- | --- |
| 1 Messung (Render-Pässe/DOM) | entkräftet — Aufrufe/DOM identisch | aufruf-zaehlung, dom-zaehlung |
| 2 FA-Größe | erledigt, dann abgelöst: PR #12141 gemergt-Stand → von Martin geschlossen; FA-Font-Umsetzung über bestehendes Issue | PR #12141 |
| 3 Listener-Optimierung | **Entkräftung belegt**: passive-Erweiterung (17 Events; click/keydown bleiben non-passive wegen preventDefault-Rückfluss, events.ts:86–88) → gemischt −3,5 % = Band-identisch, Registrierungszahl unverändert | perf/phase2 `53efc11ee2`, Pi-Gate-Lauf 02.01., results/profil.json |
| 4 Form-Field-Layout-Ursache | **Entkräftung zahlenbasiert**: 0 Differenzen im Komponenten-DOM (6 Typen: Knoten/Tiefe/Typen/computed layout-Properties identisch 4.5 vs rc.3); Layout- und Stil-Delta (+27/+22 ms gemischt) = nicht-JS-Phasen | results/feld-layout-vermessung.json, Bundle-Zählung |
| Rest-Ursache | **Verteilung mit Zahlen**: JS-Self-Time gemischt rc.3 UNTER 4.5 (181,9 vs 205,5 ms — die Cache-Kette wurde gemerged und drückt die JS-Arbeit); verbleibende Regression = Stil/Layout/GC (nicht-JS-Phasen) + breit verteilter JS-Aufwand im 450er (+7,1 ms: Stencil-Setter/Seed/addEventListener) | results/profil.json (02.01. 10:01) |

Basis des Laufs: Branch `perf/phase2` (= rc.3 `cab5195f99` + passive-Erweiterung `53efc11ee2`), Unit-Suite grün (0 failende Tests, 1196/1196 Snapshots), Kontrolldoppel bestanden, alles lokal ohne Push. Die gemessene Rest-Regression gegen 4.5.0 (Lauf 07:41 UTC): +8,9 % (450) / +5,5 % (gemischt) — Schicht-Reduktion der 5.x-Pipeline bleibt die ADR-Design-Entscheidung.
