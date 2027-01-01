# Developer-Experience-Report: Fink-Web-Components in React, Vue und Angular

Stand 16.12.2026 · `@fink-ui/*` 0.6.3 · KoliBri `5.0.0-beta.8` · adopted-style-sheets `1.2.0-rc.9` · Stencil 4.45.6 ·
React 19.3.1 · Vue 3.5.47 · Angular 22.3.2 · **Version 4.3: Tokens im Dokument, DX-Prüfung in der CI, Editor-Daten
(Abschnitte 18, 19); Version 4.2: Performance-Analyse, warum 0.2.0–0.3.0 am schnellsten war
(Abschnitt 17); Version 4.1: Doku, Konsole, Testrezept mit happy-dom und R2 umgesetzt (Abschnitt 16); Version 4:
Entwicklung über alle Releases 0.1.0–0.6.1 (Abschnitte 12–15)**

| Version | Datum      | Fink   | Inhalt                                                                           |
| ------- | ---------- | ------ | -------------------------------------------------------------------------------- |
| 1–2     | 12.12.2026 | 0.1.12 | Hürden gemessen, zwei Runden Kreuzverhör (Abschnitte 1–10)                       |
| 3       | 12.12.2026 | 0.1.13 | Umsetzung in Bibliothek und Adaptern (Abschnitt 11)                              |
| 4       | 15.12.2026 | 0.6.1  | Messreihe über 14 Releases, Stand heute, Checkliste, Empfehlungen (12–15)        |
| 4.1     | 15.12.2026 | 0.6.2  | Empfehlungen 1, 2, 4, 6 umgesetzt: Doku, Konsole, happy-dom, R2 (16)             |
| 4.2     | 16.12.2026 | 0.6.2  | Messreihe 0.6.2 aus npm, Performance-Analyse, Optimierungshebel (17)             |
| **4.3** | 16.12.2026 | 0.6.3  | Tokens im Dokument, DX-Prüfung in der CI, Editor-Daten; G2/A4 begründet (18, 19) |
| 4.4     | 30.12.2026 | 0.11.0 | Nachmessung Gewicht, Ladezeit, SSR, E2E mit KoliBri 5.1.0-rc.1 (21)              |
| 4.5     | 30.12.2026 | 0.11.0 | Hürden, Punkte und Faktoren neu erhoben (22)                                     |
| 4.6     | 31.12.2026 | 0.12.0 | Nachmessung und Hürden mit KoliBri 5.1.0-rc.2 (23)                               |
| 4.7     | 01.01.2027 | 0.12.1 | Vorlagen: Events nativ statt `_on` — App-Code-Umfang (24)                        |

**Frage:** Wie gut lassen sich die Fink-Komponenten über die Adapter `@fink-ui/react`, `@fink-ui/vue` und
`@fink-ui/angular` oder direkt als `fink-*`-Elemente wiederverwenden, und wie viel besser wären framework-eigene
(„homogene“) Komponenten?

**Belege:** Drei Mini-Apps binden die **gepackten** Pakete so ein, wie eine fremde Anwendung sie aus npm bekäme. Geprüft
wurde mit Playwright in Chromium, mit Vitest/jsdom, mit `tsc`/`vue-tsc`/`ng build --strictTemplates` und per
Source-Map-Auswertung der Bundles ([experiments/dx-adapter](../experiments/dx-adapter), Rohdaten in
[results.md](../experiments/dx-adapter/results.md)). `E-…` verweist auf eine Messzeile dort. **Gemessen** heißt
beobachtet. **Gefolgert** heißt aus Code oder Framework-Regeln abgeleitet und im Text immer so markiert.

---

## 1. Kurzfassung

> **Stand Version 4.7 (Fink 0.12.1).** Die Vorlagen binden Events nativ statt über `_on` — seit 0.12.0 verhält sich der
> Host wie das native Element (ADR-021). 70 gelöschte gegen 60 neue Zeilen App-Code, die Bibliothek bleibt byte-gleich zu
> 0.12.0: deren Messwerte gelten weiter. E2E der Vorlagen 9 Läufe × 36/36 (Abschnitt 24).

> **Stand Version 4.6 (Fink 0.12.0, KoliBri 5.1.0-rc.2).** JS wächst gegenüber 0.11.0 um 2–3 KB gzip (React 346 KB),
> Ladezeit, E2E (35/35), axe und Konsole bleiben. Hürden und Punkte unverändert. Neu: Host-Events haben den nativen Typ,
> Code mit `instanceof CustomEvent` muss angepasst werden (Abschnitt 23).

> **Stand Version 4.4 (Fink 0.11.0, KoliBri 5.1.0-rc.1).** Gewicht und Ladezeit sind gegenüber 0.10.1 unverändert
> (React 343 KB JS gzip, 4,25 s bei Slow 4G), E2E 35/35, axe und Konsole ohne Befund (Abschnitt 21). Die Punkte und
> Faktoren unten sind nicht neu erhoben.

> **Stand Version 4.1 (Fink 0.6.2).** Die drei schnellen Empfehlungen und R2 sind umgesetzt (Abschnitt 16,
> E-H12–E-H16):
>
> - **R2 behoben:** `setTheme` tauscht die Styles in den Shadow Roots der vorhandenen Elemente aus, statt die App neu zu
>   montieren. Zähler, Eingabe und Element bleiben, die Farbe wechselt (E-H12). Ein Test im Adapter schützt davor, dass
>   es wieder zurückfällt (E-H14). Ohne React: `setFinkTheme(name)`.
> - **Testrezept mit happy-dom** in Getting Started; drei Stellen, an denen happy-dom scheiterte, sind in der Bibliothek
>   behoben (E-H13).
> - **Konsole ohne Warnung** in allen Vorlagen (E-H15).
> - **Getting Started und READMEs auf 0.6**, mit Event-Regel, Attributnamen, `isCustomElement` und Angular-Attributen.
> - **Punkte:** React 17, Vue und Angular 16 von 24; Faktor nativ ÷ React 1,29×. Checkliste: 26 erledigt, 4 teilweise,
>   4 offen, 2 bleiben (Abschnitt 14).

> **Stand Version 4 (Fink 0.6.1).** Seit Version 3 sind 13 Releases erschienen. Jedes ist aus npm angelegt, gebaut und
> mit derselben Messlatte nachgemessen (Abschnitt 12, E-H1–E-H11):
>
> - **16 von 24 Punkten in allen drei Frameworks** (Version 3: 15, Version 2: 10–11). Faktor nativ ÷ heute **1,38×**
>   (vorher 1,47× bzw. 2,0–2,2×); für Fachverfahren **1,21× / 1,15×** (React / Vue und Angular), Abschnitt 13.
> - **Besser geworden:** Einstieg mit `npm create @fink-ui/app` und acht Vorlagen. Echtes Server-Rendering in React:
>   Die Vorlage `react-router` ist ohne JavaScript gestaltet, die warme Antwort sank von 1,19 s auf 0,09 s (E-H7). Die
>   Vorlagen sind axe-frei in Hell und Dunkel (E-H4). JS ist seit 0.1.16 um 37–38 KB gzip leichter, CSS um 27 KB (E-H1).
>   Ein jsdom-Test endet jetzt grün mit Exit-Code 0 (E-H10).
> - **Schlechter geworden:**
>   - Ein Theme-Wechsel in React setzt den App-Zustand seit 0.3.0 wieder zurück (E-H9).
>   - Tokens auf `:root` erreichen die Komponenten nicht mehr (E-H11).
>   - [Getting Started](getting-started.md) beschreibt noch den Stand 0.2.0: Den Framework-Schritten fehlt das Theme.
>   - 0.2.0 und 0.3.0 erzeugten Vorlagen ganz ohne Theme (E-H3).
> - **Offen:** SSR für Vue/Nuxt und Angular, Sprachwechsel ohne Neuladen, `_msg`/`_touched` in eigenen
>   Formularkomponenten, eine KoliBri-Warnung in jeder Konsole (E-H8), die Grundlast von KoliBri und Theme.
> - **Abhaken:** Checkliste aller Hürden in Abschnitt 14 (17 erledigt, 5 teilweise, 12 offen, 2 bleiben), nächste
>   Schritte in Abschnitt 15.
>
> Die Abschnitte 1–10 beschreiben den Stand 0.1.12 (Version 2), Abschnitt 11 die Umsetzung in 0.1.13 (Version 3). Sie
> bleiben als Verlauf stehen; wo sich eine Hürde seither geändert hat, steht ein Vermerk „Stand 0.6.1“.

> **Stand Version 3 (Fink 0.1.13).** Vorgabe: Der App-Layer soll so wenig Overhead wie möglich haben, Hürden werden in
> Bibliothek und Adaptern gelöst. Umgesetzt und gemessen (Abschnitt 11, E-U1–U10):
>
> - **Eine Stencil-Laufzeit** in allen drei Adaptern: keine Datei aus `dist/components` mehr im Bundle (E-U1),
>   −19 / −27 / −58 KB gzip (React / Vue / Angular, E-U2), Slow 4G 3,51 / 3,10 / 3,28 s (E-U3).
> - **Formulare ohne Rezept:** React Hook Form `register`, Vue `v-model` und Angular Reactive Forms binden KoliBri-Felder
>   und eigene Komponenten mit Wert direkt (E-U4, E-U5, E-U8, E-U9). Die Felder verhalten sich dafür in der Bibliothek
>   wie `<input>` (`value`, `checked`, `name`).
> - **Zustand bleibt:** Angular-`_on`-Callbacks aktualisieren die Ansicht (E-U6); ein Theme-Wechsel in React behält den
>   App-Zustand (E-U7); `'use client'` steht im React-Bundle (E-U10).
> - **Rezepte im App-Code: 103 Zeilen → 0.** Drei Showcase-Apps mit Startseite, 16-Felder-Formular und
>   Bestätigungsdialog bestehen dieselbe E2E-Prüfung (20/20, E-U8).
> - **Neuer Abstand zu nativ:** 15 von 24 Punkten in allen drei Frameworks, Faktor nativ ÷ umgesetzt **1,47×** (vorher
>   2,0–2,2×); für Fachverfahren **1,21×** (Abschnitt 11.3). Offen bleiben SSR, Shadow DOM in jsdom-Tests, der
>   Sprachwechsel per Neuladen und die Grundlast von KoliBri und Theme.
>
> Die folgenden Abschnitte 1–10 beschreiben den Stand **vor** der Umsetzung (Version 2); jede behobene Hürde trägt einen
> Vermerk „Stand v3“.

- **Es funktioniert, mit Reibung.** Props, Callbacks, Events, Refs und Methoden laufen in allen drei Frameworks über
  den Adapter (E-R1–R6, E-V1–V5, E-A2/A3/A5). Die Reibung liegt an fünf Stellen: **Formulare, Zustand, Tests, SSR und
  Ladegewicht**.
- **Größte Hürde: Formulare.** React Hook Form `register` (E-R7), Vues `v-model` (E-V3) sowie Angulars `ngModel` und
  `formControl` (E-A4) funktionieren nicht. Gefährlich ist, dass `tsc`, `vue-tsc` und `strictTemplates` **keinen**
  Fehler melden (E-R21, E-V4, E-A4). Für alle drei gibt es geprüfte Rezepte (E-R15, E-V8, E-A8). In Vue und Angular
  lässt sich das auch im Adapter beheben (E-V9 gemessen, A2).
- **Angular:** Änderungen in `_on`-Callbacks erscheinen nicht in der Ansicht, zoneless wie mit zone.js (E-A1, E-A9).
  Abhilfe sind Signals oder `finkOn()` (E-A10). Zudem landen alle 47 eigenen Komponenten im Bundle (E-A7).
- **React:** Ein Theme-Wechsel über `FinkProvider` setzt die ganze App zurück (E-R8), obwohl Tokens live wechseln
  (E-R16). `'use client'` fehlt im Paket (E-R10).
- **Gewicht:** Fink kostet auf einer kleinen Seite ≈ 250–280 KB gzip (E-B9). Bei „Slow 4G“ ist der erste Button nach
  3,3–3,7 s bedienbar, ohne Fink nach 0,5–0,8 s (E-P1, E-P3). Zwei Stencil-Laufzeiten laufen parallel (E-B1, E-R17).
- **Wie viel besser wäre nativ?** Bei gleicher Gewichtung **heute 2,0- bis 2,2-mal** so gut (10–11 von 24 gegen 22
  Punkte). **Nach den Fixes, die Fink selbst umsetzen kann, 1,4- bis 1,6-mal** (14–16 Punkte). Für Fachverfahren hinter
  einer Anmeldung bleibt nach den Fixes nur noch **1,15- bis 1,35-mal** (Abschnitt 7).
- **Preis der nativen Variante:** 291 statt 47 Komponenten-Implementierungen, dreifache A11y-Prüfung, keine
  automatischen KoliBri-Verbesserungen (7.4). **Empfehlung:** Adapter behalten und die P1-Maßnahmen umsetzen
  (Abschnitt 8). Native Komponenten lohnen sich nur, wenn eine Anwendung SSR/SEO und ein hartes Ladebudget zugleich
  braucht.

### Welcher Weg für wen? (Stand 0.6.1)

| Situation                                             | Empfehlung                                                                                                                                      |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| neues Projekt in React, Vue, Angular, Next.js, Nuxt … | `npm create @fink-ui/app` mit der passenden Vorlage: Adapter, Theme, Formular und Farbschema fertig eingerichtet                                |
| bestehende Anwendung in React, Vue oder Angular       | Adapter plus `@fink-ui/theme-default` (`import '@fink-ui/theme-default/auto'`, [README](../README.md)); Formulare ohne Rezept (Abschnitt 11)    |
| öffentliche Seite mit SEO und Server-Rendering, React | Vorlage `react-router`: Server-Rendering mit Theme, ohne JavaScript gestaltet (E-H7)                                                            |
| öffentliche Seite mit SEO und Server-Rendering, sonst | Nuxt, Next.js und Angular rendern den Fink-Teil heute im Client; Inseln oder SSR über `@fink-ui/hydrate` selbst verdrahten (15, Empfehlung 5)   |
| Unit-Tests                                            | Playwright, oder jsdom mit `shadow-dom-testing-library` (E-H10)                                                                                 |
| Vue ohne Adapter                                      | geht mit `isCustomElement` (E-V6), aber ohne Typen in Templates; der Gewichtsvorteil von 0.1.12 (E-B10) entfiel mit der zweiten Laufzeit (E-U1) |
| React ohne Adapter                                    | nur mit eigener `IntrinsicElements`-Deklaration und Events in Kleinschreibung (`onfinkTaskSelect`, E-R13)                                       |
| Angular ohne Adapter                                  | nicht empfohlen: `CUSTOM_ELEMENTS_SCHEMA` schaltet die Typprüfung ab (E-A6)                                                                     |

--------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| React, Vue oder Angular, normale Anwendung | Adapter (Typen, Events, ein Paket); ab Version 3 ohne Formular-Rezept (Abschnitt 11) |
| Vue und das Ladegewicht zählt mehr als Typen in Templates | direkt mit `isCustomElement`: −35 KB gzip, −0,9 s bei Slow 4G (E-B10, E-P2), Events gehen (E-V6) |
| React ohne Adapter | nur mit eigener `IntrinsicElements`-Deklaration und Events in Kleinschreibung (`onfinkTaskSelect`, E-R13) |
| Angular ohne Adapter | nicht empfohlen: `CUSTOM_ELEMENTS_SCHEMA` schaltet die Typprüfung ab (E-A6) |
| öffentliche Seite mit SEO, SSR und knappem Ladebudget | Fink nur für Inseln im Client oder native Komponenten prüfen (G6, G7) |

---

## 2. Bewertungsraster

> **Verlauf:** Die Tabelle bewertet den Stand 0.1.12. Version 3 steht in 11.3, der Stand 0.6.1 in Abschnitt 13.

Zwölf Kriterien, je **0** (ohne eigenen Code nicht lösbar), **1** (lösbar mit Rezept oder Einschränkung) oder **2**
(geht wie im Framework üblich). Vier Varianten je Framework:

- **D – Direkt:** `fink-*` ohne Adapter, nur `@fink-ui/components`.
- **I – Adapter Ist:** `@fink-ui/<framework>` 0.1.12.
- **F – Adapter Fix:** nach den Maßnahmen P1/P2 aus Abschnitt 8, die Fink ohne KoliBri-Änderung umsetzen kann.
- **N – Nativ:** hypothetische framework-eigene Komponenten, z. B. auf React Aria oder als eigene Vue- und
  Angular-Komponenten. Annahme: Sie folgen den Framework-Konventionen vollständig. Abzug gibt es nur dort, wo das
  Experiment `basis-vergleich` Eigenaufwand belegt (K11) und wo drei Implementierungen strukturell auseinanderlaufen
  (K12).

