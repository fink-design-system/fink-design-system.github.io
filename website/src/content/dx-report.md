# DX-Report — wie gut nutzt Fink KoliBri in React, Vue und Angular?

**Stand 01.01.2027 · Fink 0.12.1 · KoliBri 5.1.0-rc.2 · React 19.3.1 · Vue 3.5.47 · Angular 22.3.2 · Report-Version 4.7**

## Das Ergebnis in fünf Sätzen

1. **Fink-Komponenten lassen sich in allen drei Frameworks so binden wie native** — Formulare ohne Rezept: React Hook Form `register`, Vue `v-model` und Angular `ngModel`/`formControl` funktionieren direkt; App-Code für Ereignisse folgt dem Framework-Idiom (`onClick`, `@click`, `(click)`).
2. **Auf der Bewertungsskala des Reports erreichen die Adapter 16–17 von 24 Punkten** (React 17, Vue und Angular 16) — gegen 22 Punkte für hypothetische framework-eigene Komponenten. Der Abstand ist **1,29× (React) bzw. 1,38× (Vue/Angular)**.
3. **Für Fachverfahren hinter einer Anmeldung — der typische Fink-Einsatz — schrumpft der Abstand auf 1,15–1,21×**, weil dort Server-Rendering keine Rolle spielt und Barrierefreiheit doppelt zählt.
4. **Der verbleibende Abstand ist Architektur, nicht Faulheit:** Server-Rendering nur für React, die Grundlast von KoliBri und Theme (≈ 250 KB gzip), Shadow DOM in Unit-Tests und Styling, die `_`-API.
5. **Empfehlung: Adapter behalten.** Framework-eigene Komponenten hießen 291 statt 47 Implementierungen, dreifache A11y-Prüfung und keine KoliBri-Verbesserungen mehr — sie lohnen nur, wenn eine Anwendung Server-Rendering, SEO und ein hartes Ladebudget zugleich braucht.

## Welcher Weg für wen?

| Situation                                             | Empfehlung                                                                                                       |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Neues Projekt in React, Vue, Angular, Next.js, Nuxt … | `npm create @fink-ui/app` mit der passenden Vorlage: Adapter, Theme, Formular und Farbschema fertig eingerichtet |
| Bestehende Anwendung in React, Vue oder Angular       | Adapter plus `@fink-ui/theme-default` (`import '@fink-ui/theme-default/auto'`); Formulare ohne Rezept            |
| Öffentliche Seite mit SEO und Server-Rendering, React | Vorlage `react-router`: Server-Rendering mit Theme, ohne JavaScript gestaltet                                    |
| Öffentliche Seite mit SEO und Server-Rendering, sonst | Nuxt, Next.js und Angular rendern den Fink-Teil im Client; SSR über `@fink-ui/hydrate` selbst verdrahten         |
| Öffentliche Seite mit SEO, SSR und knappem Ladebudget | Fink nur für Inseln im Client oder native Komponenten prüfen                                                     |
| Unit-Tests                                            | Playwright, oder jsdom mit `shadow-dom-testing-library`                                                          |

## Wo die Adapter heute stehen

Zwölf Kriterien, je 2 Punkte („geht wie im Framework üblich") bis 0 („nicht lösbar") — Maximum 24, framework-eigene Komponenten (hypothetisch) erreichen 22:

| Profil                        |  React |    Vue | Angular | Nativ | Abstand zu nativ |
| ----------------------------- | -----: | -----: | ------: | ----: | ---------------- |
| gleich gewichtet (max. 24)    | **17** | **16** |  **16** |    22 | 1,29× / 1,38×    |
| Fachverfahren (max. 26)       |     20 |     20 |      20 |    23 | 1,15×            |
| öffentliches Portal (max. 30) |     21 |     19 |      19 |    27 | 1,35× / 1,42×    |

Formular-Bindung und Typprüfung sind seit Version 0.1.13 behoben (damals die größte Hürde: `register`, `v-model` und `formControl` wirkten nicht und **keine Typprüfung warnte**). Die letzten Punkte gingen an die Doku und den Theme-Wechsel ohne Neumontieren.

## Die Entwicklung: was sich in welcher Version verbessert hat

Der Punktestand (je Framework, Maximum 24, nativ 22) — und der Abstand zu framework-eigenen Komponenten:

| Stand                              |  React |    Vue | Angular | Faktor nativ ÷ Adapter    |
| ---------------------------------- | -----: | -----: | ------: | ------------------------- |
| 0.1.12 (Ausgangslage)              |     10 |     11 |      10 | 2,2× / 2,0× / 2,2×        |
| 0.1.13 — die große Umsetzungsrunde |     15 |     15 |      15 | 1,47×                     |
| 0.6.1 (KoliBri beta.8)             |     16 |     16 |      16 | 1,38×                     |
| 0.6.2                              | **17** |     16 |      16 | 1,29× / 1,38×             |
| 0.11.0 — Punkte neu erhoben        |     17 |     16 |  **15** | 1,29× / 1,38× / 1,47×     |
| **0.12.1 (heute)**                 | **17** | **16** |  **15** | **1,29× / 1,38× / 1,47×** |

