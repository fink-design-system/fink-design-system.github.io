# GOAL: Phase 2 vollständig umsetzen — nur lokal, verifiziert

Typ: `goal` (autonomer Lauf) · formuliert 02.01.2027 · Absetzung auf Martins Wort

## Ziel

Alle drei verbliebenen Phase-2-Schritte tragen je ein lokal gemessenes, verifiziertes Ergebnis — Hebelwirkung **oder** belegte Entkräftung — ohne Push, ohne PR, ohne npm-Berührung.

## Kontext

Phase 2 (Ursachen-Phase) hat vier Schritte; 1+2 sind historisch erledigt bzw. abgelöst (Messung mit Aufrufzählung belegt; FA läuft jetzt über das bestehende KoliBri-Issue, PR #12141 geschlossen). Offen:

- **(3) Listener-Optimierung** — `utils/host-events.ts` registriert ~24–34 addEventListener je Komponente (FIELD_EVENTS 10 + CONTROL_EVENTS ~19, ~13.000/Block, Profil +38,9 ms gemischt); der deferred-Ansatz (`perf/host-events-deferred`, `f7a6c93e47`) wurde ENTKRÄFTET (4,1 %/2,1 % unter dem Gate) — passive Flags wurden nie getestet.
- **(4) Form-Field-Layout-Ursache** — Layout 100 → ~130 ms gemischt, CSS entkräftet (Sheets 3=3, Regeln +0,2 %, Bytes −17 %), Rest vermutet in Feld-DOM-Geometrie.
- **(5) Rest-Ursache bis zur Zeile** — verbleibende Regression +8,9 % (450) / +5,5 % (gemischt) gegen 4.5.0 nach rc.3.

Referenzstand (02.01. 07:41 UTC, Lauf D): 4.5.0 = 544/1057 ms, rc.3-äquivalent = 592/1114 ms; Lauf-zu-Lauf-Band beachten, nur selbe-Lauf-Deltas werten.

## Datenbasis

- Worktree `/Users/moppitz/Workspace/kolibri-perf`, neuer lokaler Branch `perf/phase2` ab `release/5`-Head (`cab5195f99`, rc.3).
- Prüfstand `experiments/basis-vergleich` (Pi 5: `~/basis-vergleich` per rsync, `PW_CHROMIUM=/usr/bin/chromium`, ROUNDS=13 WARMUP=3, Kontrolldoppel ±5 % = Notausstieg).
- Slot-Rezept: `kolibri-lokal.mjs <key> <checkout>` + `PAGES=kolibri-perf KOLIBRI_BUILD=<key> pnpm exec vite build` + Slot-Ordner vorher löschen.
- Suite: `NODE_ENV=test npx stencil test --spec`.
- Zähl-Skripte: `listener-bisect.mjs` (nur Zählung — Wrapper-Zeitvergleiche verboten, Faktor 4,5), `stylesheet-zaehlung.mjs`, `dom-zaehlung.mjs`, `profil.mjs` (Prod-Dists), `aufruf-zaehlung.mjs`.
- Diagnose-Messungen laufen immer mit 4.5-ctrl-Slot (W1-Lektion: ohne Kontrolldoppel = schwächer belegt).
- Quellen: OPTIMIERUNGSPLAN-WELLEN.md (W2–W4), KOLIBRI-OPTIMIERUNG.md, GESAMT-REPORT-RENDER-REGRESSION.md, PERF.md, ARC42 zu ADR-021 (#12137).
- Der Lauf tut nicht: Push, PR-Anlage, npm, rc.2/rc.3-Modulpfade außerhalb der drei Schritte anfassen.

## Skills

- `kreuzverhoer` — je Hebel eine Runde gegen die Kernannahmen: passive Flags vs. `preventDefault`-Semantik von #12137 (**passive=true bricht `preventDefault` in Listenern, die es brauchen**); DOM-Geometrie vs. hidden-Kosten; Tracing-Aussage vs. Single-Hotspot-Verführung. Ergebnis je Runde im Bericht.

## Fertig, wenn

1. **Listener:** passive-Flags-Patch (oder alternativer Mechanismus, der #12137-Semantik hält) umgesetzt; Registrierungszahl je Komponente vor/nach belegt (Zählung); Gate-Messung mit 4.5-ctrl: Delta in ms/% — Wirkung oder belegte Entkräftung dokumentiert; der Issue-Entwurf (KOLIBRI-ISSUE-ENTWUERFE.md) um die Messergebnisse ergänzt (Text, lokal).
2. **Form-Field-Layout:** die Ursache ist bis zur Stelle benannt (Feld-DOM-Vermessung je Version: Knoten, Geometrie, getBoundingClientRect-/Offset-Arbeit) mit Belegstufe; Kandidaten-Patch gemessen oder die Entkräftung zahlenbasiert dokumentiert.
3. **Rest-Ursache:** Tracing/Bisect benennt Datei/Mechanik oder liefert die Verteilungs-Aussage mit Zahlen je Modul (Prod-Profil auf dem rc.3-Build).
4. **Verifikation je Stand:** Kontrolldoppel ±5 % bestanden, Unit-Suite komplett grün, DOM byte-identisch bei Verhaltensfrei-Anspruch, Phase-Commits getrennt und lokal, alles ohne Push.
5. **Report:** KOLIBRI-OPTIMIERUNG.md + OPTIMIERUNGSPLAN-WELLEN.md aktualisiert; Phase-2-Abschluss (Schrittstatus 1–5 mit Zahlen) in GESAMT-REPORT-RENDER-REGRESSION.md.

## Notausstieg, wenn

- #12137-Semantik bricht (ein Listener braucht non-passive/`preventDefault` und der Patch ändert Verhalten — Bericht mit der Beweis-Stelle, keine Semantik-Verhandlung).
- Kontrolldoppel nach Waisen-Räumung erneut > ±5 %.
- Ein Build nach 2 Versuchen tot.
- DOM-Bruch bei Verhaltensfrei-Anspruch.

Abbruch = Bericht (was geprüft, was fehlt), Entscheidung zurückgegeben.

## Status

ABGESETZT UND ABGESCHLOSSEN am 02.01.2027 — alle drei Schritte mit verifizierten Ergebnissen (Schritt 3: passive-Erweiterung `53efc11ee2` + Entkräftung; Schritt 4: Vermessung 0 Differenzen; Schritt 5: Profil-Verteilung). Details in KOLIBRI-OPTIMIERUNG.md, GESAMT-REPORT-RENDER-REGRESSION.md (Phase-2-Abschluss) und results/ (feld-layout-vermessung.json, profil.json). Commits lokal ohne Push.