| Kriterium                                  | React D | React I | React F | Vue D  | Vue I  | Vue F  | Ang. D | Ang. I | Ang. F |   N    |
| ------------------------------------------ | :-----: | :-----: | :-----: | :----: | :----: | :----: | :----: | :----: | :----: | :----: |
| K1 Einstieg und Setup                      |    1    |    2    |    2    |   1    |   2    |   2    |   1    |   2    |   2    |   2    |
| K2 API nach Framework-Konvention           |    1    |    1    |    1    |   1    |   1    |   1    |   1    |   1    |   1    |   2    |
| K3 Events und Callbacks                    |    0    |    1    |    1    |   1    |   1    |   1    |   1    |   1    |   1    |   2    |
| K4 Formular-Integration                    |    0    |    0    |    1    |   0    |   0    |   2    |   0    |   0    |   2    |   2    |
| K5 Typprüfung fängt Fehlbenutzung          |    0    |    1    |    1    |   0    |   1    |   2    |   0    |   1    |   2    |   2    |
| K6 Reaktivität und Zustandserhalt          |    1    |    0    |    1    |   1    |   1    |   1    |   0    |   0    |   1    |   2    |
| K7 Server-Rendering                        |    0    |    0    |    0    |   0    |   0    |   0    |   0    |   0    |   0    |   2    |
| K8 Unit-Tests in jsdom                     |    0    |    0    |    1    |   0    |   0    |   1    |   0    |   0    |   1    |   2    |
| K9 Bundle und Ladeverhalten                |    1    |    0    |    1    |   1    |   0    |   1    |   1    |   0    |   1    |   2    |
| K10 Styling-Anpassung                      |    1    |    1    |    1    |   1    |   1    |   1    |   1    |   1    |   1    |   2    |
| K11 Barrierefreiheit ohne Eigenaufwand     |    2    |    2    |    2    |   2    |   2    |   2    |   2    |   2    |   2    |   1    |
| K12 gleiches Verhalten in allen Frameworks |    2    |    2    |    2    |   2    |   2    |   2    |   2    |   2    |   2    |   1    |
| **Summe (max. 24)**                        |  **9**  | **10**  | **14**  | **10** | **11** | **16** | **9**  | **10** | **16** | **22** |

Begründung je Zelle:

- **K1:** Der Adapter ist ein Paket plus `fink.css`. Direkt braucht man die Registrierung, Compiler-Optionen (Vue) oder
  ein Schema (Angular), G8.
- **K2:** `_`-API in allen WC-Varianten, G2 und G9.
- **K3:** React direkt 0, weil `onFinkTaskSelect` stumm ausfällt (R4). Sonst 1 wegen der drei Ereigniswege (G1).
- **K4:** G3. Fix React 1, weil `register` weiter nicht geht (Rezept bzw. `FinkController`). Fix Vue und Angular 2
  (E-V9, A2).
- **K5:** „Ist“ überall 1, weil die Typprüfung die wirkungslose Formular-Bindung durchlässt (E-R21, E-V4, E-A4).
  Direkt 0: keine Typen für `fink-*`. Fix Vue und Angular 2, weil die Bindung dann funktioniert. React bleibt 1, weil
  `{...register()}` weiter kompiliert.
- **K6:** React Ist 0 (R2), Angular 0 (A1), Vue 1 (Sprachwechsel nur per Neuladen, G4). Nach Fix bleibt der
  Sprachwechsel per Neuladen, daher 1.
- **K7:** G6. Kein Fix in Fink möglich, KoliBri hat keinen Hydrate-Build.
- **K8:** G5. Nach Fix (Rezept + Teardown-Filter) 1.
- **K9:** G7. Direkt 1, weil ohne statische Kopie (E-B10). Adapter 0 (doppelte Laufzeit, Angular alle 47 Komponenten).
  Fix 1, die Grundlast bleibt.
- **K10:** G10. **K11, K12:** 7.4.

---

## 3. Gemeinsame Hürden (alle drei Frameworks)

### G1 Drei Wege, auf Ereignisse zu reagieren · K3

KoliBri-Komponenten melden sich über das Callback-Objekt `_on` mit `(event, value)`. Fink-eigene Komponenten senden
CustomEvents (`finkTaskSelect`, `finkChange` …). Zusätzlich sendet KoliBri DOM-Events (`input`, `click`, `blur` …) am
Host, mit `bubbles` und `composed` (E-R3). Wer zwei Wege für dasselbe Element nutzt, verarbeitet die Eingabe doppelt.

```tsx
<FinkInputText _on={{ onInput: (_e, value) => setName(String(value ?? '')) }} />   {/* 1: KoliBri-Callback */}
<FinkTaskList onFinkTaskSelect={(e) => setTask(e.detail)} />                       {/* 2: Fink-CustomEvent */}
<FinkInputText onInput={() => setCount((n) => n + 1)} />                            {/* 3: feuert zusätzlich (E-R3) */}
```

**Ursache:** KoliBri und die eigenen Komponenten folgen unterschiedlichen Konventionen. **Behebung:** eine Regel
dokumentieren: KoliBri-Komponenten über `_on`, Fink-Komponenten über `onFink…`/`@fink…`/`(fink…)`, DOM-Events nur für
Formular-Brücken (wie in A2).

### G2 API mit `_`-Präfix statt Framework-Konvention · K2

Alle Props tragen den KoliBri-Präfix `_`, Text kommt über `_label` statt `children` bzw. Slot. Objekte und Funktionen
müssen gebunden werden (`:_on`, `[_on]`). Methoden sind asynchron: `getValue()` liefert ein Promise (E-R6).

```tsx
// Framework-Konvention                     // Fink
<Button onClick={save}>Speichern</Button>   <FinkButton _label="Speichern" _on={{ onClick: save }} />
const v = inputRef.current.value;           const v = await inputRef.current.getValue();
```

**Behebung:** Ohne eigene Fassade über KoliBri geht das nicht. Deshalb bleibt die Bewertung auch nach den Fixes bei 1.

### G3 Formular-Bibliotheken greifen nicht, und niemand warnt · K4, K5

> **Stand v3: behoben** in Bibliothek und Adaptern, siehe R1, V1, A2 und E-U4, E-U5, E-U8.

Die Formular-Werkzeuge der Frameworks erwarten bestimmte Schnittstellen:

- React Hook Form: `value`/`checked` und `input`/`change` am Element.
- Vue: `modelValue`.
- Angular: einen `ControlValueAccessor`.

Die Fink-Wrapper liefern nichts davon. KoliBri hält den Wert in `_value` hinter dem Shadow DOM. Gemessen schlagen fehl:
`register` (E-R7), `v-model` (E-V3) sowie `ngModel` und `formControl` (E-A4, Absturz zur Laufzeit). Keine der drei
Typprüfungen meldet etwas (E-R21, E-V4, E-A4). Die Rezepte stehen in R1, V1 und A2.

### G4 Theme und Sprache · K6

> **Stand 0.6.1:** Farbschema hell/dunkel wechselt live und behält den Zustand (seit 0.1.15, E-H9). Ein Theme-Wechsel
> montiert in React wieder alles neu (R2, E-H9). Die Sprache wechselt weiter nur per Neuladen.
>
> **Stand 0.6.2:** Theme-Wechsel ohne neues Montieren in allen Frameworks (`setFinkTheme`, React `setTheme`), E-H12.

- **Theme:** Die Tokens sind CSS-Variablen. Ein Wechsel von `data-theme` färbt bestehende Elemente sofort um (E-R16).
  Nur die KoliBri-Overrides eines Themes (`defineFinkTheme({ overrides })`) wendet KoliBri beim Mounten an. Der
  React-`FinkProvider` montiert trotzdem bei **jedem** Wechsel den ganzen Baum neu, siehe R2.
- **Sprache:** KoliBri legt die Sprache seiner eigenen Texte beim Registrieren fest. `FinkProvider` lädt deshalb
  standardmäßig die Seite neu (`reloadOnLanguageChange`, `packages/react/src/provider.tsx`), ungespeicherte Eingaben
  gehen verloren. Vue und Angular haben keinen Provider: Die App setzt `<html lang>` und lädt selbst neu.

### G5 Shadow DOM in Unit-Tests · K8