Die Einzelmaßnahmen, in der Version in der sie kamen:

| Fink          | Was sich verbessert hat                                                                                                                                                                                                                                                              | Wirkung                                                                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.1.13        | Eine Stencil-Laufzeit statt zwei; React Hook Form `register`, Vue `v-model` und Angular `ngModel`/`formControl` ohne Rezept; Angular-`_on` aktualisiert die Ansicht; Theme-Wechsel in React behält den Zustand; `'use client'` im React-Bundle; `@fink-ui/create-app` mit 8 Vorlagen | **10/11/10 → 15/15/15 Punkte** (der größte Sprung); Rezept-Zeilen im App-Code 103 → 0; −19/−27/−58 KB gzip                                                            |
| 0.1.14        | Vorlagen englisch, Hell/Dunkel-Schalter                                                                                                                                                                                                                                              | axe-Befunde 5 → 2                                                                                                                                                     |
| 0.1.15        | **Server-Rendering für React** (`renderToFinkString`, Vorlage react-router)                                                                                                                                                                                                          | React K7 0 → 1; HTML mit 47 Shadow Roots, ohne JavaScript gestaltet                                                                                                   |
| 0.1.16        | SSR-Antwortzeit und Prerender-Fix                                                                                                                                                                                                                                                    | warme Antwort 1,19 s → 90 ms; axe 0; E2E 31/31                                                                                                                        |
| 0.2.0 / 0.3.0 | Theme aus der Bibliothek entfernt (Rückschritt); Tokens nur im Shadow Root                                                                                                                                                                                                           | Vorlagen ungestaltet, Theme-Wechsel verlor den Zustand — beide später behoben                                                                                         |
| 0.4.0         | `@fink-ui/theme-default` auf npm; Font Awesome optional; Theme-Chunk 44 → 22 KB                                                                                                                                                                                                      | JS −41 KB, CSS −27 KB gzip; wieder gestaltet                                                                                                                          |
| 0.5.0–0.5.4   | Theme in den Komponenten; Schrift des Themes auf `body`; KoliBri-Tabellen im SSR gepatcht                                                                                                                                                                                            | E2E 31/31 stabil ab 0.5.1                                                                                                                                             |
| 0.6.0–0.6.1   | Theme als Fragment-Listen; adopted-style-sheets rc.9                                                                                                                                                                                                                                 | Theme-CSS −20 bis −38 % in großen Szenarien; **16/16/16 Punkte**                                                                                                      |
| 0.6.2         | Theme-Wechsel endgültig ohne Neumontieren (Sheet-Tausch in den Shadow Roots); happy-dom-Testrezept; Doku aktualisiert; Konsole ohne Warnung                                                                                                                                          | **React 17 Punkte** (K6); Bilanz 28 erledigt / 4 teilweise / 2 offen / 2 bleiben                                                                                      |
| 0.6.3–0.6.4   | Editor-Daten (VS Code, custom-elements.json); DX-Prüfung in der CI                                                                                                                                                                                                                   | Doku-Punkte für die Teams                                                                                                                                             |
| 0.10.1        | KoliBri 5.0.0                                                                                                                                                                                                                                                                        | unverändert                                                                                                                                                           |
| 0.11.0        | KoliBri 5.1.0-rc.1                                                                                                                                                                                                                                                                   | **messbar nichts Neues** — und die Punkte neu erhoben: Angular K5 2 → 1 (die erzeugten Klassen prüfen Eingabe-Typen nicht, war vorher zu günstig bewertet) → 17/16/15 |
| 0.12.0        | **KoliBri 5.1.0-rc.2** — Breaking: Host-Events nativer Typ statt `CustomEvent`; die Bibliotheks-Bridges angepasst                                                                                                                                                                    | KoliBri-Dividende: A11y-Fixes (Pagination `aria-current`, Combobox-Tab, Tabs-Fokus, Label-Tooltip …) kommen automatisch an; Punkte unverändert 17/16/15               |
| 0.12.1        | **Vorlagen binden Events nativ statt `_on`** (KoliBri-ADR-021)                                                                                                                                                                                                                       | App-Code −10 Zeilen netto im Framework-Idiom; Bibliothek byte-gleich zu 0.12.0; Punkte unverändert — der Gewinn liegt im App-Code, nicht im Punktespiegel             |