> **Stand 0.6.2: behoben.** Testrezept mit Vitest, happy-dom und `shadow-dom-testing-library` in
> [Getting Started](getting-started.md#testen-mit-happy-dom); die Bibliothek läuft in happy-dom ohne Fehler und Warnung
> (E-H13), der React-Adapter testet sich selbst so (E-H14).
>
> **Stand 0.6.1: teilweise besser.** Mit `shadow-dom-testing-library` ist der Test grün und endet mit Exit-Code 0
> (E-H10). Im Log stehen noch 6× „Could not parse CSS stylesheet“. Ein Testrezept in der Doku fehlt.

In jsdom findet `@testing-library` nichts im Shadow DOM: `queryAllByRole('button')` liefert 0 (E-R11). Mit
`shadow-dom-testing-library` werden Rolle, Klick und Label gefunden (E-R19). Jeder jsdom-Lauf, der Fink registriert,
endet trotzdem mit **Exit-Code 1**: Der KoliBri-Theme-Store greift nach dem Teardown auf `Node` zu (E-R19, E-R20).
Dazu kommen rund 80 KB CSS im Log (E-R11). Ein grüner Test ergibt so eine rote CI. Playwright durchdringt den Shadow
DOM ohne Hilfsmittel (E-R14).

```tsx
import { screen } from 'shadow-dom-testing-library';

await defineCustomElements();
render(<FinkButton _label="Speichern" _on={{ onClick }} />);
fireEvent.click(await screen.findByShadowRole('button', { name: 'Speichern' })); // grün, Prozess aber Exit-Code 1
```

**Behebung:** Komponententests im echten Browser (Vitest Browser Mode, Playwright Component Testing). Für jsdom den
Teardown-Fehler an KoliBri melden und ihn bis dahin in Vitest gezielt über `onUnhandledError` filtern (gefolgert, nicht
gemessen). Bewertung nach Fix: 1.

### G6 Server-Rendering liefert leere Hüllen · K7

> **Stand 0.1.15: für React gelöst.** `@fink-ui/components` hat einen Hydrate-Build für die eigenen Komponenten und
> rendert KoliBri über `@public-ui/hydrate` unter `fink-*` mit, beides als Declarative Shadow DOM mit Theme
> (`dist/ssr/index.mjs`). `@fink-ui/react/ssr` (`renderToFinkString`) und `<FinkProvider ssr>` liefern die Seite fertig
> gerendert aus und hydrieren sie; Objekt-Props, Events und Refs setzt der Wrapper auch beim Hydrieren (E-R9 behoben).
> Durchstich: Vorlage `react-router` mit `react-router-serve`, geprüft ohne JavaScript und nach dem Hydrieren
> (`scripts/e2e-templates.mjs`). Vue/Nuxt und Angular SSR rendern weiter im Client.

`renderToString` erzeugt `<fink-button _label="Speichern" _variant="primary"></fink-button>` ohne Shadow DOM.
Objekt-Props (`_on`, `_tasks`) fehlen ganz (E-R9). KoliBri liefert keinen Hydrate-Build (`@public-ui/components/dist`
enthält kein `hydrate`), deshalb kann auch Fink kein Stencil-SSR anbieten. Next.js, React Router, Nuxt und Angular SSR
müssen den Fink-Teil im Client rendern; die Samples tun das (`<ClientOnly>` in Nuxt). Für Fachverfahren hinter einer
Anmeldung ist das meist unerheblich, für öffentliche Seiten mit SEO-Anspruch nicht (Gewichtung in 7.2).

### G7 Bundle-Grundlast, doppelte Laufzeit, Ladezeit · K9

> **Stand v3: doppelte Laufzeit behoben** (E-U1, E-U2); die Grundlast von KoliBri und Theme bleibt (E-U3).
>
> **Stand 0.6.1:** gegenüber 0.1.16 JS −38 / −37 / −38 KB gzip, CSS −27 KB, Slow 4G −0,31 / −0,33 / −0,10 s (E-H1,
> E-H2), vor allem durch das schlankere Theme in 0.4.0.

| Messung (erstes Laden)                  | React        | Vue          | Angular      | Beleg |
| --------------------------------------- | ------------ | ------------ | ------------ | ----- |
| JS gesamt, gzip                         | 330 KB       | 278 KB       | 326 KB       | E-B2  |
| Framework allein (Grundlinie), gzip     | 80 KB        | 25 KB        | 47 KB        | E-B8  |
| **Fink-Anteil** (4–6 Komponenten), gzip | **≈ 250 KB** | **≈ 253 KB** | **≈ 279 KB** | E-B9  |
| davon Theme-Chunk, gzip                 | 62 KB        | 62 KB        | 62 KB        | E-B6  |
| JS-Dateien                              | 68           | 74           | 70           | E-B5  |
| erster Button bedienbar, Slow 4G        | 3,54 s       | 3,26 s       | 3,71 s       | E-P1  |
| dasselbe ohne Fink                      | 0,78 s       | 0,48 s       | 0,76 s       | E-P3  |

- **Zwei Stencil-Laufzeiten aktiv:** Die Wrapper der eigenen Komponenten importieren `dist/components` statisch. Diese
  Kopie registriert `fink-task-list` & Co. beim Import (E-R17), KoliBri läuft auf der Lazy-Laufzeit des Loaders. Das
  kostet +52 KB min bzw. +17 KB gzip (E-B1). Die Lazy-Chunks der eigenen Komponenten werden nie geladen. Gefolgert:
  Zwei Laufzeiten haben auch zwei Task-Queues.
- **Ohne Adapter** fällt die Kopie weg: Vue direkt überträgt 35 KB gzip weniger und ist bei Slow 4G 0,9 s früher
  bedienbar (E-B10, E-P2). Die 0,9 s sind ein Richtwert, weil sich die Seiten leicht unterscheiden.
- **Grenzkosten:** Jede weitere KoliBri-Komponente kostet nur 4–7 KB gzip (E-B11). Die Grundlast ist fix und verteilt
  sich auf große Anwendungen besser als auf kleine Seiten.
- Angular zusätzlich: A3.

### G8 Asynchrone Registrierung · K1 (Direkt)

`await defineCustomElements()` muss vor dem ersten Rendern laufen (Top-Level-`await`, also `target: es2022`). Wird ein
Wrapper früher gerendert, erscheint die eigene Komponente sofort. Ihre KoliBri-Bausteine (`fink-button`) bleiben aber
undefiniert, bis der Loader fertig ist (E-R18). Die Adapter-Dokumentation regelt das. Beim direkten Einsatz muss man es
selbst wissen.

### G9 Attributnamen im direkten Einsatz · K2

Ohne Adapter gelten die HTML-Regeln: `_hideLabel="true"` wird zu `_hidelabel` und ignoriert. Das richtige Attribut ist
`_hide-label`, Objekte gehen nur als Property. Vue wandelt `_hide-label` korrekt in die Property um (E-V7). In Angular
mit importiertem Wrapper geht `_hideLabel="true"` auch statisch, weil der Wrapper es als Input setzt (E-A5).

### G10 Styling nur über Tokens und Theme · K10

> **Stand 0.6.1:** Seit 0.3.0 stehen die Tokens nur im Shadow Root (ADR-15). `--fink-color-primary` auf `:root` erreicht
> die Komponenten nicht mehr, am Element (`fink-button { … }`) schon (E-H11). Das App-CSS kann die Tokens nicht mehr
> lesen; die Vorlagen setzen deshalb die Schrift des Themes selbst auf `body` (seit 0.5.1).

Der Shadow DOM schirmt die Innenseite ab: `className`/`class` wirkt nur am Host. Anpassungen gehen über Tokens
(`--fink-color-primary`), `data-theme` und Theme-Overrides. Für ein Design System ist das gewollt, es sichert K12. Für
Teams, die Komponenten gewohnt per Utility-CSS anpassen, bleibt es eine Hürde, daher 1.

---

## 4. React (`@fink-ui/react`)

**Gut:** Props, Callbacks, Fink-Events (`onFinkTaskSelect`), Boolean-Props, Refs und Methoden funktionieren. Die Typen
der Props sind vollständig (E-R1, E-R2, E-R4, E-R5, E-R6), kontrollierte Werte von außen kommen an (E-R2). React 19 setzt
Properties statt Attributen. Die Inkompatibilität mit React 19.3 aus dem Basisvergleich (24.11.2026) tritt mit 19.3.1 und
0.1.12 nicht mehr auf.

### R1 React Hook Form: `register` ist wirkungslos und kompiliert · K4, K5

> **Stand v3: behoben.** `{...register('name')}` funktioniert ohne Controller (E-U4, E-U8): Die Bibliothek gibt den Feldern `value`, `checked` und `name`, der Wrapper bildet `onChange` auf das Event `input` (KoliBri) bzw. `finkChange` (eigene Komponenten) ab.

```tsx
// erwartet: 1 Zeile. Gemessen: getValues('name') bleibt beim Startwert (E-R7), tsc meldet nichts (E-R21)
<FinkInputText _label="Name" {...register('name')} />
```

**Rezept** (gemessen: Fehlermeldung, Wert und Submit über `FinkButton _type="submit"` korrekt, E-R15):

```tsx
<Controller
	name="name"
	control={control}
	rules={{ required: 'Bitte Namen angeben' }}
	render={({ field, fieldState }) => (
		<FinkInputText
			_label="Name"
			_required
			_value={field.value}
			_touched={fieldState.isTouched}
			_msg={fieldState.error ? { _type: 'error', _description: fieldState.error.message ?? '' } : undefined}
			_on={{ onInput: (_e, value) => field.onChange(String(value ?? '')), onBlur: () => field.onBlur() }}
		/>
	)}
/>
```

**Ursache:** `register` liest `ref.value` und `event.target.value`. **Fix (S):** `FinkController` bzw. `useFinkField()`
im Adapter, die genau dieses Rezept kapseln.

### R2 Theme-Wechsel setzt die ganze App zurück · K6

> **Stand v3: behoben.** `FinkProvider` montiert nur neu, wenn sich die KoliBri-Styles unterscheiden (`finkThemeStylesKey`), E-U7.
>
> **Stand 0.6.2: behoben.** `refreshFinkThemes` tauscht die Sheets in jedem Shadow Root (KoliBri und eigene
> Komponenten) gegen die des neuen Themes; `FinkProvider` montiert nur noch neu, wenn das Theme noch nicht geladen ist.
> Zähler, Eingabe und Element bleiben, die Farbe wechselt (E-H12); Test im Adapter (E-H14).
>
> **Stand 0.6.1: wieder offen, seit 0.3.0.** `finkThemeStylesKey(name)` liefert den Namen, jedes Theme hat eigene
> Styles, also montiert `FinkProvider` bei jedem Wechsel neu (`packages/react/src/provider.tsx`). Gemessen: Zähler 2 → 0,
> Eingabe „getippt“ → leer (E-H9).

```tsx
const { setTheme } = useFink();
setTheme('acme'); // gemessen: Zähler 1 → 0, getippter Text weg (E-R8)
```

**Ursache:** `FinkProvider` rendert `<Fragment key={theme}>{children}</Fragment>`. Damit wird bei jedem Wechsel alles
unter dem Provider neu montiert, obwohl die Tokens live wechseln (E-R16). **Fix (S):** nur neu montieren, wenn sich die
KoliBri-Overrides der beiden Themes unterscheiden, und dann nur die Fink-Teilbäume, nicht die App.

### R3 `'use client'` fehlt im veröffentlichten Bundle · K7

> **Stand v3: behoben** (Banner im Build, E-U10).

`src/components.ts` beginnt mit `'use client'`. unbuild verwirft die Direktive („Module level directives cause errors
when bundled“), `dist/index.mjs` enthält sie nicht (E-R10). Gefolgert, nicht mit Next.js gemessen: Importiert eine
Server Component des App Routers `FinkProvider` (nutzt `useState`), schlägt das fehl. Bis dahin braucht die App eine
eigene Client-Grenze:

```tsx
// app/fink.tsx
'use client';
export { FinkProvider, FinkButton, FinkInputText } from '@fink-ui/react';
```

**Fix (S):** die Direktive als Banner in den Build-Output schreiben. Das SSR-Grundproblem (G6) bleibt.

### R4 Ohne Adapter: Großschreibung im Event-Namen · K3

```tsx
<fink-task-list _tasks={tasks} onFinkTaskSelect={(e) => setTask(e.detail)} /> // feuert nicht (E-R12)
<fink-task-list _tasks={tasks} onfinkTaskSelect={(e) => setTask(e.detail)} /> // geht (E-R13)
```

React 19 nimmt bei Custom Elements den Rest hinter `on` wörtlich als Event-Namen (`FinkTaskSelect`). Typen für `<fink-*>`
gibt es nur mit eigener `IntrinsicElements`-Deklaration.

---

## 5. Vue (`@fink-ui/vue`)

**Gut:** `:_on`, `:_value`, Boolean-Attribute ohne Wert (`_required`), Fink-Events `@finkTaskSelect`/`@finkChange`
(E-V1, E-V2, E-V5). Direkt eingesetzte Elemente funktionieren mit `isCustomElement`, Events in beiden Schreibweisen
(E-V6, E-V7).

### V1 `v-model` ist wirkungslos, und `vue-tsc` schweigt · K4, K5

> **Stand v3: behoben.** Der Adapter erzeugt eigene KoliBri-Wrapper mit `v-model` (`scripts/kolibri-vue.mjs`), eigene Komponenten mit Wert bekommen es über `componentModels` (E-U5, E-U8).

```vue
<FinkInputText _label="Name" v-model="name" />
<!-- Feld leer, Tippen ändert name nicht; vue-tsc: kein Fehler (E-V3, E-V4) -->
```

**Ursache:** `@public-ui/vue` erzeugt die KoliBri-Wrapper ohne `modelProp`
(`defineContainer("kol-input-text", void 0, […], [], void 0, …)`), und `@fink-ui/vue` re-exportiert sie.

**Rezept in der App** (gemessen, E-V8):

```vue
<!-- FinkTextField.vue -->
<script setup lang="ts">
import { FinkInputText } from '@fink-ui/vue';

defineProps<{ label: string }>();
const model = defineModel<string>({ default: '' });
const on = { onInput: (_event: Event, value: unknown) => (model.value = String(value ?? '')) };
</script>

<template>
	<FinkInputText :_label="label" :_value="model" :_on="on" />
</template>
```

**Fix im Adapter (M, gemessen machbar, E-V9):** Statt die KoliBri-Wrapper zu re-exportieren, erzeugt
`rename-exports.mjs` eigene Wrapper mit `modelProp` und dem DOM-Event `input` (bei Checkbox und Radio `_checked`). Dann
geht `v-model` direkt, und `vue-tsc` prüft es:

```ts
import { defineContainer } from '@stencil/vue-output-target/runtime';
import type { JSX } from '@public-ui/components';

export const FinkInputText = defineContainer<JSX.KolInputText>('fink-input-text', undefined, [/* Props */], [], '_value', 'input');
```

Als Typ `JSX.KolInputText` nehmen: Mit `Components.KolInputText` verlangt `vue-tsc` auch die Methoden als Props (E-V9).

### V2 Direkter Einsatz braucht Compiler-Konfiguration · K1, K5

```ts
// vite.config.ts
vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('fink-') } } });
```

Danach gehen Props und Events (E-V6, E-V7), aber ohne Typprüfung in Templates. Gefolgert: Ohne die Option warnt Vue mit
„Failed to resolve component“.

### V3 Adapter mit Seiteneffekt beim Import · K9

> **Stand v3: behoben.** Die Wrapper rendern `fink-*` direkt; `setTagTransformer` und `@public-ui/vue` entfallen.

`@fink-ui/vue` ruft beim Import `setTagTransformer` aus `@public-ui/components` auf. Dafür landet ein Laufzeitteil von
KoliBri (≈ 25 KB min) statisch im Haupt-Chunk (E-B7), zusätzlich zur doppelten Stencil-Laufzeit (G7).

### V4 Nuxt nur im Client · K7

Siehe G6: Registrierung als Client-Plugin, Fink-Teil in `<ClientOnly>` (README des Adapters).

---

## 6. Angular (`@fink-ui/angular`)

**Gut:** Standalone-Komponenten mit `fink-*`-Selektoren und typisierten Inputs. Fink-Events als Outputs aktualisieren die
Ansicht korrekt, auch bei normalen Feldern (E-A3). Statische Attribute wie `_required` oder `_hideLabel="true"` gehen mit
importiertem Wrapper (E-A5).

### A1 `_on`-Callbacks aktualisieren die Ansicht nicht · K6

> **Stand v3: behoben.** Die generierten Komponenten führen `_on`-Callbacks in der Zone aus und rufen `markForCheck()` (`withChangeDetection`), E-U6, E-U8.

```ts
protected count = 0;
protected readonly onSave = { onClick: () => this.count++ }; // Ansicht bleibt 0 (E-A1 zoneless, E-A9 mit zone.js)

protected readonly count2 = signal(0);
protected readonly onSave2 = { onClick: () => this.count2.update((n) => n + 1) }; // geht (E-A2)
```

Die Callbacks laufen außerhalb von Angulars Wissen. Das gilt zoneless (Standard seit Angular 21) **und** mit `zone.js`,
weil die Registrierung vor `bootstrapApplication` liegt, wie die Doku es verlangt (E-A9). Outputs `(fink…)` sind nicht
betroffen (E-A3).

**Rezept** (gemessen, E-A10), auch für normale Felder:

```ts
export function finkOn<T extends Record<string, unknown>>(handlers: T): T {
	const cdr = inject(ChangeDetectorRef);
	const wrapped: Record<string, unknown> = {};
	for (const [key, handler] of Object.entries(handlers)) {
		wrapped[key] = typeof handler === 'function'
			? (...args: unknown[]) => { const result = handler(...args); cdr.markForCheck(); return result; }
			: handler;
	}
	return wrapped as T;
}

protected readonly onSave = finkOn({ onClick: () => this.count++ }); // im Feld-Initialisierer, wegen inject()
```

**Fix (S):** `finkOn` im Adapter exportieren und in der Doku als Regel nennen.

### A2 `ngModel` und `formControl` stürzen zur Laufzeit ab · K4, K5

> **Stand v3: behoben.** Jedes Formularfeld bindet `FinkValueAccessor` bzw. `FinkChangeValueAccessor` als `hostDirective`; `formControlName` und `ngModel` gehen nach dem Import der Komponente (E-U8).

```html
<fink-input-text _label="Name" [(ngModel)]="name"></fink-input-text>
<!-- ng build mit strictTemplates: ok. Laufzeit: TypeError: Cannot read properties of null (reading 'writeValue') (E-A4) -->
```

**Rezept** (gemessen mit `ngModel`, `formControl` und `setValue` von außen, E-A8), einmal je Eingabetyp:

```ts
@Directive({
	selector: 'fink-input-text[ngModel],fink-input-text[formControl],fink-input-text[formControlName]',
	providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FinkTextValueAccessor), multi: true }],
	host: { '(input)': 'handleInput($event)', '(focusout)': 'onTouched()' },
})
export class FinkTextValueAccessor implements ControlValueAccessor {
	private readonly el = inject(ElementRef).nativeElement as HTMLElement & {
		_value?: unknown;
		_disabled?: boolean;
		getValue(): Promise<unknown>;
	};
	private onChange: (value: string) => void = () => {};
	protected onTouched: () => void = () => {};

	writeValue(value: unknown): void {
		this.el._value = value ?? '';
	}
	registerOnChange(fn: (value: string) => void): void {
		this.onChange = fn;
	}
	registerOnTouched(fn: () => void): void {
		this.onTouched = fn;
	}
	setDisabledState(disabled: boolean): void {
		this.el._disabled = disabled;
	}
	protected async handleInput(event: Event): Promise<void> {
		this.onChange(String((event as CustomEvent).detail ?? (await this.el.getValue()) ?? ''));
	}
}
```

**Fix im Adapter (M):** `scripts/kolibri-angular.mjs` erzeugt solche Direktiven für alle Eingabe-Komponenten
(`kol-input-*`, `kol-select`, `kol-textarea`, `kol-combobox` …). Für die eigenen Komponenten gibt es im
Angular-Output-Target `valueAccessorConfigs`.

### A3 Alle 47 eigenen Komponenten im Bundle · K9

> **Stand v3: behoben.** Ohne `defineCustomElementFn` lädt der Loader nur genutzte Komponenten (E-U1, −58 KB gzip, E-U2).

`main.js` enthält 231 KB minifizierten Code aus `@fink-ui/components/dist/components`, also **alle** 47 eigenen
Komponenten, obwohl die Test-App eine nutzt (E-A7). Ursache im Code: `ProxyCmp` ruft `defineCustomElementFn()` direkt im
Decorator auf (`packages/angular/src/angular-component-lib/utils.ts`, Z. 117–119). Das ist ein Seiteneffekt beim Laden
des Moduls, deshalb kann der Bundler keine Klasse entfernen. **Fix (M):** die eigenen Komponenten wie die KoliBri-Wrapper
ohne `defineCustomElementFn` erzeugen und über den Loader registrieren. Das beseitigt zugleich die zweite Laufzeit (G7).

### A4 Direkter Einsatz schaltet die Typprüfung ab · K5

`schemas: [CUSTOM_ELEMENTS_SCHEMA]` erlaubt `<fink-timeline [_items]="items">` (E-A6), prüft aber weder Namen noch Typen.

### A5 Doku-Widerspruch zu statischen Attributen · K2

> **Stand 0.6.2: behoben.** README und Getting Started: Text-Props gehen mit importierter Komponente auch statisch.
>
> **Stand 0.6.1: offen.** `packages/angular/README.md` nennt weiter `[_hideLabel]="true"` als Pflicht.

README und Getting Started sagen, Props mit Großbuchstaben müssten gebunden werden (`[_hideLabel]="true"`). Mit
importiertem Wrapper geht `_hideLabel="true"` auch statisch (E-A5). Ohne Wrapper stimmt die Regel (G9). **Fix (S):** Doku
präzisieren.

---

## 7. Wie viel besser wären framework-eigene Komponenten?

### 7.1 Punkte bei gleicher Gewichtung

| Variante               | React     | Vue       | Angular   |
| ---------------------- | --------- | --------- | --------- |
| Direkt                 | 9 (38 %)  | 10 (42 %) | 9 (38 %)  |
| Adapter Ist            | 10 (42 %) | 11 (46 %) | 10 (42 %) |
| Adapter Fix            | 14 (58 %) | 16 (67 %) | 16 (67 %) |
| **Umgesetzt (v3)**     | 15 (63 %) | 15 (63 %) | 15 (63 %) |
| Nativ                  | 22 (92 %) | 22 (92 %) | 22 (92 %) |
| **Faktor nativ ÷ Ist** | **2,2×**  | **2,0×**  | **2,2×**  |
| **Faktor nativ ÷ Fix** | **1,57×** | **1,38×** | **1,38×** |
| **Faktor nativ ÷ v3**  | **1,47×** | **1,47×** | **1,47×** |

Den Rest nach den Fixes verursachen Eigenschaften, die Web Components grundsätzlich mitbringen oder die KoliBri vorgibt:
`_`-API (K2), mehrere Event-Modelle (K3), kein SSR (K7), Shadow DOM in Tests und beim Styling (K8, K10) und die feste
Grundlast (K9). React liegt nach den Fixes hinten, weil `register` nicht zu retten ist (K4, K5).

### 7.2 Gewichtet nach Einsatzzweck

Gewichte ×2 für das, was im jeweiligen Zweck zählt, ×0 für das, was dort keine Rolle spielt, sonst ×1.

| Profil                                                        | Gewichte                       | Ist (R/V/A)  | Fix (R/V/A)  | Nativ | Faktor nativ ÷ Fix |
| ------------------------------------------------------------- | ------------------------------ | ------------ | ------------ | ----- | ------------------ |
| gleich                                                        | alle ×1 (max. 24)              | 10 / 11 / 10 | 14 / 16 / 16 | 22    | 1,57 / 1,38 / 1,38 |
| **Fachverfahren** (hinter Anmeldung, Formulare, BITV-Pflicht) | K4 ×2, K11 ×2, K7 ×0 (max. 26) | 12 / 13 / 12 | 17 / 20 / 20 | 23    | 1,35 / 1,15 / 1,15 |
| **öffentliches Portal** (SEO, mobil, BITV-Pflicht)            | K7 ×2, K9 ×2, K11 ×2 (max. 30) | 12 / 13 / 12 | 17 / 19 / 19 | 27    | 1,59 / 1,42 / 1,42 |

Im Profil Fachverfahren (hinter Anmeldung, formularlastig) schließen die Fixes den größten Teil der Lücke. Für öffentliche
Portale bleibt ein deutlicher Abstand, weil SSR und Ladegewicht doppelt zählen. Gemessene Werte nach der Umsetzung:
Abschnitt 11.3 (Fachverfahren 1,21×, Portal 1,50×).

### 7.3 Ladegewicht und Ladezeit

- **Gemessen:** Fink-Anteil ≈ 250–280 KB gzip (E-B9). Erster Button bei Slow 4G nach 3,3–3,7 s statt 0,5–0,8 s ohne Fink
  (E-P1, E-P3), also +2,5 bis +3,0 s.
- **Vergleichsgröße aus dem Basisvergleich** ([ERKENNTNISSE.md](../experiments/basis-vergleich/ERKENNTNISSE.md), andere
  Messung, KoliBri 4.7): zwei gestaltete Komponenten auf React Aria 91 KB gzip Bibliothek (+ 59 KB React), auf Lion 56 KB.
- **Schätzung, nicht gemessen:** Native Komponenten für eine Seite wie die Test-Apps lägen bei 50–100 KB gzip über der
  Grundlinie. Bei 1,6 Mbit/s wären das ≈ 0,3–0,5 s mehr, also rund 1,0–1,3 s bis zum ersten Button statt 3,3–3,7 s.
  Fink liegt auf kleinen Seiten also beim Zwei- bis Dreifachen. Pro weiterer Komponente legt Fink nur 4–7 KB gzip zu
  (E-B11), mit wachsender Anwendung schrumpft der Abstand.

### 7.4 Preis der nativen Variante

- **Bauen und pflegen:** 97 Komponenten (47 eigene, 50 von KoliBri) je Framework, also 291 Implementierungen. Heute sind
  es 47 Stencil-Komponenten und ≈ 630 handgeschriebene Adapter-Zeilen (`packages/react/src/index.ts` und `provider.tsx`
  314, `packages/vue/src/index.ts` 111, `packages/angular/src/index.ts` und `scripts/kolibri-angular.mjs` 208). Alle
  übrigen Wrapper werden erzeugt.
- **Barrierefreiheit (K11):** Jede native Implementierung braucht eigene Prüfung (axe, Tastatur, Screenreader,
  Hochkontrast). Im Basisvergleich brauchte React Aria für den Hochkontrastmodus 23 und Lion 36 eigene CSS-Zeilen; bei
  KoliBri ist er enthalten. Deshalb nativ 1 statt 2.
- **Gleiches Verhalten (K12):** Drei Implementierungen laufen auseinander, heute ist das Verhalten durch eine
  Implementierung gleich. Deshalb nativ 1.
- **KoliBri-Dividende:** Verbesserungen in KoliBri kämen nicht mehr automatisch an (README, Basisvergleich).

---

## 8. Empfehlungen (priorisiert)

Aufwand: S ≤ 1 Tag, M 2–5 Tage, L > 5 Tage oder außerhalb von Fink. „Punkte“ = Gewinn bei gleicher Gewichtung.

| #   | Maßnahme                                                                                                                                                                                          | Paket         | Aufwand | Punkte                                               | Beleg für Machbarkeit                                       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ------- | ---------------------------------------------------- | ----------------------------------------------------------- |
| P1  | Vue: eigene KoliBri-Wrapper mit `modelProp` (`_value`/`input`, bei Checkbox und Radio `_checked`) statt Re-Export                                                                                 | vue           | M       | Vue K4 +2, K5 +1                                     | gemessen (E-V9)                                             |
| P1  | Angular: ValueAccessor-Direktiven für alle Eingabe-Komponenten erzeugen, `valueAccessorConfigs` für die eigenen                                                                                   | angular       | M       | Angular K4 +2, K5 +1                                 | gemessen (E-A8)                                             |
| P1  | Wrapper der eigenen Komponenten ohne statische `dist/components`-Kopie (Vue `includeImportCustomElements: false`, Angular ohne `defineCustomElementFn`, React native Wrapper mit Event-Abbildung) | alle          | M       | K9 +1 je Framework; −17 KB gzip, Angular −231 KB min | Grundlage gemessen (E-B1, E-A7, E-B10), Umsetzung gefolgert |
| P1  | React: `FinkProvider` montiert nur bei abweichenden Overrides neu, nie die ganze App                                                                                                              | react         | S       | React K6 +1                                          | gemessen (E-R16)                                            |
| P2  | React: `FinkController`/`useFinkField()` ausliefern                                                                                                                                               | react         | S       | React K4 +1                                          | gemessen (E-R15)                                            |
| P2  | Angular: `finkOn()` ausliefern und dokumentieren                                                                                                                                                  | angular       | S       | Angular K6 +1                                        | gemessen (E-A10)                                            |
| P2  | Testrezept (Browser-Mode bzw. `shadow-dom-testing-library`), Teardown-Fehler an KoliBri melden                                                                                                    | Doku, KoliBri | S       | K8 +1 je Framework                                   | gemessen (E-R19, E-R20)                                     |
| P2  | React: `'use client'` als Banner im Build                                                                                                                                                         | react         | S       | – (beseitigt Fehler in RSC)                          | gemessen (E-R10)                                            |
| P3  | Doku: Event-Regel (G1), statische Attribute in Angular (A5), Kleinschreibung bei React direkt (R4), `isCustomElement` (V2)                                                                        | Doku          | S       | –                                                    | –                                                           |
| P3  | Upstream an KoliBri: Hydrate-Build (SSR), `v-model` in `@public-ui/vue`, Overrides live tauschbar, Sprache ohne Neuladen                                                                          | KoliBri       | L       | K6, K7                                               | –                                                           |

P1 und P2 zusammen ergeben genau die Spalte „Fix“: React +4, Vue +5, Angular +6 Punkte.

**Stand v3:** alle P1-Maßnahmen und der `'use client'`-Banner sind umgesetzt; `FinkController` und `finkOn()` (P2) sind
überflüssig geworden, weil `register` und `_on` direkt funktionieren. Offen: Testrezept (P2), Doku (P3), Upstream (P3).

---

## 9. Kreuzverhör

Beteiligte Rollen: React-, Vue- und Angular-Entwickler, Design-System-Maintainer, Architekt, QA-Engineer,
A11y-Expertin, Performance-Engineer, Product Owner, Technical Writer und Reviewer für Widerspruchsfreiheit. Jeder Einwand
wurde, wo möglich, gemessen statt diskutiert.

### Runde 1 (auf Version 0: Hürdenliste ohne Code, Bewertung ohne Begründung)

| Rolle                    | Einwand                                                                                    | Prüfung                                                              | Ergebnis und Änderung                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Design-System-Maintainer | „Doppelte Laufzeit“: tote Bytes, oder laufen beide? Welche Definition gewinnt?             | Konstruktor im Browser (E-R17), Wrapper vor Registrierung (E-R18)    | **korrigiert:** beide aktiv, statische Kopie gewinnt, Lazy-Chunks der eigenen sind toter Code (G7, G8) |
| React-Entwickler         | Ist der Remount beim Theme-Wechsel ein KoliBri-Zwang oder ein Design-Fehler des Providers? | `data-theme` live umgeschaltet (E-R16)                               | **korrigiert:** Tokens wechseln live, Remount vermeidbar → Fix S (R2)                                  |
| QA-Engineer              | jsdom „findet nichts“: Liegt es nur am Shadow DOM? Gibt es einen Weg?                      | `shadow-dom-testing-library` (E-R19)                                 | **ergänzt:** Tests finden alles, Prozess endet aber mit Exit-Code 1 (G5)                               |
| Angular-Entwickler       | E-A1 ist normales zoneless-Verhalten und kein Fink-Problem; mit zone.js geht es.           | gleiche App mit `zone.js` (E-A9)                                     | **Einwand widerlegt:** auch mit zone.js bleibt die Ansicht stehen (A1)                                 |
| Vue-Entwickler           | Ist `v-model` grundsätzlich unmöglich oder nur nicht verdrahtet?                           | Quelltext `@public-ui/vue`, eigener `defineContainer` (E-V9)         | **ergänzt:** Fix im Adapter machbar, Vue K4 nach Fix 2                                                 |
| Architekt                | Gleichgewichtung verzerrt: Fachverfahren hinter Anmeldung brauchen kein SSR.               | –                                                                    | Profile in 7.2                                                                                         |
| A11y-Expertin            | „Nativ = 1 bei A11y“ ist pauschal.                                                         | Basisvergleich: Hochkontrast bei React Aria +23, Lion +36 CSS-Zeilen | Begründung in 7.4                                                                                      |
| Product Owner            | „Doppelt so gut“ hilft bei der Entscheidung nicht. Was kostet es, die Lücke zu schließen?  | –                                                                    | Spalte „Fix“, Aufwände (8), Preis nativ (7.4)                                                          |
| Technical Writer         | Hürden ohne Code, Ursache und Rezept; der Direkteinsatz fehlt.                             | –                                                                    | jede Hürde mit Code, Ursache, Beleg und Fix; Spalte „Direkt“                                           |

### Runde 2 (auf Version 1)

| Rolle                    | Einwand                                                                                                      | Prüfung                                               | Ergebnis und Änderung                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Reviewer                 | „Direkt K9 = 1“ ist nicht gemessen, nur behauptet.                                                           | Vue-App ohne Adapter gebaut und geladen (E-B10, E-P2) | **bestätigt:** keine statische Kopie, −35 KB gzip, −0,9 s; Empfehlung „Vue direkt“ in der Entscheidungstabelle |
| Reviewer                 | Vue verliert bei K5 einen Punkt, weil `vue-tsc` schweigt. Meldet `tsc` in React das wirkungslose `register`? | `tsc --strict` über `{...register('name')}` (E-R21)   | **korrigiert:** `tsc` schweigt ebenfalls → React K5 von 2 auf 1, Summen 11 → 10 und 15 → 14                    |
| Reviewer                 | „4–7 KB je Komponente“ verweist auf die falsche Messung.                                                     | Entry-Chunks einzeln erfasst                          | **korrigiert:** eigener Beleg E-B11                                                                            |
| Angular-Entwickler       | Der Fix für A1 („Wrapper ruft `markForCheck`“) ist nur behauptet.                                            | `finkOn()` gebaut und gemessen (E-A10)                | **bestätigt:** Rezept in A1, Fix S statt M, eigene Zeile in 8                                                  |
| Performance-Engineer     | 68–74 Dateien und 250 KB sagen Nutzern wenig. Was heißt das im Netz?                                         | Slow 4G, gzip-Server, Median aus 3 (E-P1–P3)          | **ergänzt:** +2,5 bis +3,0 s bis zum ersten Button (G7, 7.3); Schätzung nativ ausdrücklich als Schätzung       |
| QA-Engineer              | Gilt der Exit-Code 1 nur mit `shadow-dom-testing-library`?                                                   | `fink.test.tsx` ohne die Bibliothek (E-R20)           | **verallgemeinert:** jeder jsdom-Lauf mit Fink endet mit 1 (G5)                                                |
| Architekt                | Profile angekündigt, aber nicht gerechnet.                                                                   | Rechnung je Profil                                    | 7.2 mit Faktoren: Fachverfahren nach Fix 1,15–1,35×                                                            |
| Product Owner            | Welche Maßnahme bringt wie viel? Was ist gemessen, was gefolgert?                                            | –                                                     | Tabelle 8 mit Punkten und Beleg-Spalte; P1+P2 ergeben exakt die Fix-Spalte                                     |
| Junior-Entwicklerin      | Welchen Weg soll ich in meinem Projekt nehmen?                                                               | –                                                     | Entscheidungstabelle in der Kurzfassung                                                                        |
| Design-System-Maintainer | Die Kurzfassung darf nicht stärker formulieren als die Belege.                                               | Abgleich Kurzfassung ↔ Belege                         | Schätzungen und Folgerungen in Kurzfassung und 7.3 gekennzeichnet                                              |

---

## 10. Widerspruchsprüfung

Nach Runde 2 abgeglichen:

1. **Summen:** Jede Spaltensumme in Abschnitt 2 ergibt sich aus den Zeilen. Die Prozente in 7.1 sind Summe ÷ 24, die
   Faktoren nativ ÷ Ist bzw. Fix.
2. **Ist → Fix:** Die Differenz entspricht genau den Punkten aus Tabelle 8 (React +4: K4, K6, K8, K9; Vue +5: K4 +2,
   K5, K8, K9; Angular +6: K4 +2, K5, K6, K8, K9).
3. **Gleiche Regel, gleiche Note:** Schweigt die Typprüfung bei wirkungsloser Formular-Bindung, gibt es bei K5 höchstens
   1, in allen drei Frameworks (E-R21, E-V4, E-A4).
4. **Theme:** Überall gilt „Tokens live, Overrides beim Mounten“ (G4, R2, E-R16). Die frühere Aussage „Theme-Wechsel
   braucht Remount“ ist entfernt.
5. **Doppelte Laufzeit:** Überall gilt „beide aktiv“ (G7, E-B1, E-R17). Für den Direkteinsatz gemessen: keine Kopie
   (E-B10).
6. **Angular statische Attribute:** gehen mit Wrapper (E-A5), ohne Wrapper nicht (G9). A5 nennt die Doku-Stelle, die
   das zu pauschal sagt.
7. **Gemessen oder gefolgert:** Folgerungen stehen nur in R3 (Next.js), V2 (Vue-Warnung), G5 (Vitest-Filter), G7 (Task-Queues), 7.3 (Schätzung nativ) und in den Fix-Umsetzungen von P1 Zeile 3. Jede ist so
   markiert.

## 11. Runde 3: Umsetzung in Bibliothek und Adaptern

Vorgabe für diese Runde: **so wenig Overhead im App-Layer wie möglich**; jede Hürde wird in der Bibliothek oder im
Adapter gelöst, nicht mit einem Rezept in der App. Belege: E-U1–U10 in
[results.md](../experiments/dx-adapter/results.md) und die Showcase-Apps, heute die Vorlagen von [`@fink-ui/create-app`](../packages/create-app/templates).

### 11.1 Was sich geändert hat

| Ebene                 | Änderung                                                                                                                                                                                                                                       | Behebt         |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `@fink-ui/components` | `src/global/form-fields.ts`: KoliBri-Felder (13) und eigene Komponenten mit Wert (8) bekommen `value`, `checked` (Checkbox, dazu `type`) und `name` wie ein `<input>`; `fink-input-radio` wird beim Event angeglichen; Listen per Test geprüft | G3, R1, V1, A2 |
| `@fink-ui/components` | Vue-Output-Target ohne `dist/components` (`includeImportCustomElements: false`), `componentModels` für die eigenen Komponenten mit Wert                                                                                                        | V1, G7         |
| `@fink-ui/theme`      | `finkThemeStylesKey()`: gleicher Schlüssel, wenn zwei Themes dieselben KoliBri-Styles erzeugen                                                                                                                                                 | R2             |
| `@fink-ui/react`      | `scripts/lazy-wrappers.mjs` + `src/create-component.ts`: Wrapper der eigenen Komponenten ohne `dist/components`; `onChange` → `finkChange` bzw. `input`; `'use client'`-Banner; `FinkProvider` mit `finkThemeStylesKey`                        | G7, R1–R3      |
| `@fink-ui/vue`        | `scripts/kolibri-vue.mjs` statt Re-Export von `@public-ui/vue`: Container für `fink-*` mit `v-model` an `_value`/`_checked`; Abhängigkeit `@public-ui/vue` entfällt                                                                            | V1, V3         |
| `@fink-ui/angular`    | `scripts/lazy-proxies.mjs`: ohne `defineCustomElementFn`; `FinkValueAccessor`/`FinkChangeValueAccessor` als `hostDirectives`; `_on` über `withChangeDetection`                                                                                 | A1–A3, G7      |

Code der Lösung: ≈ 400 Zeilen in Bibliothek und Adaptern, davon die Hälfte Generatoren. Neue Tests: `form-fields.test.mjs`
(3), `lazy-wrappers.test.mjs` (3), `lazy-proxies.test.mjs` (4), erweitertes `rename-exports.test.mjs`.

### 11.2 Vorher und nachher

| Messung                                                              | React             | Vue           | Angular         | Beleg                   |
| -------------------------------------------------------------------- | ----------------- | ------------- | --------------- | ----------------------- |
| Stencil-Laufzeiten im Bundle                                         | 2 → 1             | 2 → 1         | 2 → 1           | E-B1 → E-U1             |
| übertragenes JS, gzip                                                | 330 → 311 KB      | 278 → 251 KB  | 326 → 268 KB    | E-B2 → E-U2             |
| Slow 4G bis zum ersten Button                                        | 3,54 → 3,51 s     | 3,26 → 3,10 s | 3,71 → 3,28 s   | E-P1 → E-U3             |
| Formular-Bindung der Framework-Bibliothek ohne Rezept                | nein → ja         | nein → ja     | Absturz → ja    | E-R7/V3/A4 → E-U4/U5/U8 |
| Zustand nach `_on`-Callback bzw. Theme-Wechsel                       | verloren → bleibt | –             | stale → aktuell | E-R8/A1 → E-U7/U6       |
| Rezept-Zeilen im App-Code (Controller, Wrapper, Direktive, `finkOn`) | 30 → 0            | 22 → 0        | 51 → 0          | 11.4                    |

Die Ladezeit sinkt weniger als das Gewicht: Den größten Teil tragen KoliBri und das Theme (E-B6), die unverändert bleiben.

### 11.3 Punkte nach der Umsetzung

Spalte **U** = umgesetzt und gemessen. Abweichungen von der Prognose „F“ (Abschnitt 2) sind begründet.

| Kriterium | React F | React U | Vue F  | Vue U  | Ang. F | Ang. U |   N    | Begründung für U                                                                                      |
| --------- | :-----: | :-----: | :----: | :----: | :----: | :----: | :----: | ----------------------------------------------------------------------------------------------------- |
| K4        |    1    |  **2**  |   2    |   2    |   2    |   2    |   2    | `register`, `v-model`, Reactive Forms ohne Rezept (E-U4, E-U5, E-U8); React besser als prognostiziert |
| K5        |    1    |  **2**  |   2    |   2    |   2    |   2    |   2    | die Bindung, die der Typprüfer durchlässt, funktioniert jetzt auch                                    |
| K6        |    1    |    1    |   1    |   1    |   1    |   1    |   2    | Theme und `_on` behoben (E-U6, E-U7); KoliBri-Texte wechseln die Sprache weiter erst nach Neuladen    |
| K8        |    1    |  **0**  |   1    | **0**  |   1    | **0**  |   2    | Testrezept (P2) nicht umgesetzt                                                                       |
| K9        |    1    |    1    |   1    |   1    |   1    |   1    |   2    | eine Laufzeit (E-U1), Grundlast bleibt (E-U3)                                                         |
| übrige    |  wie F  |  wie F  | wie F  | wie F  | wie F  | wie F  |        | K1 2, K2 1, K3 1, K7 0, K10 1, K11 2, K12 2                                                           |
| **Summe** | **14**  | **15**  | **16** | **15** | **16** | **15** | **22** |                                                                                                       |

| Profil (Gewichte wie 7.2)     | Ist (R/V/A)  | **Umgesetzt** | Nativ | Faktor nativ ÷ Ist | **Faktor nativ ÷ umgesetzt** |
| ----------------------------- | ------------ | ------------- | ----- | ------------------ | ---------------------------- |
| gleich (max. 24)              | 10 / 11 / 10 | **15**        | 22    | 2,2 / 2,0 / 2,2    | **1,47×**                    |
| Fachverfahren (max. 26)       | 12 / 13 / 12 | **19**        | 23    | 1,9 / 1,8 / 1,9    | **1,21×**                    |
| öffentliches Portal (max. 30) | 12 / 13 / 12 | **18**        | 27    | 2,3 / 2,1 / 2,3    | **1,50×**                    |

Mit dem Testrezept (K8 +1) wären es 16 Punkte und 1,38× bei gleicher Gewichtung. Die drei Frameworks liegen jetzt gleich
auf, weil dieselben Mechanismen der Bibliothek in allen dreien greifen.

### 11.4 Was im App-Code übrig bleibt

Vorher brauchte jede App ein Rezept (Belege E-R15, E-V8, E-A8, E-A10). Jetzt bindet jede Framework-Bibliothek direkt:

```tsx
// React: React Hook Form ohne Controller – KoliBri-Feld und eigene Komponente gleich
<FinkInputText _label="Vorname" {...register('firstName')} />
<FinkRating _label="Zufriedenheit" {...register('satisfaction')} />
```

```vue
<!-- Vue: v-model an Adapter-Komponenten -->
<FinkInputText v-model="values.firstName" _label="Vorname" />
<FinkTagInput v-model="values.tags" _label="Schlagworte" />
```

```html
<!-- Angular: Reactive Forms, nur die Komponente importieren -->
<fink-input-text formControlName="firstName" _label="Vorname"></fink-input-text>
<fink-button _label="Speichern" [_on]="{ onClick: save }"></fink-button>
<!-- save() darf normale Felder ändern -->
```

Die Showcase-Apps (Startseite im Stil der Framework-Seed-Apps, Formular mit 16 Feldern, Fehlerliste, Bestätigungsdialog
mit Tabelle) teilen Inhalt und Validierung (`packages/create-app/shared/model.ts`) und unterscheiden sich nur in der Bindung. Rezept-Zeilen:
0 in allen drei (E-U9).

### 11.5 Kreuzverhör Runde 3 (auf die Umsetzung)

| Rolle            | Einwand                                                                                                                                    | Ergebnis                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Architekt        | Die Bibliothek patcht Prototypen fremder (KoliBri-)Klassen. Was, wenn KoliBri selbst `value` einführt?                                     | `alias()` überspringt vorhandene Properties; die Tag-Listen prüft ein Test gegen die KoliBri-Typen (`form-fields.test.mjs`).  |
| Frontend React   | `register` sah im ersten Lauf nichts: React Hook Form sucht das Feld über `event.target.name`, React setzte `name` nur als Attribut.       | `name` im Alias; Werte, die vor dem Patch gesetzt wurden (KoliBri registriert asynchron), werden übertragen. Gemessen (E-U4). |
| Frontend Angular | `writeValue` läuft oft vor der Definition des Elements; ein früh gesetztes `value` verdeckt den Alias.                                     | Der Accessor schreibt `_value`/`_checked`; diese übernimmt Stencil beim Upgrade.                                              |
| QA               | `fink-input-radio` meldete im ersten E2E-Lauf den alten Wert.                                                                              | Ursache in KoliBri (Event vor `_value`); Ausgleich in der Capture-Phase der Bibliothek, E2E 20/20.                            |
| Barrierefreiheit | Eigene Komponenten mit Wert (`fink-rating`, `fink-segmented`, `fink-tag-input`) haben kein `_msg`/`_touched`; die App zeigt Fehler selbst. | Offen, neue Empfehlung P2: `_msg` und `_touched` für eigene Formularkomponenten.                                              |
| QA               | Die Theme-Screenshot-Tests schlagen fehl.                                                                                                  | Vorbestehend: gleiche 141 Fehler ohne die Änderung (Container-Rendering); nicht Teil dieser Runde.                            |

### 11.6 Offen

- **SSR (K7)** und **Shadow DOM in jsdom (K8)**: unverändert; Testrezept und KoliBri-Hydrate-Build wie in Abschnitt 8.
- **Sprachwechsel** der KoliBri-Texte nur per Neuladen (G4).
- **Grundlast:** KoliBri und Theme bleiben der größte Teil der Ladezeit (E-U3).
- **`_msg`/`_touched` für eigene Formularkomponenten** (11.5).

Stand 0.6.1 dieser Punkte: Checkliste in Abschnitt 14.

---

## 12. Entwicklung von 0.1.0 bis 0.6.1

Vorgabe für Version 4: festhalten, wie es vorher war, wie es dazwischen war und wo es heute steht. Dafür ist jede
veröffentlichte Version von `@fink-ui/create-app` (ab 0.1.13, davor gab es das Paket nicht) aus npm angelegt, gebaut
und mit **derselben** Messlatte gemessen worden, auch mit der E2E-Prüfung von heute
([experiments/dx-adapter/history](../experiments/dx-adapter/history), E-H1–E-H11 in
[results.md](../experiments/dx-adapter/results.md#version-4-messreihe-über-alle-releases-0113--061)). Gemessen wird
die Showcase-Vorlage (Startseite, Formular mit 16 Feldern, Dialog), nicht die Mini-Apps der Abschnitte 1–10. Die
absoluten Werte sind deshalb nicht mit E-B/E-P vergleichbar, die Versionen untereinander schon.

### 12.1 Zeitleiste

| Phase                       | Version     | Was sich für Entwickler geändert hat                                                                                                                                                                  | Wirkung (Beleg)                                                                             |
| --------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Vorgeschichte               | 0.1.0–0.1.9 | Adapter für React, Vue und Angular, `fink-*` als Tag-Präfix, Themes als Module, `sideEffects` (0.1.7); React lädt KoliBri zweimal                                                                     | ganze Seite 488 KB gzip ([Basisvergleich](../experiments/basis-vergleich/ERKENNTNISSE.md))  |
|                             | 0.1.10      | KoliBri wird nur noch einmal geladen                                                                                                                                                                  | 488 → 340 KB gzip (Basisvergleich)                                                          |
| Ausgangslage dieses Reports | 0.1.12      | eine Output-Target-Laufzeit; Formulare nur mit Rezept, zwei Stencil-Laufzeiten, Angular-Ansicht veraltet, kein SSR                                                                                    | 10–11 von 24 Punkten (Abschnitte 1–10)                                                      |
| Runde 3                     | 0.1.13      | eine Stencil-Laufzeit; `register`, `v-model`, Reactive Forms ohne Rezept; Angular `_on`; Theme-Wechsel behält den Zustand; `'use client'`; `@fink-ui/create-app` mit acht Vorlagen                    | 15 von 24 (Abschnitt 11); axe 5 Befunde (E-H4)                                              |
| Vorlagen                    | 0.1.14      | Vorlagen englisch, Hell/Dunkel-Schalter, pnpm-11-Fix                                                                                                                                                  | axe 5 → 2 (E-H4), E2E 29/31 (E-H5)                                                          |
| Server-Rendering            | 0.1.15      | `@fink-ui/react/ssr` und `<FinkProvider ssr>`; Farbschema-Helfer in allen Adaptern; die Vorlage `react-router` rendert auf dem Server                                                                 | HTML mit 47 Shadow Roots, ohne JS gestaltet; warme Antwort 1,19 s (E-H7)                    |
|                             | 0.1.16      | SSR schneller, Prerender-Fix, Vorlagen ohne axe-Befund                                                                                                                                                | warme Antwort 1,19 s → 90 ms (E-H7), axe 0, E2E 31/31                                       |
| Theme-Umbau                 | 0.2.0       | Die Bibliothek bringt kein Theme mehr mit (`registerFinkTheme`); das Theme liegt privat im Website-Repo, nicht auf npm                                                                                | **Vorlagen ohne Theme**: Verdana, eckige Buttons (E-H3); leichter nur, weil das Theme fehlt |
|                             | 0.3.0       | Tokens nur im Shadow Root (ADR-15); `finkThemeStylesKey` liefert den Namen                                                                                                                            | **R2 wieder offen** (E-H9), `:root`-Tokens wirkungslos (E-H11)                              |
|                             | 0.4.0       | `@fink-ui/theme-default` auf npm, Anmeldung mit `import '@fink-ui/theme-default/auto'`; Font Awesome optional; Theme-Chunk 44 → 22 KB gzip; `fink.css` lädt nur noch `@font-face`                     | wieder gestaltet; gegenüber 0.1.16 JS −41 KB, CSS −27 KB gzip (E-H1)                        |
| Theme in den Komponenten    | 0.5.0       | Farben und Typografie der eigenen Komponenten kommen aus dem Theme (`FINK-<TAG>`); SSR im Light DOM als Vorschau (`lightDom`, `theme-ssr.min.css`); `idOffset`                                        | Gewicht gleich (E-H1)                                                                       |
|                             | 0.5.1–0.5.4 | Vorlagen setzen die Schrift des Themes auf `body` (0.5.1); Skip-Link, kolicons-`@font-face` (0.5.2); KoliBri-Tabellen im SSR, gepatcht (0.5.3); eigene Komponenten werden wie KoliBri gethemt (0.5.4) | E2E 31/31 ab 0.5.1 (E-H5)                                                                   |
| KoliBri beta.8              | 0.6.0–0.6.1 | Theme als Fragment-Listen (Theme-CSS in großen Szenarien −20 bis −38 %), adopted-style-sheets rc.9, `@public-ui/react` statt `react-v19`, Typ `FinkThemeStyleLoader`                                  | Gewicht und Ladezeit gleich (E-H1, E-H2)                                                    |

### 12.2 Alle Zwischenstände gemessen

R/V/A = React / Vue / Angular. Slow 4G: Zeit bis zum ersten bedienbaren Button, Median aus 3. E2E: die 31 Prüfungen
von heute (axe hell und dunkel, Startseite, Formular per Tastatur und Maus, Dialog, Zurücksetzen, Farbschema).

| Version | JS gzip (R/V/A) | CSS gzip | Slow 4G (R/V/A)      | Theme aktiv | axe | E2E   | react-router: Server-Rendering       |
| ------- | --------------- | -------- | -------------------- | ----------- | --- | ----- | ------------------------------------ |
| 0.1.13  | 372 / 319 / 333 | 28–29 KB | 4,51 / 4,20 / 4,34 s | ja          | 5   | – ¹   | nein (SPA)                           |
| 0.1.14  | 372 / 319 / 334 | 30–31 KB | 4,52 / 4,23 / 4,40 s | ja          | 2   | 29/31 | nein (SPA)                           |
| 0.1.15  | 377 / 322 / 338 | 30–31 KB | 4,54 / 4,25 / 4,37 s | ja          | 2   | 29/31 | ja, warm 1.187 ms, ohne JS gestaltet |
| 0.1.16  | 377 / 322 / 338 | 30–31 KB | 4,53 / 4,25 / 4,41 s | ja          | 0   | 31/31 | ja, warm 90 ms, ohne JS gestaltet    |
| 0.2.0   | 310 / 256 / 271 | 3 KB     | 3,97 / 3,70 / 4,15 s | **nein**    | 0   | 30/31 | ja, warm 82 ms, **ungestaltet**      |
| 0.3.0   | 311 / 256 / 271 | 3 KB     | 3,95 / 3,68 / 4,11 s | **nein**    | 0   | 30/31 | ja, warm 80 ms, **ungestaltet**      |
| 0.4.0   | 336 / 281 / 296 | 4 KB     | 4,16 / 3,89 / 4,31 s | ja          | 0   | 30/31 | ja, warm 101 ms, ohne JS gestaltet   |
| 0.5.0   | 340 / 285 / 300 | 4 KB     | 4,17 / 3,90 / 4,32 s | ja          | 0   | 30/31 | ja, warm 97 ms, ohne JS gestaltet    |
| 0.5.1   | 340 / 285 / 300 | 4 KB     | 4,19 / 3,90 / 4,32 s | ja          | 0   | 31/31 | ja, warm 94 ms, ohne JS gestaltet    |
| 0.5.2   | 338 / 284 / 299 | 4 KB     | 4,18 / 3,92 / 4,33 s | ja          | 0   | 31/31 | ja, warm 95 ms, ohne JS gestaltet    |
| 0.5.3   | 338 / 284 / 299 | 4 KB     | 4,18 / 3,94 / 4,33 s | ja          | 0   | 31/31 | ja, warm 99 ms, ohne JS gestaltet    |
| 0.5.4   | 339 / 284 / 299 | 4 KB     | 4,19 / 3,91 / 4,33 s | ja          | 0   | 31/31 | ja, warm 98 ms, ohne JS gestaltet    |
| 0.6.0   | 339 / 285 / 300 | 4 KB     | 4,22 / 3,96 / 4,32 s | ja          | 0   | 31/31 | ja, warm 93 ms, ohne JS gestaltet    |
| 0.6.1   | 339 / 285 / 300 | 4 KB     | 4,22 / 3,92 / 4,31 s | ja          | 0   | 31/31 | ja, warm 114 ms, ohne JS gestaltet   |

¹ Die Vorlagen von 0.1.13 sind deutsch und ohne Dunkel-Schalter, die heutige Prüfung bricht nach 4 von 31 ab. Der
damalige Showcase-Test bestand 20/20 (E-U8).

Was die Reihe zeigt:

- **Gewicht und Ladezeit:** Bis 0.1.16 leicht steigend (+5 KB JS für die Hydrierung in React), dann −38 / −37 / −38 KB
  JS und −27 KB CSS gzip. Den Schritt bringt das Theme-Paket in 0.4.0: Font Awesome nur auf Wunsch, ein halb so großer
  Theme-Chunk, `fink.css` ohne Icon-CSS. Slow 4G: −0,31 / −0,33 / −0,10 s gegenüber 0.1.16. Die Abstände zwischen
  den Frameworks bleiben konstant: Vue 54 KB, Angular 39 KB leichter als React.
- **Der Tiefpunkt dazwischen:** 0.2.0 und 0.3.0 waren leichter und schneller, aber nur, weil das Theme fehlte. Wer in
  diesen zwei Releases `npm create @fink-ui/app` aufrief, bekam eine ungestaltete App und in der Konsole „Kein Theme
  angemeldet“ (E-H3). Die E2E-Prüfung von heute hätte das **nicht** aufgehalten: 30 von 31 Prüfungen bestehen auch
  ohne Theme. Nur die Prüfung „Hero in der Schrift des Themes“ schlägt an, und die kam erst mit 0.5.1.
- **Folgeschaden von ADR-15:** Von 0.3.0 bis 0.5.0 stand der Text der Vorlagen außerhalb der Komponenten in der
  Standardschrift des Browsers, weil die Tokens das Dokument nicht mehr erreichen (E-H5, E-H11).
- **Barrierefreiheit der Vorlagen:** axe-Befunde 5 → 2 → 0 (0.1.13 → 0.1.14 → 0.1.16) und seither stabil, in Hell
  und Dunkel.
- **Server-Rendering:** Die Antwortzeit ist seit 0.1.16 stabil bei rund 0,1 s warm. Das HTML wuchs mit dem Theme der
  eigenen Komponenten von 764 auf 844 KB (gzip 39,8 → 42,3 KB).
- **Installation:** `node_modules` ist etwa gleich geblieben (React ≈ 160, Vue ≈ 105, Angular ≈ 320 MB, E-H6).
- **Konsole:** In jeder Version und jedem Framework steht dieselbe KoliBri-Warnung „[Theming] The presetting of theme
  options is only relevant by using 'fixed' detection mode.“ (E-H8). Ursache: `packages/components/src/global/script.ts`
  übergibt `theme: { detect: 'auto', name: … }`.

### 12.3 Was zwischendurch zurückging

| Rückschritt                                                  | seit  | Stand 0.6.1                                                                                                                                        |
| ------------------------------------------------------------ | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vorlagen ohne Theme                                          | 0.2.0 | behoben in 0.4.0                                                                                                                                   |
| Fließtext der Vorlagen in der Standardschrift des Browsers   | 0.3.0 | behoben in 0.5.1, mit einer Zeile App-CSS je Vorlage                                                                                               |
| React: Theme-Wechsel setzt den App-Zustand zurück (R2)       | 0.3.0 | **offen** (E-H9); behoben in 0.6.2 (E-H12)                                                                                                         |
| Tokens auf `:root` erreichen die Komponenten nicht           | 0.3.0 | **offen**, Absicht von ADR-15; die Doku empfiehlt seit 0.6.2 das Element (E-H11)                                                                   |
| [Getting Started](getting-started.md) beschreibt Stand 0.2.0 | 0.4.0 | **offen**: Framework-Schritte ohne `@fink-ui/theme-default`; „Themes privat im Website-Repo“; „Tokens auf `:root` überschreiben“; behoben in 0.6.2 |

Gemeinsam ist allen fünf: Ein Architekturschritt (Theme aus der Bibliothek, Tokens in den Shadow Root) war in sich
richtig und getestet. Was ihn nicht überlebt hat, waren Eigenschaften, die nur eine Anwendung sieht: der
Zustand beim Theme-Wechsel, das App-CSS, die Anleitung. Daraus folgt Empfehlung 8 in Abschnitt 15.

---

## 13. Stand heute (0.6.1): Bewertung

Spalten: **v2** = Ist 0.1.12 (Abschnitt 2), **v3** = umgesetzt 0.1.13 (11.3), **v4** = heute. N wie in Abschnitt 2.

| Kriterium                                  | React v2 | React v3 | **React v4** | Vue v2 | Vue v3 | **Vue v4** | Ang. v2 | Ang. v3 | **Ang. v4** |   N    | Begründung für v4                                                                                                                                 |
| ------------------------------------------ | :------: | :------: | :----------: | :----: | :----: | :--------: | :-----: | :-----: | :---------: | :----: | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| K1 Einstieg und Setup                      |    2     |    2     |      2       |   2    |   2    |     2      |    2    |    2    |      2      |   2    | ein Befehl mit Vorlage; von Hand zwei Pakete und zwei Importe. Getting Started veraltet (12.3), nicht abgezogen, weil README und Vorlagen stimmen |
| K2 API nach Framework-Konvention           |    1     |    1     |      1       |   1    |   1    |     1      |    1    |    1    |      1      |   2    | `_`-API von KoliBri (G2)                                                                                                                          |
| K3 Events und Callbacks                    |    1     |    1     |      1       |   1    |   1    |     1      |    1    |    1    |      1      |   2    | drei Ereigniswege, Regel nicht dokumentiert (G1)                                                                                                  |
| K4 Formular-Integration                    |    0     |    2     |      2       |   0    |   2    |     2      |    0    |    2    |      2      |   2    | E2E 31/31 mit `register`, `v-model`, Reactive Forms (E-H5)                                                                                        |
| K5 Typprüfung fängt Fehlbenutzung          |    1     |    2     |      2       |   1    |   2    |     2      |    1    |    2    |      2      |   2    | unverändert                                                                                                                                       |
| K6 Reaktivität und Zustandserhalt          |    0     |    1     |    **0**     |   1    |   1    |     1      |    0    |    1    |      1      |   2    | React: Theme-Wechsel setzt zurück (E-H9), Sprache per Neuladen. Vue/Angular: Sprache per Neuladen; Theme-Wechsel hat dort keinen Helfer           |
| K7 Server-Rendering                        |    0     |    0     |    **1**     |   0    |   0    |     0      |    0    |    0    |      0      |   2    | React: React Router rendert mit Theme, ohne JS gestaltet (E-H7); Next.js nur im Client. Nuxt und Angular nur im Client                            |
| K8 Unit-Tests in jsdom                     |    0     |    0     |    **1**     |   0    |   0    |   **1**    |    0    |    0    |    **1**    |   2    | mit `shadow-dom-testing-library` grün, Exit-Code 0 (E-H10, React gemessen; Vue/Angular gefolgert, gleiche Laufzeit)                               |
| K9 Bundle und Ladeverhalten                |    0     |    1     |      1       |   0    |   1    |     1      |    0    |    1    |      1      |   2    | −38 KB JS, −27 KB CSS seit 0.1.16 (E-H1); die Grundlast bleibt                                                                                    |
| K10 Styling-Anpassung                      |    1     |    1     |      1       |   1    |   1    |     1      |    1    |    1    |      1      |   2    | Tokens am Element statt auf `:root` (E-H11)                                                                                                       |
| K11 Barrierefreiheit ohne Eigenaufwand     |    2     |    2     |      2       |   2    |   2    |     2      |    2    |    2    |      2      |   1    | Vorlagen axe-frei hell und dunkel (E-H4)                                                                                                          |
| K12 gleiches Verhalten in allen Frameworks |    2     |    2     |      2       |   2    |   2    |     2      |    2    |    2    |      2      |   1    | eine Implementierung                                                                                                                              |
| **Summe (max. 24)**                        |  **10**  |  **15**  |    **16**    | **11** | **15** |   **16**   | **10**  | **15**  |   **16**    | **22** |                                                                                                                                                   |

| Profil (Gewichte wie 7.2)     | v2 (R/V/A)   | v3  | **v4 (R/V/A)**   | Nativ | Faktor nativ ÷ v2 | Faktor nativ ÷ v3 | **Faktor nativ ÷ v4**  |
| ----------------------------- | ------------ | --- | ---------------- | ----- | ----------------- | ----------------- | ---------------------- |
| gleich (max. 24)              | 10 / 11 / 10 | 15  | **16 / 16 / 16** | 22    | 2,2 / 2,0 / 2,2   | 1,47              | **1,38**               |
| Fachverfahren (max. 26)       | 12 / 13 / 12 | 19  | **19 / 20 / 20** | 23    | 1,9 / 1,8 / 1,9   | 1,21              | **1,21 / 1,15 / 1,15** |
| öffentliches Portal (max. 30) | 12 / 13 / 12 | 18  | **20 / 19 / 19** | 27    | 2,3 / 2,1 / 2,3   | 1,50              | **1,35 / 1,42 / 1,42** |

- **React** gewinnt Server-Rendering und Tests und verliert den Zustand beim Theme-Wechsel wieder: netto +1. Mit
  behobenem R2 wären es 17 Punkte und 1,29×.
- **Vue und Angular** gewinnen die Tests: +1. Mit Server-Rendering über `@fink-ui/hydrate` wären es 17 Punkte.
- **Stand 0.6.2:** React K6 wieder 1 (R2 behoben, E-H12): **17 Punkte**, Faktor **1,29×** (Fachverfahren 20/26,
  1,15×; Portal 21/30, 1,29×). Vue und Angular bleiben bei 16; die Doku-Punkte heben K1, K3 und K8 nicht über die
  bisherige Bewertung, sie nehmen den Teams aber die Suche ab.
- **Decke:** Ohne Änderungen an KoliBri erreichbar sind 18 von 24 (R2, SSR in Vue und Angular, Sprachwechsel ohne
  Neuladen), Faktor 1,22×. Den Rest kosten die `_`-API, die Ereigniswege, Shadow DOM in jsdom und beim Styling sowie
  die Grundlast (K2, K3, K8, K9, K10). Das sind Eigenschaften von Web Components und KoliBri, die zugleich K11 und K12
  tragen.

---

## 14. Checkliste: was besser geworden ist

✅ erledigt · ◐ teilweise · ❌ offen · ➖ bleibt (Eigenschaft von KoliBri oder des Frameworks). „seit“ = erste Version
mit dem Stand, Beleg in Klammern.

### Gemeinsam

| #   | Hürde                                  | Stand | seit   | Nachweis bzw. was fehlt                                                                           |
| --- | -------------------------------------- | :---: | ------ | ------------------------------------------------------------------------------------------------- |
| G1  | drei Wege, auf Ereignisse zu reagieren |  ✅   | 0.6.2  | Regel in Getting Started und READMEs (die drei Wege bleiben, G2)                                  |
| G2  | `_`-API statt Framework-Konvention     |  ➖   | –      | KoliBri-API                                                                                       |
| G3  | Formular-Bibliotheken greifen nicht    |  ✅   | 0.1.13 | E-U4/U5/U8; heute E2E 31/31 in allen drei (E-H5)                                                  |
| G4a | Farbschema hell/dunkel live            |  ✅   | 0.1.15 | Zustand bleibt (E-H9)                                                                             |
| G4b | Sprachwechsel ohne Neuladen            |  ❌   | –      | `reloadOnLanguageChange`; KoliBri legt die Sprache beim Registrieren fest                         |
| G5  | Shadow DOM in Unit-Tests               |  ✅   | 0.6.2  | Rezept mit happy-dom in Getting Started, ohne Fehler und Warnung (E-H13), Test im Adapter (E-H14) |
| G6  | Server-Rendering                       |   ◐   | 0.1.15 | React mit React Router ✅ (E-H7); Next.js, Nuxt, Angular nur im Client                            |
| G7a | doppelte Stencil-Laufzeit              |  ✅   | 0.1.13 | E-U1                                                                                              |
| G7b | Grundlast und Ladezeit                 |   ◐   | 0.4.0  | −38 KB JS, −27 KB CSS gzip seit 0.1.16 (E-H1); Slow 4G weiter 3,9–4,3 s für die Showcase (E-H2)   |
| G8  | asynchrone Registrierung               |   ◐   | 0.1.13 | Vorlagen und `FinkProvider` regeln es; direkt bleibt es Wissen                                    |
| G9  | Attributnamen im direkten Einsatz      |  ✅   | 0.6.2  | Getting Started, README `@fink-ui/components`                                                     |
| G10 | Styling über Tokens                    |  ✅   | 0.6.3  | Tokens lesend im Dokument (`:where(:root)`), App-CSS liest sie; ändern am Element (19)            |

### React, Vue, Angular

| #   | Hürde                                                    | Stand | seit   | Nachweis bzw. was fehlt                                                       |
| --- | -------------------------------------------------------- | :---: | ------ | ----------------------------------------------------------------------------- |
| R1  | React Hook Form `register` wirkungslos                   |  ✅   | 0.1.13 | E-U4, E2E 31/31 (E-H5)                                                        |
| R2  | Theme-Wechsel setzt die App zurück                       |  ✅   | 0.6.2  | Zustand und Element bleiben, Farbe wechselt (E-H12); Test (E-H14)             |
| R3  | `'use client'` fehlt                                     |  ✅   | 0.1.13 | E-U10                                                                         |
| R4  | ohne Adapter: Event-Namen in Kleinschreibung             |  ✅   | 0.6.2  | Getting Started                                                               |
| V1  | `v-model` wirkungslos                                    |  ✅   | 0.1.13 | E-U5, E2E 31/31                                                               |
| V2  | direkter Einsatz braucht `isCustomElement`               |  ✅   | 0.6.2  | Getting Started, README `@fink-ui/vue`                                        |
| V3  | Adapter mit Seiteneffekt beim Import                     |  ✅   | 0.1.13 | `@public-ui/vue` entfällt                                                     |
| V4  | Nuxt nur im Client                                       |  ❌   | –      | Vorlage `nuxt` rendert im Client                                              |
| A1  | `_on` aktualisiert die Ansicht nicht                     |  ✅   | 0.1.13 | E-U6                                                                          |
| A2  | `ngModel`/`formControl` stürzen ab                       |  ✅   | 0.1.13 | E-U8, E2E 31/31                                                               |
| A3  | alle 47 eigenen Komponenten im Bundle                    |  ✅   | 0.1.13 | E-U1, −58 KB gzip (E-U2)                                                      |
| A4  | ohne Adapter keine Typprüfung (`CUSTOM_ELEMENTS_SCHEMA`) |  ➖   | –      | Angular-Regel; Editor-Daten seit 0.6.3, Prüfung beim Bauen mit Adapter (18.2) |
| A5  | Doku-Widerspruch zu statischen Attributen                |  ✅   | 0.6.2  | README `@fink-ui/angular` und Getting Started präzisiert                      |

### Neu seit Version 3

| #   | Punkt                                                            | Stand | seit   | Nachweis bzw. was fehlt                                                                                                     |
| --- | ---------------------------------------------------------------- | :---: | ------ | --------------------------------------------------------------------------------------------------------------------------- |
| N1  | Einstieg mit einem Befehl, acht Vorlagen                         |  ✅   | 0.1.13 | `npm create @fink-ui/app`, alle 56 Builds der Reihe grün (`history/builds.jsonl`)                                           |
| N2  | Vorlagen englisch mit Hell/Dunkel-Schalter                       |  ✅   | 0.1.14 | E2E-Prüfungen zum Schalter (E-H5)                                                                                           |
| N3  | Vorlagen ohne axe-Befund                                         |  ✅   | 0.1.16 | 5 → 2 → 0 (E-H4)                                                                                                            |
| N4  | Server-Rendering schnell genug für den Betrieb                   |  ✅   | 0.1.16 | warm 1,19 s → 90 ms (E-H7)                                                                                                  |
| N5  | Theme als npm-Paket, eine Zeile zum Anmelden                     |  ✅   | 0.4.0  | `@fink-ui/theme-default/auto`; 0.2.0–0.3.0 ohne Theme (E-H3)                                                                |
| N6  | leichteres Theme, Font Awesome optional                          |  ✅   | 0.4.0  | E-H1                                                                                                                        |
| N7  | Tabellen im Server-Rendering                                     |  ✅   | 0.5.3  | als Patch, bis KoliBri die Fixes enthält                                                                                    |
| N8  | Fehleranzeige (`_msg`/`_touched`) in eigenen Formularkomponenten |   ◐   | –      | nur `fink-tag-input`; fehlt in `fink-rating`, `fink-segmented`, `fink-otp-input`, `fink-range-slider`, `fink-transfer-list` |
| N9  | Getting Started aktuell                                          |  ✅   | 0.6.2  | Theme-Paket, Tokens am Element, Regeln, Theme-Wechsel, Testrezept                                                           |
| N10 | Konsole ohne Warnung                                             |  ✅   | 0.6.2  | E-H15 (vorher in jeder Version, E-H8)                                                                                       |
| N11 | Website zeigt die aktuelle Version                               |  ✅   | 0.6.4  | Website auf 0.6.4, Tokens aus der Lib statt eigenem Code; Theming-Seite ohne Warnung                                        |

**Bilanz 0.6.2:** 26 erledigt, 4 teilweise, 4 offen, 2 bleiben (0.6.1: 17 / 5 / 12 / 2). Offen sind noch der
Sprachwechsel ohne Neuladen (G4b), Tokens fürs App-CSS (G10), SSR in Nuxt (V4) und die Website auf dem neuen Stand
(N11).

---

## 15. Was die Developer Experience weiter verbessert

Priorisiert nach Nutzen je Aufwand. Aufwand: S ≤ 1 Tag, M 2–5 Tage, L > 5 Tage oder außerhalb von Fink.

> **Stand 0.6.3:** 3 und 8 sind umgesetzt (Abschnitt 19), 3 in der Bibliothek statt als opt-in-Datei.
>
> **Stand 0.6.2:** 1, 2, 4 und 6 sind umgesetzt (Abschnitt 16), 6 mit happy-dom statt jsdom. Von 8 steht der Test für
> R2 im Adapter. Als Nächstes: 8 (DX-Messung in die CI), 9 (Website), 5 (SSR für Nuxt und Angular).

| #   | Maßnahme                                                                                                                                                                                                                                                                                          | Aufwand | Wirkung                                              | behebt                 |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------- | ---------------------- |
| 1   | ✅ **Getting Started und Adapter-READMEs auf 0.6.1:** `@fink-ui/theme-default` in jeden Framework-Schritt, Theme-Abschnitt auf das npm-Paket, Tokens am Element statt auf `:root`, dazu Event-Regel (G1), Attributnamen (G9, R4), `isCustomElement` (V2), Angular-Attribute (A5)                  | S       | wer der Anleitung folgt, bekommt eine gestaltete App | N9, G1, G9, R4, V2, A5 |
| 2   | ✅ **R2 erneut beheben:** Beim Theme-Wechsel die Styles je Shadow Root tauschen statt neu zu montieren (prüfen, ob adopted-style-sheets das für KoliBri erlaubt); sonst nur die Fink-Teilbäume neu montieren, nie die App. Dazu ein Test im Adapter, der Zähler und Eingabe über `setTheme` prüft | M       | React K6 +1 (17 Punkte, 1,29×)                       | R2                     |
| 3   | ✅ **Tokens fürs Dokument:** `@fink-ui/theme-default/tokens.css` (opt-in) setzt die Tokens auch auf `:root`, damit App-CSS sie lesen kann; `injectFinkTokens` in der Doku zeigen. Dann entfällt die Schrift-Zeile in den Vorlagen                                                                 | S       | App-CSS ohne Wissen über ADR-15                      | G10                    |
| 4   | ✅ **Konsole sauber:** in `src/global/script.ts` `name` nur mit `detect: 'fixed'` übergeben oder die Warnung upstream melden                                                                                                                                                                      | S       | eine Warnung weniger in jeder App                    | N10                    |
| 5   | **SSR für Nuxt und Angular** über `@fink-ui/hydrate`: ein Nitro-Plugin bzw. ein Schritt nach `renderApplication`, der das HTML durch `renderToString` schickt; als Durchstich in den Vorlagen `nuxt` und `angular`. Next.js: `renderToFinkString` im App Router prüfen                            | M–L     | Vue/Angular K7 +1                                    | G6, V4                 |
| 6   | ✅ **Testrezept** in der Doku (jsdom + `shadow-dom-testing-library`, alternativ Vitest Browser Mode); die CSS-Parse-Fehler in jsdom stummschalten oder melden                                                                                                                                     | S       | Tests ohne Suche                                     | G5                     |
| 7   | **`_msg`/`_touched` für eigene Formularkomponenten** wie bei KoliBri-Feldern                                                                                                                                                                                                                      | M       | Fehleranzeige ohne App-Code                          | N8                     |
| 8   | ✅ **DX-Messung in die CI:** die Messreihe dieses Reports als Prüfung je Pull Request: Vorlage bauen, Theme aktiv (Schrift, Radius), Zustand nach `setTheme`, Tokens am Element, jsdom-Smoke-Test, Gewicht gegen Budget. Die Rückschritte aus 12.3 wären damit im Pull Request aufgefallen        | M       | verhindert Rückschritte wie R2 und 0.2.0             | 12.3                   |
| 9   | **Website auf 0.6.1:** Galerie und Getting Started der Website binden noch 0.1.16 ein; deren Test `samples.spec` prüft `--fink-color-primary` am Dokument und muss mit ADR-15 auf das Element umgestellt werden                                                                                   | S       | Doku zeigt den aktuellen Stand                       | N11                    |
| 10  | **Sprachwechsel ohne Neuladen:** upstream an KoliBri (Sprache zur Laufzeit), bis dahin `FinkProvider` nur die Fink-Teilbäume neu montieren lassen                                                                                                                                                 | L       | K6 +1 in allen drei                                  | G4b                    |
| 11  | **Grundlast:** Preload-Hinweise für Theme-Chunk und Loader in den Vorlagen, Lazy-Grenzen prüfen; upstream die KoliBri-Patches (Tabellen, kolicons) einbringen, damit `@fink-ui/hydrate` keinen gepatchten Build mehr mitliefern muss                                                              | M–L     | Ladezeit, weniger Sonderwege                         | G7b, N7                |

**Reihenfolge:** 1, 4 und 6 sind zusammen ein Tag Arbeit und nehmen den neuen Nutzern die größten Stolpersteine. 2 und
8 gehören zusammen: erst den Rückschritt beheben, dann verhindern, dass er wiederkommt. 5 ist der größte Schritt nach
vorn für Vue und Angular.

---

## 16. Version 4.1: Umsetzung in 0.6.2

Umgesetzt sind die Empfehlungen 1, 2, 4 und 6 aus Abschnitt 15, alle in Bibliothek, Adaptern und Doku, ohne Rezept im
App-Code. Gemessen mit lokal gebauten Paketen (E-H12–E-H16).

| Empfehlung   | Änderung                                                                                                                                                                                                                                                                                                                                            | Beleg         |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| 2 R2         | `refreshFinkThemes(root)` in `@fink-ui/components`: tauscht in jedem Shadow Root die Sheets (KoliBri-Elemente und eigene Komponenten) gegen die des Themes aus `data-theme`; nichts ändert sich, solange das Theme nicht geladen ist. `setFinkTheme(name)` setzt `data-theme` und ruft es auf. `FinkProvider` montiert nur noch im Ausnahmefall neu | E-H12, E-H14  |
| 4 Konsole    | Das Global Script registriert KoliBri mit `detect: 'auto'` ohne Theme-Namen; der Patch auf KoliBri warnt nur noch, wenn wirklich ein Name vorgegeben ist                                                                                                                                                                                            | E-H15         |
| 6 Testrezept | Getting Started, Abschnitt „Testen mit happy-dom“. Drei Stellen gingen in happy-dom schief: `whenDefined` ohne Konstruktor (die Formular-Brücke holt ihn aus der Registry), `setProperty(…, null)` (KoliBri-Patch: `removeProperty`), `visibility: inherit` nach dem Hydrieren (Stencil und KoliBri setzen `unset`)                                 | E-H13         |
| 1 Doku       | Getting Started und die READMEs der vier Pakete: Theme-Paket in jedem Schritt, Event-Regel, Attributnamen, `isCustomElement`, Angular-Attribute, Tokens am Element, Theme-Wechsel; arc42 korrigiert („Theme-Wechsel braucht neues Mounten“, „Tokens auf `:root` erben“)                                                                             | N9, G1, G9, … |

**Kreuzprobe:** Der neue Test im React-Adapter (`packages/react/test/happy-dom.test.tsx`) klickt einen `FinkButton`,
wechselt das Theme und prüft Zähler, Element und Token. Mit erzwungenem Neumontieren im Provider schlägt er fehl (E-H14):
Der Rückschritt aus 12.3 wäre heute im Pull Request aufgefallen. Die Vorlagen bestehen ihre E2E-Prüfung weiter (31/31,
E-H16).

**Grenze:** Ein Theme, das per `addFinkThemes` noch lädt, kann `refreshFinkThemes` nicht anwenden; es gibt `false` zurück,
und `FinkProvider` montiert dann wie bisher neu. Ohne Provider entscheidet die Anwendung, ob sie wartet
(`await addFinkThemes([…])`) oder neu rendert.

## 17. Version 4.2: Warum 0.2.0–0.3.0 am schnellsten war

In den Grafiken der Messreihe ist 0.2.0–0.3.0 das Minimum bei Größe und Ladezeit, danach steigen beide wieder. Die
Analyse (E-H17–E-H21, React-Vorlage) zeigt, woran das liegt und wo die Zeit wirklich bleibt.

| Version     | JS gzip | CSS gzip | Slow 4G | Übertragen | Anfrage-Runden | Stand                                      |
| ----------- | ------- | -------- | ------- | ---------- | -------------- | ------------------------------------------ |
| 0.1.16      | 377 KB  | 31 KB    | 4,53 s  | 432 KB     | 7              | gestaltet, Theme als CSS und zweiter Chunk |
| 0.2.0–0.3.0 | 310 KB  | 3 KB     | 3,95 s  | 333 KB     | 6              | **kein Theme angemeldet**: ungestaltet     |
| 0.4.0       | 336 KB  | 4 KB     | 4,16 s  | 364 KB     | 7              | Theme zurück als `@fink-ui/theme-default`  |
| 0.6.2       | 340 KB  | 4 KB     | 4,22 s  | 368 KB     | 7              | gestaltet, 0 Warnungen, E2E 31/31          |

**Warum das Minimum:** In 0.2.0–0.3.0 meldeten die Vorlagen kein Theme an (12.2, E-H3). Die Komponenten waren
ungestaltet, Schrift Verdana, keine Radien, die E2E-Prüfung schlug einmal fehl. Die Ersparnis ist das fehlende Theme,
keine Optimierung.

**Warum es danach steigt:** Ab 0.4.0 liegt das Theme im Haupt-Chunk (125 → 150 KB gzip, E-H18), bei Slow 4G etwa
+0,2 s. Bis 0.6.2 kamen weitere 6 KB und 0,06 s dazu, mit den Funktionen dieser Versionen (Farbschema-Helfer,
Formular-Brücke, Theme-Wechsel ohne Neumontieren); einzeln zugeordnet ist das noch nicht.

**Gerechtfertigt?** Ja: Ohne Theme gibt es kein Design-System, und 0.6.2 ist gegenüber 0.1.16, der letzten gestalteten
Version davor, 37 KB JS und 27 KB CSS leichter und 0,3 s schneller.

**Wo die Zeit bleibt (E-H20):** Nur mit Bandbreite dauert 0.6.2 2,37 s bis zum Button, nur mit 150 ms Wartezeit 3,02 s,
mit beidem 4,21 s. Das Netz arbeitet fast die ganze Zeit; das Rechnen im Browser bremst kaum. Den größten Teil kosten
rund 100 Anfragen in 7 Runden nacheinander: Stencil lädt die Komponenten-Chunks erst, wenn ein Element sie braucht. Das
Theme kostet nur 0,2–0,3 s. Der Testserver spricht HTTP/1.1 mit sechs Verbindungen; mit HTTP/2 ist der Effekt kleiner.

**Server-HTML (E-H21):** 786 der 844 KB sind `<style>`-Blöcke, 179 davon, aber nur 52 verschieden, weil jeder Shadow
Root seine Styles mitbringt. gzip drückt das auf 41 KB; das Gewicht zählt also vor allem für Server und Parser.

### 17.1 Hebel für weitere Optimierung

| #   | Hebel                                                                                                           | erwartete Wirkung bei Slow 4G            |
| --- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 1   | Weniger Anfrage-Runden: Komponenten der Startseite in einen Chunk bündeln, `modulepreload` für Loader und Theme | 0,5–1 s                                  |
| 2   | Theme verschlanken: Styles je Komponente und nur für verwendete Komponenten laden                               | 15–20 KB gzip, 0,1–0,2 s                 |
| 3   | Zuwachs 0.4.0 → 0.6.2 per Source-Map zuordnen und, wo möglich, nachladen                                        | bis 6 KB                                 |
| 4   | Server-HTML: Styles nicht pro Shadow Root wiederholen                                                           | HTML-Größe, kaum Übertragung (gzip)      |
| 5   | HTTP/2 im Deployment empfehlen (Doku)                                                                           | verringert die Kosten der Anfrage-Runden |

Die Wirkungen sind geschätzt, nicht gemessen.

Der grafische Report zu 0.6.2 liegt mit seinen Daten in
[experiments/dx-adapter/report-0.6.2](../experiments/dx-adapter/report-0.6.2/README.md).

## 18. Was bewusst so bleibt: `_`-API (G2) und Angular ohne Adapter (A4)

Zwei Hürden stehen in der Checkliste als „bleibt“ (➖). Beide sind keine offenen Fehler, sondern Folgen der
Grundentscheidung: **eine** barrierefreie Implementierung (KoliBri) für alle Frameworks statt einer je Framework. Die
Begründung als Kette, jeweils mit Beleg.

### 18.1 G2: API mit `_`-Präfix

1. **Der Präfix verhindert Namenskollisionen mit dem DOM.** Eine Web Component ist ein `HTMLElement` und erbt dessen
   Attribute und Properties. Von 107 KoliBri-Props hießen ohne Präfix mindestens 28 wie ein natives Attribut oder eine
   native Property, darunter `role`, `tabIndex`, `accessKey`, `label`, `value`, `name`, `type`, `disabled`, `checked`,
   `required`, `href` und `open` (ausgezählt aus `@public-ui/components` 5.0.0-beta.8).
2. **Die Kollision träfe ausgerechnet die Barrierefreiheit.** `_role`, `_tabIndex` und `_accessKey` wirken auf das native
   Element **im** Shadow Root, wo KoliBri Rolle, Fokus und Namen korrekt verknüpft. Ohne Präfix landeten `role` und
   `tabindex` auf dem Host-Element: doppelte Rollen im Barrierefreiheitsbaum und ein zusätzlicher Tab-Stopp auf dem
   Host. Der Präfix trennt „Attribut des Hosts“ und „Eigenschaft der Komponente“ eindeutig.
3. **`_label` statt `children` ist Absicht, kein Stilbruch.** In 127 von 141 Prop-Deklarationen ist `_label` Pflicht.
   Der zugängliche Name ist damit vom Typsystem erzwungen; ein reiner Icon-Button braucht `_label` plus `_hideLabel`.
   Mit `children` wäre der Name wieder optional und beliebiges Markup (nur ein Icon, leerer Text) bliebe ohne Fehler.
4. **Asynchrone Methoden folgen aus dem Lazy Loading.** `getValue()` liefert ein Promise (E-R6), weil die
   Implementierung der Komponente beim Aufruf noch nicht geladen sein muss. Synchron ginge nur, wenn alle Komponenten
   vorab geladen würden, also mit mehr Grundlast (K9, Abschnitt 17).
5. **Eine Fassade mit Framework-Namen kostet mehr, als sie bringt.** Sie müsste je Komponente und Framework übersetzen
   (`onClick` → `_on`, `children` → `_label`, `value` → `_value`): 97 Komponenten × 3 Adapter, und jede KoliBri-Version
   kann sie brechen. Die Adapter wären nicht mehr erzeugt (heute ≈ 630 handgeschriebene Zeilen, Abschnitt 7.4), und
   es gäbe zwei Namen für dieselbe Sache: KoliBri-Doku, KoliBri-MCP, Beispiele und Fink-Doku passten nicht mehr
   zusammen. Gewinn: K2 +1 Punkt.
6. **Ein Nachbau je Framework kostet noch mehr.** 291 Implementierungen, eigene Barrierefreiheitsprüfung für jede, kein
   gleiches Verhalten mehr (K11 und K12 fallen von 2 auf 1) und keine KoliBri-Dividende (Abschnitt 7.4). Gewinn auf
   dem Papier 1,47× (Abschnitt 7.1), bezahlt mit genau dem, wofür Fink existiert.
7. **Wo es billig ging, ist die Hürde schon abgebaut.** Die Adapter sind voll typisiert (Autovervollständigung für jede
   `_`-Prop), Formular-Bindung mit `register`, `v-model` und `formControl` geht ohne Rezept (G3, E-U4/U5/U8), die
   Event-Regel steht in Getting Started (G1), statische Attribute gehen in Angular (A5).
8. **Der Präfix ist zugleich ein Vorteil für Wiederverwendung.** Dieselben Namen gelten in React, Vue, Angular und
   reinem HTML. Ein Beispiel lässt sich zwischen den Frameworks übertragen, und wer Fink in einem Framework kennt, kennt
   es in allen (K12).

**Schluss:** Der Präfix ist ein einmaliger Lernschritt mit voller Typunterstützung. Ihn zu entfernen hieße, entweder
Barrierefreiheit und Wartbarkeit (Fassade) oder die gemeinsame Implementierung (Nachbau) aufzugeben. K2 bleibt bei 1.

### 18.2 A4: Angular ohne Adapter prüft keine Typen

1. **Das ist eine Regel von Angular, nicht von Fink.** Angulars Template-Compiler prüft nur Elemente, die er als
   Angular-Komponenten kennt. Für alle anderen Elemente verlangt er `CUSTOM_ELEMENTS_SCHEMA`, und dieses Schema schaltet
   die Prüfung von Namen und Typen für diese Elemente ab (E-A6). Das gilt für jede Web-Component-Bibliothek.
2. **Es ist derselbe Fall wie jede HTML-Datei.** In reinem HTML prüft kein Compiler Elemente, Attribute oder Werte;
   Angular-Templates ohne Adapter verhalten sich genauso. Was dort hilft, ist der Editor, nicht der Compiler.
3. **Den Editor bedient die Bibliothek seit 0.6.3.** `@fink-ui/components` erzeugt aus KoliBris Editor-Daten und den
   eigenen Komponenten `vscode-custom-data.json` und `custom-elements.json` für alle 97 `fink-*`-Elemente; die Adapter
   liefern beide mit. Mit `"html.customData"` in `.vscode/settings.json` zeigt VS Code in HTML-Dateien und
   Angular-Templates Elemente, Attribute, erlaubte Werte und ihre Doku. Die Vorlagen `angular`, `html` und `astro`
   bringen die Einstellung mit. Damit bleibt nur die Prüfung beim Bauen.
4. **Für die Prüfung beim Bauen gibt es den Adapter.** `@fink-ui/angular` erzeugt für alle 97 Elemente Standalone-
   Komponenten. Mit `strictTemplates` prüft Angular dort Namen, Typen, Bindungen und Formulare (`formControl`, E-U8).
   React kennt dafür `JSX.IntrinsicElements` (Fink liefert die Deklarationen mit), Angular hat für Templates kein
   öffentliches Gegenstück; ohne Adapter kann Fink diese Prüfung nicht herstellen.
   _Korrektur 30.12.2026: Für die Eingaben der KoliBri-Wrapper prüft Angular die Typen nicht, siehe 22.2._
5. **Der Adapter kostet die Anwendung nichts Zusätzliches.** Er nutzt dieselbe Stencil-Laufzeit wie der direkte Einsatz
   (eine Laufzeit, Abschnitt 11) und ist eine Abhängigkeit, die die App ohnehin installiert.
6. **Ein eigener Ersatz für die Prüfung wäre ein Sonderwerkzeug.** Ein Template-Prüfer neben Angulars Compiler
   widerspräche dem Ziel „keine Sonderwerkzeuge“ (arc42, Abschnitt 1) und liefe jeder Angular-Version hinterher.

**Schluss:** Ohne Adapter fehlt nur noch die Prüfung beim Bauen, wie in jeder HTML-Datei; Autovervollständigung und Doku
liefert die Bibliothek für den Editor. Wer die Prüfung beim Bauen will, nimmt den Adapter. A4 bleibt als Hinweis in der
Doku stehen.

## 19. Version 4.3: Umsetzung in 0.6.3

Grundsatz dieser Runde: Jede Verbesserung liegt in der Bibliothek; Vorlagen und Website werden nur einfacher.

| Maßnahme                     | Änderung in der Bibliothek                                                                                                                                                                                                                                                          | Wirkung im App-Layer                                                                                                                    |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 3 Tokens fürs Dokument (G10) | `syncFinkDocumentTokens` spiegelt bei jeder Theme-Registrierung den `:host`-Block jedes Themes nach `:where(:root)` (Grundtheme) und `:where([data-theme="…"])`; `@fink-ui/hydrate` schreibt dasselbe als `<style data-fink-tokens>` in den `<head>`. Spezifität 0: App-CSS gewinnt | `fink.css` setzt Schrift und Farben der Seite wirksam; die Showcase-CSS der Vorlagen verliert ihren `body`-Block (Schriftliste, Farben) |
| 8 DX-Prüfung in der CI       | Vorlagen-E2E (alle acht Vorlagen, je Pull Request): Radius des Themes, Seitenschrift aus den Tokens, Token im Dokument gleich Token am Element, keine Konsolen-Warnung, Gewicht der Startseite im Budget, Tokens im Server-HTML                                                     | Rückschritte wie 0.2.0 (kein Theme) oder 0.4.0 (+25 KB) fallen im Pull Request auf                                                      |
| Editor-Daten (A4)            | `vscode-custom-data.json` und `custom-elements.json` für alle 97 `fink-*`-Elemente, aus KoliBris Daten und `docs.json`; die Adapter liefern sie mit                                                                                                                                 | eine Zeile `html.customData` in `.vscode/settings.json`; die Vorlagen `angular`, `html`, `astro` haben sie                              |
| Doppelte Registrierung       | Das Global Script startet einmal je Seite (`Symbol.for('fink.global-script')`), auch bei mehreren `defineCustomElements()`                                                                                                                                                          | keine KoliBri-Warnung mehr in Next.js; die Prüfung „keine Warnungen“ hat den Fehler gefunden                                            |

**Budgets (KB gzip, JS und CSS bis zur Ruhe im Netz, gemessen mit 0.6.3):** React 344 (Budget 360), Vue 290 (305),
Angular 304 (320), HTML 256 (270), Next.js 437 (460), React Router 383 (400, statisch wie SSR), Nuxt 279 (295), Astro
256 (270). Die Werte liegen über denen der Messreihe (E-H17), weil hier bis zur Ruhe im Netz gemessen wird, nicht bis
zum ersten Button.

**Grenze:** happy-dom vererbt Custom Properties nicht vom `<html>` an Kinder. Der Adapter-Test prüft die Dokument-Tokens
deshalb am `<html>`, die Vererbung prüft die Vorlagen-E2E in Chromium.

---

## 20. Offen in der Lib nach 0.6.3 (Stand 16.12.2026)

Alle Punkte liegen in der Bibliothek; Vorlagen und Website werden dadurch nur einfacher. Sortiert nach Wirkung:

| #   | Punkt                                          | Bezug  | Lösung in der Lib                                                                                                                                  | Wirkung für Apps                                          |
| --- | ---------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 1   | Ladezeit: Showcase bei Slow 4G 3,9–4,3 s       | G7b    | häufige Komponenten (Button, Eingabefelder, Formular, Alert, Heading) per Stencil `bundles` in eine Datei; Ursache sind Anfragerunden, nicht Größe | schneller, ohne Änderung                                  |
| 2   | Fehleranzeige in eigenen Formularfeldern       | N8     | `_msg`/`_touched` in `fink-rating`, `fink-segmented`, `fink-otp-input`, `fink-range-slider`, `fink-transfer-list`                                  | Fehlerliste deckt alle Felder ab                          |
| 3   | Sprachwechsel lädt die Seite neu               | G4b    | Texte zur Laufzeit tauschen, wie der Theme-Wechsel ohne Remount                                                                                    | `reloadOnLanguageChange={false}` entfällt                 |
| 4   | Server-Rendering für Next.js, Nuxt und Angular | G6, V4 | Anbindungen an `@fink-ui/hydrate`; in Next.js steht das Streaming im Weg                                                                           | `ssr: false`, `<ClientOnly>` und Client-Plugins entfallen |
| 5   | Theme-CSS in jeder Shadow Root beim SSR        | –      | Styles einmal im Dokument, die Elemente übernehmen sie beim Hydrieren                                                                              | kleinere Seiten, früher sichtbar                          |
| 6   | KoliBri-Patches (Tabellen im SSR)              | N7     | upstream einreichen                                                                                                                                | keine                                                     |
| 7   | +6 KB Bundle zwischen 0.4.0 und 0.6.2          | G7b    | per Source Maps zuordnen, Unnötiges zurückholen                                                                                                    | kleiner, falls vermeidbar                                 |

Befund zu Punkt 1 (16.12.2026, CI nach dem Merge von 0.6.3): In Next.js schwankt die Startseite bei gleichem Code
zwischen 437 und 501 KB gzip (12 Aufrufe: 10 × 437, 2 × 501). Turbopack legt KoliBri-Module in mehrere Lazy-Chunks; je
nach Ladereihenfolge lädt der Browser andere, überlappende Chunks (`kol-form`, `kol-span` doppelt). Weniger, feste
Bundles in der Lib beheben das mit; bis dahin deckt das Budget der Vorlage (525 KB) den oberen Wert.

Bewusst nicht auf der Liste: G2 und A4 (Abschnitt 18). N11 ist mit 0.6.4 erledigt: Die Website nutzt die aktuelle Lib
ohne eigenen Token-Code. Die Warnungen ihrer Theming-Seite (nachträglich registrierte Themes) behebt 0.6.4 in der Lib.
Empfohlene Reihenfolge: 1 und 2, danach 3 und 4.

## 21. Version 4.4: Nachmessung mit 0.11.0 (KoliBri 5.1.0-rc.1)

Stand 30.12.2026. Neu gemessen sind Vorlagen, Gewicht, Ladezeit, Server-Rendering, axe, Konsole und E2E nach dem Verfahren
aus Abschnitt 12, für 0.6.2, 0.10.1 (KoliBri 5.0.0) und 0.11.0 auf derselben Maschine
([Rohdaten](../experiments/dx-adapter/history/v0.11.0/README.md)). Hürden, Punkte und Faktoren stehen in Abschnitt 22.

| Vorlage | Version | JS (gzip) | CSS (gzip) | Slow 4G |   E2E | axe | Konsole |
| ------- | ------- | --------: | ---------: | ------: | ----: | --: | ------: |
| React   | 0.6.2   |    340 KB |       4 KB |  4,20 s | 34/35 |   0 |       0 |
| React   | 0.10.1  |    343 KB |       3 KB |  4,25 s | 35/35 |   0 |       0 |
| React   | 0.11.0  |    343 KB |       3 KB |  4,25 s | 35/35 |   0 |       0 |
| Vue     | 0.6.2   |    286 KB |       4 KB |  3,93 s | 34/35 |   0 |       0 |
| Vue     | 0.10.1  |    288 KB |       3 KB |  3,99 s | 35/35 |   0 |       0 |
| Vue     | 0.11.0  |    288 KB |       3 KB |  3,99 s | 35/35 |   0 |       0 |
| Angular | 0.6.2   |    300 KB |       4 KB |  4,28 s | 34/35 |   0 |       0 |
| Angular | 0.10.1  |    302 KB |       3 KB |  4,35 s | 35/35 |   0 |       0 |
| Angular | 0.11.0  |    303 KB |       3 KB |  4,37 s | 35/35 |   0 |       0 |

| react-router (Server-Rendering) |   HTML | Shadow Roots | erste Antwort | warme Antwort (3 ×) | ohne JavaScript gestaltet |
| ------------------------------- | -----: | -----------: | ------------: | ------------------: | ------------------------- |
| 0.6.2                           | 844 KB |           47 |        391 ms |     71 / 61 / 52 ms | ja                        |
| 0.10.1                          | 848 KB |           47 |        378 ms |     72 / 56 / 61 ms | ja                        |
| 0.11.0                          | 848 KB |           47 |        388 ms |     75 / 58 / 63 ms | ja                        |

- **KoliBri 5.1.0-rc.1 ändert für Anwendungen nichts Messbares:** 0.11.0 und 0.10.1 liegen beim JS höchstens 1 KB und bei
  Slow 4G höchstens 21 ms auseinander. Alle vier Vorlagen lassen sich anlegen, installieren und bauen.
- Anders als in 0.6.2 liegt der Theme-Token `--fink-color-primary` in 0.10.1 und 0.11.0 auf `:root`.

---

## 22. Version 4.5: Hürden und Punkte mit 0.11.0

Stand 30.12.2026. Die Proben aus Abschnitt 2 laufen jetzt gegen die npm-Pakete 0.11.0 (KoliBri 5.1.0-rc.1) mit den
heutigen Wegen der Adapter: `@fink-ui/theme-default/auto`, `v-model` und `FinkValueAccessor` aus dem Paket, keine eigenen
Hilfsdateien mehr. Gemessen in Chromium, happy-dom und jsdom sowie mit `tsc`, `vue-tsc` und `ng build`.

### 22.1 Stand je Hürde

| Hürde                           | Stand | Prüfung mit 0.11.0                                                                                             |
| ------------------------------- | :---: | -------------------------------------------------------------------------------------------------------------- |
| R1, V1, A2 Formular-Bindung     |  ✅   | `register`, `v-model`, `ngModel`, `formControl` ohne Fehler                                                    |
| R2 Theme-Wechsel                |  ✅   | Zähler und Eingabe bleiben, `--fink-color-primary` wechselt (`probes/theme-probe.cjs`)                         |
| R3 `'use client'`               |  ✅   | steht im React-Adapter                                                                                         |
| A1 `_on` und Ansicht            |  ✅   | ohne `finkOn` aktualisiert sich die Ansicht                                                                    |
| A5, G9 Attributnamen            |  ✅   | statisches `_hideLabel="true"` blendet das Label aus                                                           |
| G5 Unit-Tests                   |  ✅   | happy-dom grün mit Exit-Code 0; jsdom weiter Exit-Code 1 (`Node is not defined`)                               |
| G7a doppelte Laufzeit           |  ✅   | React-Bundle enthält nichts aus `dist/components`                                                              |
| G10 Tokens im Dokument          |  ✅   | Token am `<html>` gleich Token am Element                                                                      |
| N1 Vorlagen                     |  ✅   | alle 8 angelegt und installiert, 7 gebaut; `html` hat kein Build-Skript                                        |
| N10 Konsole                     |  ✅   | keine Fehler und Warnungen in den drei Test-Apps                                                               |
| G6 Server-Rendering             |   ◐   | React mit React Router (Abschnitt 21); Next.js, Nuxt, Angular weiter im Client                                 |
| G7b Grundlast                   |   ◐   | unverändert gegenüber 0.10.1 (Abschnitt 21)                                                                    |
| G8 asynchrone Registrierung     |   ◐   | unverändert                                                                                                    |
| N8 Fehleranzeige eigener Felder |   ◐   | `_msg`/`_touched` weiter nur in `fink-tag-input`, nicht in Rating, Segmented, OTP, Range-Slider, Transfer-List |
| G4b Sprachwechsel ohne Neuladen |  ❌   | `reloadOnLanguageChange` weiter Standard                                                                       |
| V4 Nuxt nur im Client           |  ❌   | Vorlage nutzt `<ClientOnly>`                                                                                   |
| G2, A4                          |  ➖   | bleiben (Abschnitt 18)                                                                                         |

Nicht erneut geprüft, Stand aus Abschnitt 14: G1, R4, V2 und N9 (Doku), A3, N2–N7 und N11.

**Bilanz:** 28 erledigt, 4 teilweise, 2 offen, 2 bleiben (0.6.2: 26 / 4 / 4 / 2; G10 und N11 sind seit 0.6.3 bzw. 0.6.4
erledigt).

### 22.2 Neuer Befund: Angular prüft die Typen der Eingaben nicht (K5)

`<fink-button [_label]="1" [_disabled]="'ja'">` baut trotz `strictTemplates` ohne Fehler; die Kontrolle mit einer eigenen
Komponente im selben Build schlägt wie erwartet fehl (`probes/typecheck.sh`). React und Vue melden den falschen Typ.
Gleiches Ergebnis mit 0.10.1, es ist also keine Folge von KoliBri 5.1. **Gefolgert:** Die erzeugten Klassen erben die
Eingaben nur über ein gleichnamiges `interface` (`scripts/kolibri-angular.mjs`), und Angular prüft Eingaben ohne
deklariertes Klassenfeld nicht. 0.6.2 hat denselben Aufbau. Die Aussagen „prüft Angular dort Namen, Typen“ (Abschnitt
18.2) und Angular K5 = 2 (Abschnitte 2, 11, 13) waren für die KoliBri-Wrapper zu günstig. **Behebung:** den Generator die
Eingaben als Felder deklarieren lassen.

### 22.3 Punkte und Faktoren

| Profil (Gewichte wie 7.2)     | 0.6.2 (R/V/A) | **0.11.0 (R/V/A)** | Nativ | Faktor nativ ÷ 0.11.0  |
| ----------------------------- | ------------- | ------------------ | ----- | ---------------------- |
| gleich (max. 24)              | 17 / 16 / 16  | **17 / 16 / 15**   | 22    | **1,29 / 1,38 / 1,47** |
| Fachverfahren (max. 26)       | 20 / 20 / 20  | **20 / 20 / 19**   | 23    | **1,15 / 1,15 / 1,21** |
| öffentliches Portal (max. 30) | 21 / 19 / 19  | **21 / 19 / 18**   | 27    | **1,29 / 1,42 / 1,50** |

Einzige Änderung gegenüber 0.6.2: Angular K5 von 2 auf 1. React und Vue bleiben gleich.

---

## 23. Version 4.6: Nachmessung mit 0.12.0 (KoliBri 5.1.0-rc.2)

Stand 31.12.2026 (UTC). Verfahren wie Abschnitt 21 und 22; 0.11.0 auf derselben Maschine mitgemessen
([Rohdaten](../experiments/dx-adapter/history/v0.12.0/README.md)).

| Vorlage | Version | JS (gzip) | CSS (gzip) | Slow 4G |   E2E | axe | Konsole |
| ------- | ------- | --------: | ---------: | ------: | ----: | --: | ------: |
| React   | 0.11.0  |    343 KB |       3 KB |  4,30 s | 35/35 |   0 |       0 |
| React   | 0.12.0  |    346 KB |       3 KB |  4,25 s | 35/35 |   0 |       0 |
| Vue     | 0.11.0  |    288 KB |       3 KB |  4,02 s | 35/35 |   0 |       0 |
| Vue     | 0.12.0  |    291 KB |       3 KB |  4,00 s | 35/35 |   0 |       0 |
| Angular | 0.11.0  |    303 KB |       3 KB |  4,40 s | 35/35 |   0 |       0 |
| Angular | 0.12.0  |    305 KB |       3 KB |  4,34 s | 35/35 |   0 |       0 |

| react-router (Server-Rendering) |   HTML | Shadow Roots | erste Antwort | warme Antwort (3 ×) | ohne JavaScript gestaltet |
| ------------------------------- | -----: | -----------: | ------------: | ------------------: | ------------------------- |
| 0.11.0                          | 848 KB |           47 |        535 ms |    110 / 79 / 69 ms | ja                        |
| 0.12.0                          | 848 KB |           47 |        497 ms |     94 / 78 / 71 ms | ja                        |

Die Ladezeiten liegen innerhalb der Streuung zwischen beiden Ständen.

### 23.1 Hürden und Punkte

Die Proben aus Abschnitt 22 laufen mit 0.12.0 mit demselben Ergebnis: Formular-Bindung (`register`, `v-model`,
`ngModel`, `formControl`), Theme-Wechsel, happy-dom Exit-Code 0, jsdom weiter Exit-Code 1 (`Node is not defined`),
Angular prüft die Typen der KoliBri-Eingaben weiter nicht (K5, offen). Bilanz und Punkte unverändert:
**28 erledigt, 4 teilweise, 2 offen, 2 bleiben; 17 / 16 / 15** (R/V/A, gleich gewichtet).

### 23.2 Neu: Event-Typ der KoliBri-Komponenten (Breaking Change)

Seit KoliBri 5.1.0-rc.2 sind die Events am Host keine `CustomEvent` mehr, sondern haben den nativen Typ
(`InputEvent`, `FocusEvent` …); der Wert steht weiter in `detail`. Fink 0.11.0 filterte in `bridgeFormFields` und in der
Angular-Formularbindung auf `instanceof CustomEvent`; beides ist in 0.12.0 angepasst. Anwendungen mit demselben Filter
müssen ihn ändern.

---

## 24. Version 4.7: Vorlagen binden Events nativ (0.12.1)

Stand 01.01.2027. **Vorher (0.12.0):** die Vorlagen hängen Reset, Schließen und Absenden über die KoliBri-API `_on` an —
ein Rezept, das kein Anwender einer nativen Komponente kennt. **Nachher (0.12.1, e85d163):** dieselben Stellen im
Framework-Idiom. Grundlage ist 0.12.0: seit KoliBri 5.1.0-rc.2 (ADR-021) kommen `click`, `submit`, `input` und `change`
als echte native Events am Host an. Die Bibliothek ändert sich nicht — die Vorlagen nutzen, was 0.12.0 mitbringt.

| Vorher (0.12.0)                                 | Nachher (0.12.1)                         |
| ----------------------------------------------- | ---------------------------------------- |
| `<FinkButton … _on={{ onClick: reset }}>`       | `<FinkButton … onClick={reset}>`         |
| `<FinkForm … _on={{ onSubmit: … }}>`            | `<FinkForm … onSubmit={…}>`              |
| `<FinkButton … :_on="{ onClick: reset }">`      | `<FinkButton … @click="reset">`          |
| `<FinkForm … :_on="{ onSubmit }">`              | `<FinkForm … @submit="onSubmit">`        |
| `<fink-button … [_on]="onReset">`               | `<fink-button … (click)="onReset()">`    |
| `h('fink-button', { _on: { onClick: reset } })` | `h('fink-button', { onclick: reset })`   |
| `h('fink-form', { _on: { onSubmit } })`         | `h('fink-form', { onsubmit: onSubmit })` |

App-Code-Umfang je Vorlage (numstat von e85d163):

| Vorlage                      | Zeilen          |
| ---------------------------- | --------------- |
| React, Next.js, React Router | je 4 + / 4 −    |
| Vue, Nuxt                    | je 4 + / 4 −    |
| Angular (app.ts, app.html)   | 19 + / 23 −     |
| HTML, Astro (showcase)       | je 7 + / 9 −    |
| **Summe (10 Dateien)**       | **60 + / 70 −** |

Kein Verhalten geändert: die E2E-Suite der Vorlagen läuft unverändert grün — **9 Läufe × 36/36** (react, vue, angular,
html, nextjs, react-router statisch, nuxt, astro, react-router SSR; 326 Prüfungen, Exit 0). Der 36. Prüfpunkt (35 in
Abschnitt 23) stammt aus dem Stand 166ed1c, nicht aus 0.12.1.

Gewicht und Ladezeit: die Bibliothekspakete bleiben byte-gleich zu 0.12.0 — die Messwerte der Nachmessung (Abschnitt 23:
React 346 KB, Slow 4G 4,25 s, SSR warme Antwort 94/78/71 ms) gelten weiter. Die lokalen E2E-Gewichte (React 349, Vue
294, Angular 308 KB gzip, macOS-Chromium) liegen im Budget und sind mit der Container-Messung nicht vergleichbar.

Einordnung: **G1** trägt für die Vorlagen kein Rezept mehr — Events folgen dem Framework-Idiom wie bei nativen
Elementen; `_on` bleibt Teil der Bibliotheks-API für den direkten Einsatz (HTML/Astro). Die Ladezeit-Rechnung ändert
sich nicht (Bytes gleich).

---

## Anhang: Reproduktion

[experiments/dx-adapter/README.md](../experiments/dx-adapter/README.md) beschreibt Bauen, Packen und alle Proben.
Die Messreihe über alle Releases (Abschnitt 12 und 17, E-H1–E-H11, E-H17–E-H21) beschreibt
[experiments/dx-adapter/history/README.md](../experiments/dx-adapter/history/README.md), mit Skripten und Rohdaten.
Messumgebung: Linux-Container, Chromium aus Playwright 1.63, Node 22. Absolute Zeiten hängen von der Maschine ab,
Verhältnisse und Ja/Nein-Befunde nicht.