**Warum der Punktestand seit 0.6.2 steht:** Der Punktespiegel bewertet die Fähigkeiten der Adapter (Formulare, Zustand, Tests, SSR, Styling). Die seit Dezember geleistete Arbeit — KoliBri-Modernisierung auf 5.1.0-rc.2, die native Event-Semantik (ADR-021), die native Event-Bindung der Vorlagen — verkleinert den App-Code und hält die Bibliothek am KoliBri-Stand, ändert aber keine der zwölf Kriterien. Die offenen Punkte (SSR außerhalb Reacts, Sprachwechsel, Grundlast) sind Architektur-Arbeit, nicht Rezept-Arbeit.

## Gewicht und Ladezeit

| Messung (Startseite)              |  React |    Vue | Angular |
| --------------------------------- | -----: | -----: | ------: |
| JS gesamt, gzip                   | 346 KB | 291 KB |  305 KB |
| CSS, gzip                         |   3 KB |   3 KB |    3 KB |
| erster Button bedienbar (Slow 4G) | 4,25 s | 4,00 s |  4,34 s |

- Der **Fink-Anteil** liegt bei ≈ 250 KB gzip, der Rest ist das Framework selbst; jede weitere Komponente kostet nur 4–7 KB gzip (E-B11).
- **Server-Rendering** (React): die Seite kommt fertig gerendert mit Theme und Shadow DOM (47 Shadow Roots, HTML 848 KB), die warme Antwort liegt bei ≈ 0,09 s — ohne JavaScript gestaltet (E-H7).

## Formulare ohne Rezept

Vor Report-Beginn brauchte jede App Rezepte (Controller, Wrapper-Komponenten, eigene Direktiven — 103 Zeilen). Seit 0.1.13 binden die Framework-Bibliotheken direkt:

```tsx
// React: React Hook Form ohne Controller — KoliBri-Feld und eigene Komponente gleich
<FinkInputText _label="Vorname" {...register('firstName')} />
<FinkRating _label="Zufriedenheit" {...register('satisfaction')} />
```

```html
<!-- Vue: v-model an Adapter-Komponenten -->
<FinkInputText v-model="values.firstName" _label="Vorname" />
<!-- Angular: Reactive Forms, nur die Komponente importieren -->
<fink-input-text formControlName="firstName" _label="Vorname"></fink-input-text>
```

Seit 0.12.1 binden die Vorlagen auch Ereignisse nativ statt über das KoliBri-Callback-Objekt `_on` — der Host verhält sich wie das native Element (KoliBri 5.1, ADR-021): `onClick`/`@click`/`(click)`. Die Vorlagen verloren dabei netto 10 Zeilen App-Code (70 gelöscht, 60 neu).

## Was noch offen ist

- **Server-Rendering nur für React** (K7): Vue/Nuxt und Angular rendern den Fink-Teil im Client.
- **Sprachwechsel** der KoliBri-Texte nur per Neuladen (G4).
- **Shadow DOM in jsdom-Unit-Tests** (K8): mit dem Testrezept (`shadow-dom-testing-library`) grün; echtes Browser-Testing bleibt die komfortablere Route.
- **Grundlast** (K9): KoliBri und Theme tragen den größten Teil der ≈ 250 KB — Grenzkosten je Komponente sind klein.
- **`_msg`/`_touched` für eigene Formular-Komponenten**: Fehlerdarstellung noch im App-Code.

## Wie der Report entstanden ist

- **Methode:** Drei Mini-Apps binden die gepackten Pakete wie eine fremde Anwendung aus npm. Gemessen wurde mit Playwright (Chromium), Vitest/jsdom, `tsc`/`vue-tsc`/`ng build --strictTemplates` und per Source-Map-Auswertung der Bundles. „Gemessen" heißt beobachtet, „gefolgert" heißt aus Code oder Framework-Regeln abgeleitet — im Rohdokument ist jede Aussage so markiert.
- **Verlauf:** Der Report ist über elf Fassungen (1–4.7) gewachsen: Hürden gemessen und kreuzverhört (Versionen 1–2), in Bibliothek und Adaptern umgesetzt (3), über 14 Releases nachgemessen (4), Empfehlungen umgesetzt (4.1), Performance-Analyse (4.2), Doku und CI (4.3), die Nachmessungen mit KoliBri 5.1.0-rc.1 und rc.2 (4.4–4.6) und die native Event-Bindung der Vorlagen (4.7).
- **Rohdokument:** Alle Belege (E-…-Messzeilen), die Kreuzverhör-Runden und der komplette Verlauf stehen in `docs/dx-report-frameworks.md` im Repository [component-library](https://github.com/deleonio/component-library/blob/develop/docs/dx-report-frameworks.md) — die Rohdaten der Messreihen in `experiments/dx-adapter/history`.
