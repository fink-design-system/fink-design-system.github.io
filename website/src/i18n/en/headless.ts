/** Englische Texte der Headless-Vergleich-Unterseite der KoliBri-Nachnutzung. */
export const headless: Record<string, string> = {
	'Headless-Vergleich': 'Headless comparison',
	'Welche Basis trägt ein Design System wie Fink? KoliBri wird gegen vier Headless-Bibliotheken gestellt — React Aria, Lion, Ark UI und Base UI. Fünf Komponenten aus fünf interaktiven Arten werden je Basis als Baustein mit denselben Eigenschaften nachgebaut, in denselben Fink-Tokens, mit demselben Prüfstand und drei Messläufen ohne Wiederholungen. Herausgearbeitet wird, wo die Stärken und Schwächen von KoliBri liegen und welche Optimierungspotenziale daraus folgen.':
		'Which foundation carries a design system like Fink? KoliBri is set against four headless libraries — React Aria, Lion, Ark UI and Base UI. Five components from five interactive kinds are rebuilt per base as building blocks with identical properties, in the same Fink tokens, on the same test rig, in three measurement runs without retries. The comparison works out where the strengths and weaknesses of KoliBri lie and which optimisation potentials follow from them.',
	Stichprobe: 'Sample',
	'5 Komponenten × 5 Basen': '5 components × 5 bases',
	'Stabil bestanden': 'Passed stably',
	von: 'of',
	'Schwankend oder offen': 'Fluctuating or open',
	Messstand: 'Measurement date',
	'Das Experiment': 'The experiment',
	'Die Frage dahinter: Das gängige Modell „Headless-Bibliothek für Verhalten, eigenes CSS für Gestaltung“ gilt als der schnellere Weg. Für ein Designsystem der Verwaltung mit 97 Komponenten, mehreren Frameworks und BITV-Pflicht stimmt das vielleicht nicht. Fünf Komponenten aus fünf interaktiven Arten wurden deshalb je Basis als Baustein mit Eigenschaften neu gebaut:':
		'The question behind it: the common model of a headless library for behaviour and your own CSS for styling is considered the faster route. For a public-sector design system with 97 components, several frameworks and BITV obligations that may not hold. Five components from five interactive kinds were therefore rebuilt per base as building blocks with properties:',
	' — Pflichtfeld mit Hinweis, Fehlermeldung und Ereignissen (Art: einfache Bedien- und Formularelemente).':
		' — required field with hint, error message and events (kind: simple controls and form elements).',
	' — modaler Dialog mit Fokusfalle, Escape und Zurücksetzen des Fokus (Art: Überlagerungen).':
		' — modal dialog with focus trap, Escape and focus restoration (kind: overlays).',
	' — Reiter mit Pfeiltasten-Führung und deaktiviertem Eintrag (Art: Navigation und Aufklapp-Struktur).':
		' — tabs with arrow-key navigation and a disabled entry (kind: navigation and disclosure structure).',
	' — sortierbare Tabelle mit drei Sortierzuständen (Art: Datensammlungen und Tabellen).':
		' — sortable table with three sort states (kind: data collections and tables).',
	' — Monatskalender mit Markierungen, gesperrten Tagen und Grenzen (Art: Datumswahl).':
		' — month calendar with markers, blocked days and bounds (kind: date picking).',
	'Die Spielregeln: Die Vorgabe ist das Verhalten der Fink-Komponente. Alle Nachbauten übernehmen dieselben deutschen Texte und dieselbe Tastaturbedienung und stehen in den Fink-Tokens. Gezählt wird der Baustein (Logik, Gestaltung, interne Bedienwörter), nicht die anwendende Seite; der Code wird erst nach einheitlicher Formatierung gezählt, und der Fink-Code am selben Tag wie die geladenen Pakete (0.1.1).':
		'The rules: the specification is the behaviour of the Fink component. All rebuilds take the same German texts and the same keyboard behaviour and are styled with the Fink tokens. The counted unit is the building block (logic, styling, internal wording), not the consuming page; code is counted only after uniform formatting, and the Fink code at the same tag as the loaded packages (0.1.1).',
	'Geprüft wird je Komponente derselbe Satz von Verhaltensprüfungen — Aufbau, Tastatur, Auswahl und Meldungen — plus vier allgemeine Prüfungen: axe-core (WCAG 2.2 AA, EN 301 549, Best Practices), deutsche Texte, Reflow bei 320 Pixeln und keine Konsolenfehler. Die Prüfungen laufen dreimal ohne Wiederholungen; „bestanden“ heißt dreimal bestanden, sonst steht die Prüfung als schwankend oder fehlgeschlagen im Protokoll. Ausnahmen tragen einen Grund: „Baustein fehlt“ (die Basis hat nichts dafür), „Prüfstandsgrenze“ (der Prüfstand kann es nicht messen) oder „Abweichung“ (der Nachbau erfüllt die Vorgabe nicht; die Prüfung läuft und muss scheitern).':
		'Each component is checked by the same set of behaviour checks — structure, keyboard, selection and messages — plus four general checks: axe-core (WCAG 2.2 AA, EN 301 549, best practices), German texts, reflow at 320 pixels and no console errors. The checks run three times without retries; “passed” means passed three times, otherwise the check is listed as fluctuating or failed in the protocol. Exceptions carry a reason: “building block missing” (the base has nothing for it), “test-rig limit” (the rig cannot measure it) or “deviation” (the rebuild does not meet the specification; the check runs and is expected to fail).',
	'Was wäre, wenn Fink mit alternativen Headless-Bibliotheken umgesetzt worden wäre?': 'What if Fink had been built with alternative headless libraries?',
	'Genau das misst der Rest dieser Seite: Jede Spalte ist Fink auf dieser Basis — die KoliBri-Spalte ist die Realität (Fink 0.1.1), die anderen vier Spalten sind die Nachbauten mit denselben fünf Komponenten, derselben Vorgabe und denselben Prüfungen.':
		'That is exactly what the rest of this page measures: every column is Fink on that base — the KoliBri column is reality (Fink 0.1.1), the other four columns are the rebuilds with the same five components, the same specification and the same checks.',
	'Auslieferung von Fink auf dieser Basis: Die Grundlast ist die leere Seite derselben Basis (Framework, Tokens, Prüfstand). Die Komponentenwerte sind die Differenz zur Grundlast ohne Schriften; Schriften stehen extra, denn nur die Fink-Seiten laden die Fink-Schriften. „Alle fünf“ ist die Seite, die alle Komponenten gleichzeitig zeigt.':
		'Delivery of Fink on that base: the baseline is the empty page of the same base (framework, tokens, rig). Component values are the difference to that baseline without fonts; fonts are listed separately, because only the Fink pages load the Fink fonts. “All five” is the page showing all components at once.',
	'Die Basen im Vergleich': 'The bases compared',
	'Fünf Basen, dieselbe Aufgabe: das Verhalten von fünf Fink-Komponenten als Baustein mit Eigenschaften bereitstellen. Diese Tabelle zeigt, was jede Basis schon liefert, bevor der erste Baustein gebaut wird — die Messabschnitte darunter zeigen, was der Bau dann kostet.':
		'Five bases, the same task: provide the behaviour of five Fink components as building blocks with properties. This table shows what each base already ships before the first block is built — the measurement sections below show what building then costs.',
	'Mitgebracht von der Basis': 'Shipped by the base',
	'Version (Messstand)': 'Version (measurement date)',
	'Verhalten und Logik': 'Behaviour and logic',
	'Semantik und Verhalten in 50 von 97 Bausteinen, darunter die sortierbare Tabelle':
		'semantics and behaviour in 50 of 97 building blocks, including the sortable table',
	'tief, zum Beispiel Datum mit Zeitzonen, Tabelle, Drag & Drop': 'deep, for example dates with time zones, tables, drag & drop',
	'Formulare und Kalender': 'forms and calendar',
	'breites Set, zum Beispiel Datum, Tour, Splitter, PIN-Eingabe': 'broad set, for example dates, tour, splitter, PIN input',
	'Grundbausteine, keine Datumswahl': 'basic building blocks, no date picking',
	'Gestaltung, Layout, Hochkontrastmodus': 'Styling, layout, high-contrast mode',
	'Theme mit komplettem Layout, Hochkontrastmodus in jeder Komponente': 'theme with complete layout, high-contrast mode in every component',
	'nichts — das Design System baut und prüft es selbst': 'nothing — the design system builds and tests it itself',
	'Anzeige-Bausteine (Alert, Badge, Card und 12 weitere)': 'Display blocks (alert, badge, card and 12 more)',
	'15 von 37': '15 of 37',
	keine: 'none',
	Übersetzungen: 'Translations',
	'integriert, erweiterbar': 'built in, extensible',
	'über 30 Sprachen': 'more than 30 languages',
	'Community-Übersetzungen': 'community translations',
	'nicht enthalten': 'not included',
	Frameworks: 'Frameworks',
	'Angular, Vue, React, reines HTML (Web Components)': 'Angular, Vue, React, plain HTML (web components)',
	React: 'React',
	'Angular, Vue, React, reines HTML (Web Components, Lit)': 'Angular, Vue, React, plain HTML (web components, Lit)',
	'Gemeinde (GitHub-Sterne, Stand 20.11.2026)': 'Community (GitHub stars, as of 20 Nov 2026)',
	'292': '292',
	'groß (Adobe)': 'large (Adobe)',
	'1.975 (ING)': '1,975 (ING)',
	'klein, wachsend (Zag.js)': 'small, growing (Zag.js)',
	groß: 'large',
	'Weitere Headless-Bibliotheken (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) sind als Kandidaten für die Stichprobe geprüft, aber nicht gemessen; die Auswahl ist im Experiment dokumentiert (VARIANTEN-AUSWAHL.md).':
		'Further headless libraries (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) were examined as candidates for the sample but not measured; the selection is documented in the experiment (VARIANTEN-AUSWAHL.md).',
	'Stärken und Schwächen von KoliBri': 'Strengths and weaknesses of KoliBri',
	'Gegenüber den vier Headless-Basen, je mit Beleg aus der Messung:': 'Against the four headless bases, each with evidence from the measurement:',
	'Das spricht für KoliBri': 'What speaks for KoliBri',
	'Breite: 50 der 97 Bausteine kommen 1:1 von KoliBri. Die Headless-Basen decken davon einen Bruchteil ab; eine sortierbare Tabelle liefert nur React Aria mit, eine Datumswahl React Aria, Lion und Ark UI.':
		'Breadth: 50 of the 97 building blocks come 1:1 from KoliBri. The headless bases cover a fraction of that; only React Aria ships a sortable table, and only React Aria, Lion and Ark UI ship date picking.',
	'Layout und Hochkontrastmodus sind fertig in jeder Komponente. In der Vorgängermessung kostete genau das die Nachbauten 23 bis 36 Zeilen Hochkontrast-CSS je Baustein.':
		'Layout and high-contrast mode are finished in every component. In the earlier measurement that cost the rebuilds 23 to 36 lines of high-contrast CSS per block.',
	'Anzeige-Bausteine sind einfach da: Alert, Badge, Card und 12 weitere. Keine Headless-Basis liefert auch nur einen davon; die 37 Bausteine der Art wären dort komplette Eigenentwicklungen.':
		'Display blocks simply exist: alert, badge, card and 12 more. No headless base ships even one of them; the 37 blocks of that kind would be complete in-house developments there.',
	'Framework-unabhängig: Web Components laufen in Angular, Vue, React und reinem HTML. React Aria, Ark UI und Base UI binden an React; nur Lion arbeitet wie KoliBri framework-übergreifend.':
		'Framework-independent: web components run in Angular, Vue, React and plain HTML. React Aria, Ark UI and Base UI are bound to React; only Lion, like KoliBri, works across frameworks.',
	'Geprüfte Barrierefreiheit als Produktmerkmal: BITV-orientiertes Prüfverfahren, öffentlicher Träger (ITZBund), EUPL-Lizenz.':
		'Tested accessibility as a product feature: a BITV-oriented testing procedure, a public-sector maintainer (ITZBund), the EUPL licence.',
	'Kurze Wege beim Träger: gemeldete Größenbefunde waren in rund vier Stunden beziehungsweise unter 24 Stunden behoben. Ehrlicherweise gerechnet: Meldung und Umsetzung stammten von derselben Person; das belegt keine Reaktionszeit auf Meldungen von außen.':
		'Short paths at the maintainer: reported size findings were fixed in about four hours and under 24 hours respectively. To be fair: report and fix came from the same person; that does not prove response times to external reports.',
	'Skalierbarkeit als eigenes Argument': 'Scalability as an argument of its own',
	'Zentral behoben, überall angekommen: Korrekturen an Semantik und Übersetzungen ziehen in alle Komponenten und in jedes darauf gebaute System — zum Beispiel #11602 in 4.6.0, als eine gesetzte Übersetzung sämtliche Standardtexte ersetzte. Fink musste sie nicht nachbauen.':
		'Fixed centrally, arriving everywhere: corrections to semantics and translations flow into every component and into every system built on top — for example #11602 in 4.6.0, when a custom translation replaced all default texts. Fink did not have to rebuild them.',
	'Lade-Größe über Versionen: dieselbe Prüfseite von 1.927 KB (4.5.0) auf 196 KB gzip (4.7.0-rc.1) — die Architektur skaliert um rund den Faktor zehn, ohne dass Anwendungen umstellen.':
		'Load size across versions: the same sample page from 1,927 KB (4.5.0) to 196 KB gzip (4.7.0-rc.1) — the architecture scales by roughly a factor of ten without applications having to change.',
	'Ein Komponentensatz für vier Framework-Welten: Web Components skalieren über Angular, Vue, React und reines HTML; bei React-only-Basen bräuchte jede Framework-Welt eigene Arbeit.':
		'One component set for four framework worlds: web components scale across Angular, Vue, React and plain HTML; with React-only bases, every framework world would need its own work.',
	'Prüfverfahren und Governance skalieren mit der Komponentenzahl: BITV-orientierte Prüfung und zentrale Pflege durch den Träger gelten für alle 97 Bausteine und jede Anwendung darüber.':
		'Testing procedure and governance scale with the component count: BITV-oriented testing and central maintenance by the maintainer apply to all 97 blocks and every application on top.',
	'Auch an der geprüften Basis gab es Fehler: Vor 4.6.0 ersetzte eine gesetzte Übersetzung sämtliche Standardtexte, sodass Rohschlüssel wie kol-close sichtbar wurden (in 4.6.0 behoben, #11602). Der Befund steht exemplarisch dafür, dass KoliBri hier nicht schöngeredet wird.':
		'There were defects in the tested base as well: before 4.6.0 a custom translation replaced all default texts, making raw keys like kol-close visible (fixed in 4.6.0, #11602). The finding is an example that KoliBri is not glossed over here.',
	'Tiefenblick: vier Features auf allen Basen': 'Closer look: four features on all bases',
	'Zeilen messen Menge, nicht Mühe. Deshalb vier repräsentative Features im Detail: was jede Basis selbst liefert und welche Hürden der Nachbau tatsächlich nahm — die Stolpersteine sind die echten aus dem Experiment, nicht erfundene Kritik.':
		'Lines measure volume, not effort. So here are four representative features in detail: what each base ships itself and which hurdles the rebuild actually took — the stumbling blocks are the real ones from the experiment, not invented criticism.',
	'Datumswahl mit Markierungen, gesperrten Wochenenden und Grenzen': 'Date picking with markers, blocked weekends and bounds',
	'KoliBri: liefert nichts; Fink baute die Monatsansicht komplett selbst (314 Zeilen) — der größte eigene Baustein der Stichprobe.':
		'KoliBri: ships nothing; Fink built the month view entirely itself (314 lines) — the largest own block in the sample.',
	'React Aria: Logik fertig (Fokusführung, Sprachen, Grenzen). Hürden: Tastatur-Handler am Raster werden gefiltert — Pos1 und Ende mussten außerhalb abgefangen werden; Beschreibungen an Zellen ebenfalls, die Markierungserklärung braucht einen Umweg. 205 Zeilen.':
		'React Aria: logic ready-made (focus navigation, languages, bounds). Hurdles: keyboard handlers on the grid are filtered — Home and End had to be intercepted outside; descriptions on cells too, the marker explanation needs a detour. 205 lines.',
	'Lion: Kalender fertig inklusive deutscher Texte. Hürden: alles, was lion-calendar nicht vorsieht — Markierungen, Auswahl am Gitter, volle Tagesnamen — erfordert Nachbearbeitung im Schatten-DOM nach jedem Rendern. 195 Zeilen.':
		'Lion: calendar ready-made including German texts. Hurdles: everything lion-calendar does not anticipate — markers, selection on the grid, full day names — requires post-processing in the shadow DOM after every render. 195 lines.',
	'Ark UI: Kalender fast fertig. Hürden: Kalenderdaten statt JavaScript-Datum (ohne die stürzt die Komponente ab), der Inhaltsbereich trägt die application-Rolle und braucht das Content-Element für die Fokusfalle, der Dokument-Fokus muss nach Pos1 und Ende manuell gesetzt werden. 228 Zeilen.':
		'Ark UI: calendar nearly ready-made. Hurdles: calendar dates instead of JavaScript dates (without them the component crashes), the content area carries the application role and needs the content element for the focus trap, the document focus must be set manually after Home and End. 228 lines.',
	'Base UI: keine Datumswahl in 1.0-rc.0 — die Monatsansicht wäre ein kompletter Eigenbau wie auf KoliBri.':
		'Base UI: no date picking in 1.0-rc.0 — the month view would be a complete self-build as on KoliBri.',
	'Modaler Dialog mit Fokusfalle und Escape': 'Modal dialog with focus trap and Escape',
	'KoliBri: fertig; der Baustein kommt mit 0 eigenen Zeilen aus.': 'KoliBri: finished; the block comes with 0 own lines.',
	'React Aria: Fokusführung fertig; der mitgelieferte Auslöser passte nicht in die Prüfseite und wurde umgangen. 37 Zeilen.':
		'React Aria: focus management ready-made; the shipped trigger did not fit the sample page and was bypassed. 37 lines.',
	'Lion: Overlay-System fertig; der Dialog trägt seine Rolle am Host-Element (axe-Befund aria-allowed-role) und schließt über die Eigenschaft opened, nicht über eine Methode. 50 Zeilen.':
		'Lion: overlay system ready-made; the dialog carries its role on the host element (axe finding aria-allowed-role) and closes via the opened property, not a method. 50 lines.',
	'Ark UI: die Fokusfalle greift erst mit dem Content-Element; ohne es verliert der Dialog den Fokus nach draußen. 46 Zeilen.':
		'Ark UI: the focus trap only engages with the content element; without it the dialog loses focus to the outside. 46 lines.',
	'Base UI: Portal, Viewport und Backdrop sind selbst zu kombinieren — ohne sie fehlt die Positionierung. 48 Zeilen.':
		'Base UI: portal, viewport and backdrop must be combined yourself — without them the positioning is missing. 48 lines.',
	'Sortierbare Tabelle mit drei Sortierzuständen': 'Sortable table with three sort states',
	'KoliBri: fertig (table-stateful), 0 eigene Zeilen.': 'KoliBri: finished (table-stateful), 0 own lines.',
	'React Aria: Sortierlogik fertig; die Kopfzelle ist selbst der Knopf und liegt außerhalb der Tab-Kette — die Hochkontrast-Fokusprüfung war im Prüfstand nicht messbar (Prüfstandsgrenze). 102 Zeilen.':
		'React Aria: sorting logic ready-made; the header cell is itself the button and sits outside the tab chain — the high-contrast focus check was not measurable in the rig (test-rig limit). 102 lines.',
	'Lion: keine Tabelle — kompletter Eigenbau mit aria-sort und Sortier-Ereignis. 131 Zeilen.':
		'Lion: no table — complete self-build with aria-sort and a sort event. 131 lines.',
	'Ark UI: keine Tabelle — Eigenbau. 132 Zeilen.': 'Ark UI: no table — self-build. 132 lines.',
	'Base UI: keine Tabelle — Eigenbau. 132 Zeilen.': 'Base UI: no table — self-build. 132 lines.',
	'Pflichtfeld mit Fehlermeldung als Alert': 'Required field with error message as an alert',
	'React Aria: Validierung fertig; FieldError übernimmt aber weder Rollen noch aria-Merkmale — die Meldung ist ein eigenes alert-Element mit selbst gesetzter Verkettung. 86 Zeilen.':
		'React Aria: validation ready-made; FieldError takes neither roles nor aria attributes — the message is a separate alert element with self-wired association. 86 lines.',
	'Lion: Validierung fertig; die Verkettung läuft über die eigene API (addToAriaDescribedBy), die Meldung liegt im Licht-DOM. 88 Zeilen.':
		'Lion: validation ready-made; the association runs through its own API (addToAriaDescribedBy), the message lives in the light DOM. 88 lines.',
	'Ark UI: Field.ErrorText muss explizit die alert-Rolle bekommen. 78 Zeilen.': 'Ark UI: Field.ErrorText must be given the alert role explicitly. 78 lines.',
	'Base UI: Description wird automatisch verknüpft, die Fehlermeldung über match — hier ist die Integration am glattesten. 78 Zeilen.':
		'Base UI: Description is associated automatically, the error via match — the smoothest integration here. 78 lines.',
	'Das Muster über alle vier Features: Die Logik ist bei React Aria, Lion und Ark UI oft fertig — die Mühe steckt in den Rändern (Rollen, Verkettung, Fokusführung), und genau die liefert KoliBri in jeder Komponente mit.':
		'The pattern across all four features: the logic is often ready-made in React Aria, Lion and Ark UI — the effort sits in the edges (roles, association, focus management), and that is exactly what KoliBri ships in every component.',
	'KoliBri ist in diesem Bericht nicht schöngeredet: Alle Schwächen stehen vollzählig bei „Das spricht gegen KoliBri“, die Gesamtgrößen-Rechnung benutzt vier Annahmen, die die Headless-Werte drücken, und der Prüfstand ist unabhängig — axe-core, Reflow und Hochkontrastmodus statt Selbsteinschätzung. Auch ein eigener A11y-Fund an KoliBri (Übersetzungs-Schnittstelle, #11602) ist dokumentiert.':
		'KoliBri is not glossed over in this report: all weaknesses are listed in full under “what speaks against KoliBri”, the total-size calculation uses four assumptions that push the headless figures down, and the test rig is independent — axe-core, reflow and high-contrast mode rather than self-assessment. An accessibility finding against KoliBri itself (translation interface, #11602) is documented as well.',
	'Das spricht gegen KoliBri': 'What speaks against KoliBri',
	'Nutzlast: Die Grundlast der Fink-Seiten liegt in der Messung bei 514 KB gzip, die der Headless-Basen bei 12 bis 66 KB. Darin liegen die Stencil-Laufzeit (92 KB), das Basis-CSS (35 KB) und das Theme, das alle Komponenten gestaltet.':
		'Payload: the baseline of the Fink pages sits at 514 KB gzip in the measurement, that of the headless bases at 12 to 66 KB. Inside are the Stencil runtime (92 KB), the base CSS (35 KB) and the theme that styles all components.',
	'Keine Datumswahl: Der Kalender ist der größte eigene Fink-Baustein (314 Zeilen samt Texten und Helfer). Drei der vier Headless-Basen liefern die Logik dafür fertig — der wertschöpfende Teil mit Fokusführung, Sprachen und Grenzen; nur Base UI nicht.':
		'No date picking: the calendar is the largest own Fink block (314 lines including texts and helpers). Three of the four headless bases ship that logic ready-made — the value-adding part with focus navigation, languages and bounds; only Base UI does not.',
	'Festes DOM: Die innere Struktur der Komponenten ist nicht austauschbar. Das bekannteste Symptom — Badge-Farben, die Fink zur Laufzeit auflöste (37 Zeilen) — ist seit Version 4 entschärft: Themes können Varianten über _variant und Klassen direkt anlegen (rund 20 pro Theme), statt sie über _colors zu steuern. Die Grenze bleibt: Eingriffe ins Innere einer kol-Komponente gehen weiterhin nicht.':
		'Fixed DOM: the inner structure of the components cannot be swapped. Its best-known symptom — badge colours that Fink resolved at runtime (37 lines) — has been defused since version 4: themes can create variants directly via _variant and classes (about 20 per theme) instead of driving them through _colors. The limit remains: reaching into the inside of a kol component is still not possible.',
	'Gestaltung skaliert im Theme: Badge-Varianten lassen sich seit Version 4 über _variant und Theme-Klassen direkt anlegen (rund 20 pro Theme) — Farbwerte über _colors sind nicht mehr der einzige Weg, und die Designschicht muss keine Farben zur Laufzeit auflösen.':
		'Styling scales in the theme: badge variants can be created directly via _variant and theme classes since version 4 (about 20 per theme) — colour values through _colors are no longer the only path, and the design layer no longer has to resolve colours at runtime.',
	'Lücken in der Bedien-UI: kol-input-file bringt keine Drop-Zone und keine Dateiliste mit; 144 von 175 CSS-Zeilen des Fink-Bausteins sind genau diese Ergänzung.':
		'Gaps in the interaction UI: kol-input-file ships no drop zone and no file list; 144 of the 175 CSS lines of the Fink block are exactly that addition.',
	'Kleinere Gemeinde: 292 GitHub-Sterne gegen 1.975 bei Lion; weniger Wrapper, Beispiele und community-gepflegte Lösungen rund um das System.':
		'Smaller community: 292 GitHub stars against 1,975 for Lion; fewer wrappers, examples and community-maintained solutions around the system.',
	'Optimierungspotenziale für KoliBri': 'Optimisation potentials for KoliBri',
	'Aus den Schwächen folgen fünf Hebel, je mit Beleg. Die ersten beiden sind Rückfluss-Kandidaten an KoliBri, der dritte ist Fink-eigen, der vierte ist Prozess, der fünfte ist eine Idee. Entfallen ist der frühere erste Hebel „Badge-Farben per CSS-Variable“: Seit Version 4 können Themes Varianten über _variant und Klassen direkt anlegen (rund 20 pro Theme), und die Laufzeit-Auflösung der Farben im fink-chip (37 Zeilen) ist eine Aufräumstelle in Fink, kein KoliBri-Defizit mehr.':
		'Five levers follow from the weaknesses, each with evidence. The first two are contribution candidates for KoliBri, the third is Fink-own, the fourth is process, the fifth is an idea. Dropped is the earlier first lever, “badge colours per CSS variable”: since version 4, themes can create variants directly via _variant and classes (about 20 per theme), and the runtime colour resolution in fink-chip (37 lines) is a clean-up spot in Fink, no longer a KoliBri deficiency.',
	'kol-input-file: Drop-Zone und Dateiliste zur Komponente ziehen. Belegt: 144 von 175 CSS-Zeilen des Fink-Bausteins entfallen; lion-input-file zeigt, dass diese Bedien-UI zur Komponente gehört.':
		'kol-input-file: move the drop zone and file list into the component. Evidence: 144 of the 175 CSS lines of the Fink block disappear; lion-input-file shows that this interaction UI belongs to the component.',
	'Datumswahl als Kernbaustein (Kalender-Raster in kol-input-date): Belegt: Der größte Eigenbaustein von Fink (314 Zeilen) würde auf die Basis gehoben; React Aria, Lion und Ark UI zeigen, dass Fokusführung, Sprachen und Grenzen der wertschöpfende Teil sind.':
		'Date picking as a core block (calendar grid in kol-input-date): evidence: the largest own Fink block (314 lines) would move onto the base; React Aria, Lion and Ark UI show that focus navigation, languages and bounds are the value-adding part.',
	'Nutzlast senken, drei bekannte Hebel: nur genutzte Komponenten registrieren (43 KB weniger), Marken-Tokens und Themes lazy laden (187 KB weniger), Font Awesome streichen (20 KB weniger). Das wirkt auf jede Seite, die Fink nutzt.':
		'Reduce payload, three known levers: register only the components used (43 KB less), load brand tokens and themes lazily (187 KB less), drop Font Awesome (20 KB less). That affects every page using Fink.',
	'Die Fink-Dividende formalisieren: otp-input, skeleton, segmented und splitter liegen bereits als KoliBri-Issues (#11658 bis #11662). Jede neue Fink-Eigenkomponente ist auf Aufnahme in KoliBri zu prüfen, statt doppelt zu pflegen.':
		'Formalise the Fink dividend: otp-input, skeleton, segmented and splitter already exist as KoliBri issues (#11658 to #11662). Every new Fink-owned component should be examined for inclusion in KoliBri instead of maintaining it twice.',
	'Idee, nicht gemessen: Tastatur- und Fokusführung als wiederverwendbare Bausteine exportieren. KoliBri setzt sie in jeder Komponente um; ein exportiertes Muster würde Eigenbauten in Anwendungen und in Fink verkürzen.':
		'Idea, not measured: export keyboard and focus navigation as reusable building blocks. KoliBri implements them in every component; an exported pattern would shorten in-house builds in applications and in Fink.',
	'Die Prüfstände selber ansehen': 'See the test pages yourself',
	'Alle fünf Basen liegen als startbare Seiten im Repository (experiments/basis-vergleich). Nichts davon ist verworfen: Jede Seite zeigt die Komponenten in den Fink-Tokens mit dem Ereignisprotokoll des Prüfstands.':
		'All five bases live as runnable pages in the repository (experiments/basis-vergleich). None of this was discarded: every page shows the components with the Fink tokens and the event log of the test rig.',
	'Alle fünf Komponenten': 'All five components',
	Einzelseiten: 'Single pages',
	'Starten (im Experiment-Ordner):': 'To start (in the experiment folder):',
	'Danach stehen die Seiten unter http://localhost:4319 bereit (zum Beispiel /stichprobe/alle-fink.html).':
		'The pages are then served at http://localhost:4319 (for example /stichprobe/alle-fink.html).',
	'Aufwand: eigener Code je Baustein': 'Effort: own code per building block',
	Komponente: 'Component',
	'React Aria': 'React Aria',
	Lion: 'Lion',
	'Ark UI': 'Ark UI',
	'Base UI': 'Base UI',
	Pflichtfeld: 'Required field',
	'Modaler Dialog': 'Modal dialog',
	Tabs: 'Tabs',
	'Sortierbare Tabelle': 'Sortable table',
	Monatskalender: 'Month calendar',
	'Tag-Eingabe und Datei-Upload (zusammen)': 'Tag input and file upload (together)',
	'Tag-Eingabe und Datei-Upload': 'Tag input and file upload',
	'Zeilen ohne Leerzeilen und Kommentare, erst nach einheitlicher Formatierung gezählt. Die KoliBri-Spalte zählt bei den vier 1:1-Bausteinen 0 (die Basis liefert sie, registriert unter dem Fink-Präfix) und beim Kalender die eigenen Quellen samt deutscher Texte. Der Bindestrich bei Tag-Eingabe/Datei-Upload: Diese frühere Prüfseite wurde nur auf KoliBri, React Aria und Lion gebaut. Kein Baustein: Base UI liefert keine Datumswahl; ein Nachbau wäre eine Neuentwicklung und kein Messwert.':
		'Lines without blank lines and comments, counted only after uniform formatting. The KoliBri column counts 0 for the four 1:1 blocks (the base ships them, registered under the Fink prefix) and its own sources plus German texts for the calendar. The dash for tag input/file upload: this earlier sample page was built only on KoliBri, React Aria and Lion. No building block: Base UI ships no date picking; a rebuild would be a new development, not a measurement.',
	'Die Seite der KoliBri-Variante zeigt die Fink-Komponenten, deshalb heißen die Dateien alle-fink.html und stichprobe/<komponente>-fink.html.':
		'The page of the KoliBri variant shows the Fink components, which is why the files are named alle-fink.html and stichprobe/<component>-fink.html.',
	'Prüfungen (drei Läufe ohne Wiederholungen)': 'Checks (three runs without retries)',
	'bestanden (3/3)': 'passed (3/3)',
	Abweichung: 'Deviation',
	schwankend: 'fluctuating',
	fehlgeschlagen: 'failed',
	'Baustein fehlt': 'Block missing',
	Prüfstandsgrenze: 'Test-rig limit',
	'Die KoliBri-Variante besteht jede Prüfung in allen drei Läufen — Referenz und Vorgabe zugleich.':
		'The KoliBri variant passes every check in all three runs — reference and specification at once.',
	'Base UI liefert keinen Kalender: Die 14 Kalender-Prüfungen laufen für diese Basis nicht (Baustein fehlt), sie zählen weder als bestanden noch als Fehler.':
		'Base UI ships no calendar: the 14 calendar checks do not run for this base (block missing); they count neither as passed nor as failures.',
	'Schwankende oder fehlgeschlagene Prüfungen stehen im Protokoll des Experiments (STICHPROBE.md) und zählen in der Hochrechnung nicht als erfüllt.':
		'Fluctuating or failed checks are listed in the experiment protocol (STICHPROBE.md) and do not count as met in the extrapolation.',
	'Was die Prüfungen zur Barrierefreiheit bedeuten': 'What the accessibility checks mean',
	'Startbefehl für die Prüfstände (horizontal scrollbar)': 'Command to start the test rigs (horizontally scrollable)',
	'Gemessen wird gegen eine Kette von Regelwerken: WCAG 2.2 AA ist der internationale Standard des W3C; EN 301 549 ist die europäische Norm für digitale Barrierefreiheit und übernimmt die WCAG-Kriterien; die BITV 2.0 macht sie für öffentliche Stellen in Deutschland verbindlich. Der Prüfstand folgt der Kette auf der Technikebene und prüft gegen die A- und AA-Kriterien von WCAG 2.0 und 2.1, die AA-Kriterien von WCAG 2.2, gegen EN 301 549 und die axe-Best-Practices (Tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, EN-301-549, best-practice). Die Verhaltensprüfungen verlangen dazu Rollen, verknüpfte Beschriftungen und Fehlermeldungen am fertigen Baustein.':
		'Measurement follows a chain of standards: WCAG 2.2 AA is the international W3C standard; EN 301 549 is the European standard for digital accessibility and adopts the WCAG criteria; BITV 2.0 makes them binding for public bodies in Germany. The test rig follows that chain on the technical level and checks the A and AA criteria of WCAG 2.0 and 2.1, the AA criteria of WCAG 2.2, EN 301 549 and the axe best practices (tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, EN-301-549, best-practice). The behaviour checks additionally require roles, linked labels and error messages on the finished building block.',
	'axe-core liest den gerenderten DOM und prüft ihn in allen relevanten Zuständen: geladen, nach der Interaktion, mit angezeigter Fehlermeldung. Regeln, die axe nicht abschließend beurteilen kann, zählen nicht als Fund; sie stehen als Hinweis im Protokoll.':
		'axe-core reads the rendered DOM and checks it in every relevant state: loaded, after interaction, with the error message shown. Rules axe cannot judge conclusively do not count as findings; they are recorded as hints in the log.',
	'Die Tastatur-Prüfungen bedienen jeden Baustein mit echten Tastenbefehlen: Tab, Pfeiltasten, Enter, Escape, Pos1 und Ende, Bild auf und Bild ab. So ist belegt, dass der Baustein ohne Maus funktioniert.':
		'The keyboard checks operate every building block with real key presses: Tab, arrow keys, Enter, Escape, Home and End, Page Up and Page Down. This proves the block works without a mouse.',
	'Die Fokus-Prüfung schaltet erzwungene Farben ein, den Modus, den Windows als Kontrastmodus anbietet, und vergleicht Bildschirmausschnitte. Sie belegt, dass eine Fokusanzeige erscheint; wie kontrastreich sie ausfällt, sagt sie nicht.':
		'The focus check turns on forced colours, the mode Windows offers as high-contrast, and compares screenshot crops. It proves that a focus indicator appears; it does not say how contrasty it is.',
	'Der Reflow prüft bei 320 Pixeln Fensterbreite, dass nichts seitlich scrollt (WCAG 1.4.10).':
		'The reflow check verifies at 320 pixels of window width that nothing scrolls sideways (WCAG 1.4.10).',
	'Was „bestanden“ nicht beweist:': 'What “passed” does not prove:',
	'Automatisierbar ist nur ein Teil der WCAG-Kriterien. Ob ein Screenreader einen Baustein verständlich vorliest, ob die Bedienung mit Braillezeile oder Sprachsteuerung gelingt, erfasst der Prüfstand nicht; es gibt keine Prüfung mit Menschen, und alle Läufe laufen nur in Chromium. „Bestanden“ heißt darum genau dies: Dieser Prüfstand hat in drei Läufen nichts gefunden. Es ist kein Zertifikat, und ob eine Anwendung BITV-konform ist, entscheidet sich in der konkreten Anwendung; für KoliBri steht daneben das laufende BITV-orientierte Prüfverfahren des Trägers.':
		'Only part of the WCAG criteria can be automated. Whether a screen reader reads a building block intelligibly, whether operation with a braille display or voice control succeeds, the test rig does not capture; there is no testing with humans, and all runs run in Chromium only. “Passed” means exactly this: this test rig found nothing in three runs. It is not a certificate, and whether an application conforms to the BITV is decided in the concrete application; for KoliBri, the ongoing BITV-oriented test procedure of its carrier stands alongside.',
	'Auslieferung: was die Seite lädt': 'Delivery: what the page loads',
	'Grundlast ist die leere Seite derselben Basis (Framework, Tokens, Prüfstand). Die Komponentenwerte sind die Differenz zur Grundlast ohne Schriften; Schriften stehen extra, denn nur die Fink-Seiten laden die Fink-Schriften. „Alle fünf“ ist die Seite, die alle Komponenten gleichzeitig zeigt.':
		'The baseline is the empty page of the same base (framework, tokens, rig). Component values are the difference to that baseline without fonts; fonts are listed separately, because only the Fink pages load the Fink fonts. “All five” is the page showing all components at once.',
	Seite: 'Page',
	'Grundlast (leere Seite)': 'Baseline (empty page)',
	Schriften: 'fonts',
	'Alle fünf': 'All five',
	'Alle Angaben gzip. Die Einzelseiten laden je Basis unterschiedlich viel Gemeinsames mit (Framework, Tokens); die Zeile „Alle fünf“ zeigt, wie sich das auf einer echten Seite verteilt. Und die Grundlast ist nicht die Größe der Basis: Sie misst nur, was die leere Seite lädt. Lion lädt seine Bibliothek (42 KB gzip, plus 13 KB Abhängigkeiten) erst mit dem ersten Baustein — die 12 KB sind Lit und Prüfstand. React-Aria- und Base-UI-Seiten tragen die React-Laufzeit (59 KB gzip) von Anfang an, ihre Bibliothek (91 KB gzip) kommt mit den Bausteinen. Fink lädt fast die ganze Basis upfront (Kern des Pakets 410 KB gzip, KoliBri-Kern 35 KB, React 59 KB). Die Aufschlüsselung je Herkunft steht im Experiment (SOURCEMAP.md, 28.11.).':
		'All figures gzip. The single pages load different shared amounts per base (framework, tokens); the “all five” row shows how that spreads on a real page. And the baseline is not the size of the base: it measures only what the empty page loads. Lion loads its library (42 KB gzip, plus 13 KB of dependencies) only with the first block — the 12 KB are Lit and the rig. React Aria and Base UI pages carry the React runtime (59 KB gzip) from the start, and their library (91 KB gzip) comes with the blocks. Fink loads almost the whole base up front (package core 410 KB gzip, KoliBri core 35 KB, React 59 KB). The per-origin breakdown is in the experiment (SOURCEMAP.md, 28 Nov).',
	'Hochrechnung auf die Gesamtbibliothek (97 Komponenten)': 'Extrapolation to the whole library (97 components)',
	'Je Art der Mittelwert der Stichprobe mal die Zahl der Komponenten der Art; gerundet wird erst am Schluss. Die Spalte „KoliBri (echt gezählt)“ ist keine Schätzung: Jede der 47 eigenen Fink-Komponenten wurde einzeln gezählt (Tag 0.1.1), gemeinsame Helfer und deutsche Texte nach tatsächlichen Importen verteilt — sie steht als Gegenprobe zu den Schätzungen der anderen Spalten. „≥“ heißt: Es gibt offene Posten — Arten, für die diese Basis keinen Messwert hat. Nichts wird auf 0 oder pauschal weitergerechnet, was nicht gemessen wurde.':
		'Per kind, the sample average times the number of components of that kind; rounding happens only at the end. The column “KoliBri (echt gezählt)” is not an estimate: each of the 47 own Fink components was counted individually (tag 0.1.1), with shared helpers and German texts distributed by actual imports — it stands as the counter-probe to the estimates in the other columns. “≥” means: there are open items — kinds for which this base has no measurement. Nothing unmeasured is treated as 0 or spread evenly.',
	Komponenten: 'Components',
	'Summe (mindestens)': 'Total (at least)',
	'KoliBri (echt gezählt)': 'KoliBri (actually counted)',
	'Zusammengesetzte Eingaben (10)': 'Composite inputs (10)',
	'Datumswahl (2)': 'Date picking (2)',
	'Anzeige, Status und Layout (15 übernommene + 22 eigene)': 'Display, status and layout (15 adopted + 22 own)',
	' Offen heißt vor allem: Anzeige, Status und Layout (37 Komponenten) liefern Headless-Basen nichts — Alert, Badge, Card & Co. müssten dort selbst gebaut werden; für die 15 von KoliBri übernommenen gilt das genauso wie für die 22 eigenen.':
		' Open above all: display, status and layout (37 components) ship nothing in headless bases — alert, badge, card & co. would have to be built there; the same applies to the 15 adopted from KoliBri as to the 22 own ones.',
	'Die Hochrechnung bleibt eine Schätzung aus fünf Komponenten je Art; die Bandbreite innerhalb einer Art ist größer, als die Stichprobe wünschen lässt. Die Aussage liegt in der Größenordnung: Der reine Codeaufwand unterscheidet sich über 97 Komponenten kaum — der Unterschied liegt in Prüftiefe, Nachbau-Risiken und der geladenen Menge.':
		'The extrapolation remains an estimate from five components per kind; the spread within a kind is wider than the sample would like. The takeaway is the order of magnitude: across 97 components the pure code effort barely differs — the difference lies in test depth, rebuild risks and the loaded amount.',
	'Vorgängermessung: zwei Kompositionen, drei Basen (November 2026)': 'Earlier measurement: two compositions, three bases (November 2026)',
	'Der erste Stand des Vergleichs: Tag-Eingabe und Datei-Upload auf KoliBri, React Aria und Lion, damals noch mit der anwendenden Seite im Zählwert. Er bleibt dokumentiert, wird aber nicht weitergeführt — der jetzige Prüfstand zählt nur noch den Baustein.':
		'The first state of the comparison: tag input and file upload on KoliBri, React Aria and Lion, at that time still counting the consuming page. It remains documented but is not continued — the current test rig counts the building block only.',
	Aufwand: 'Effort',
	KoliBri: 'KoliBri',
	'Prüfungen bestanden (von 17)': 'Checks passed (of 17)',
	'16, eine nicht simulierbar': '16, one not simulatable',
	'Eigener Code (Zeilen)': 'Own code (lines)',
	'davon Gestaltung (CSS)': 'of which styling (CSS)',
	'Hochkontrastmodus (Zeilen CSS)': 'High-contrast mode (lines of CSS)',
	'in KoliBri enthalten': 'included in KoliBri',
	'Warum nur Lion 17 von 17 ausführt: Die beiden Lücken treffen je eine andere Variante — die native Vorschlagsliste (datalist) geht im headless Chromium nicht auf, und die Dropzone von React Aria prüft dataTransfer.effectAllowed, das bei synthetischen Ereignissen immer „none“ ist. Die 17 von 17 sind eine Feststellung zum Prüfstand, keine bessere Funktionalität.':
		'Why only Lion runs 17 of 17: the two gaps hit a different variant each — the native suggestion list (datalist) does not open in headless Chromium, and the React Aria drop zone checks dataTransfer.effectAllowed, which is always “none” on synthetic events. The 17 of 17 are a statement about the test rig, not better functionality.',
	'Zwei KoliBri-Lücken kosteten Anpassungsarbeit: 37 Zeilen Farbauflösung, weil kol-badge Farben nur über vordefinierte Paletten annahm — seit Version 4 entbehrlich, weil Themes Varianten über _variant und Klassen direkt anlegen können — und 144 von 175 CSS-Zeilen um kol-input-file, das die Dateiliste nicht mitbringt. Lions input-file liefert genau diese Bedien-UI mit, deshalb wirkt Lion dort schlanker.':
		'Two KoliBri gaps cost adaptation work: 37 lines of colour resolution because kol-badge only accepted colours from predefined palettes — dispensable since version 4, because themes can create variants directly via _variant and classes — and 144 of 175 CSS lines around kol-input-file, which does not ship the file list. The Lion input file ships exactly this UI, which is why Lion looks slimmer there.',
	'Headless verlagert Arbeit ins eigene CSS: 50 bis 94 Zeilen Gestaltung mehr als KoliBri, dazu der Hochkontrastmodus (23 und 36 Zeilen), den KoliBri in jeder Komponente mitbringt.':
		'Headless moves work into your own CSS: 50 to 94 lines of styling more than KoliBri, plus the high-contrast mode (23 and 36 lines) that KoliBri ships in every component.',
	'Die ganze Seite damals, gzip je Antwort': 'The whole page back then, gzip per response',
	'Der Abstand der KoliBri-Fassungen kommt fast nur aus dem Theme, das alle Komponenten gestaltet. Lädt man nur die Stile der genutzten Komponenten und Icons (geschätzt), bleiben 167 KB für 4.6.0 und 112 KB für 4.7.0-rc.1; React Aria und Lion ändern sich nicht.':
		'The gap between the KoliBri versions comes almost entirely from the theme, which styles all components. Loading only the styles of the used components and icons (estimated) leaves 167 KB for 4.6.0 and 112 KB for 4.7.0-rc.1; React Aria and Lion stay unchanged.',
	'Bibliothek gegen Bibliothek': 'Library against library',
	'Minifiziert, ohne Theme, ohne Fink und ohne Framework-Wrapper: Nur so sind die Bibliotheken selbst vergleichbar.':
		'Minified, without theme, without Fink and without framework wrappers: only that way are the libraries themselves comparable.',
	Anteil: 'Share',
	'KoliBri 4.6': 'KoliBri 4.6',
	'KoliBri 4.7.0-rc.1': 'KoliBri 4.7.0-rc.1',
	'Eigener Code': 'Own code',
	'Basis-CSS (Layout, Hochkontrast)': 'Base CSS (layout, high contrast)',
	Abhängigkeiten: 'Dependencies',
	Laufzeit: 'Runtime',
	Summe: 'Total',
	'KoliBris eigener Code ist etwa so groß wie Lions Bibliothek und halb so groß wie React Aria. Mit 4.7 liegt KoliBri insgesamt zwischen beiden. Der Abstand zu Lion ist das Basis-CSS, das Lion nicht mitliefert, und die größere Laufzeit von Stencil.':
		'The own code of KoliBri is about the size of the Lion library and half the size of React Aria. With 4.7, KoliBri as a whole sits between the two. The gap to Lion is the base CSS that Lion does not ship and the larger Stencil runtime.',
	'React Aria ist eine React-Bibliothek: Die React-Laufzeit (188 KB) kommt hinzu und ist für Anwendungen ohne React kein Gewinn.':
		'React Aria is a React library: the React runtime (188 KB) comes on top and is no gain for applications without React.',
	Empfehlung: 'Recommendation',
	'Die Wahl der Basis hängt von drei Fragen ab: Wie viele Frameworks müssen bedient werden? Wie viel Gestaltung und wie viele Anzeige-Bausteine will das Team selbst bauen und prüfen? Wie breit ist das benötigte Set?':
		'The choice of base comes down to three questions: how many frameworks must be served? How much styling and how many display blocks is the team willing to build and test itself? How broad is the set you need?',
	'Mehrere Frameworks, BITV-Pflicht, breites Set: KoliBri. Es ist die einzige Basis im Vergleich, die Layout, Hochkontrastmodus und Anzeige-Bausteine mitliefert.':
		'Several frameworks, BITV obligations, a broad set: KoliBri. It is the only base in the comparison that ships layout, high-contrast mode and display blocks.',
	'Ein React-Team mit Schwerpunkt Datum und Tabellen: React Aria. Die tiefste Logik; Gestaltung und alle Anzeige-Bausteine entstehen in Eigenregie.':
		'A React team focused on dates and tables: React Aria. The deepest logic; styling and all display blocks are built in-house.',
	'Breites Primitives-Set in React: Ark UI. Tour, Splitter und PIN-Eingabe inklusive, kleine Gemeinde.':
		'A broad primitives set in React: Ark UI. Tour, splitter and PIN input included, small community.',
	'Web Components mit Formular-Fokus: Lion. Robust in allen Frameworks, schmaler im Set.':
		'Web components with a form focus: Lion. Robust across frameworks, narrower set.',
	'Grundbausteine in React: Base UI. Datumswahl fehlt komplett.': 'Basic building blocks in React: Base UI. Date picking is entirely missing.',
	'Für Fink bleibt KoliBri die tragfähigere Basis: Breite, Hochkontrastmodus und Anzeige-Bausteine kommen mit, Verwaltungsanforderungen fließen direkt ein, und das Theme obendrauf ist genau der Teil, den Fink als Showcase zeigt.':
		'For Fink, KoliBri remains the more solid base: breadth, high-contrast mode and display blocks ship with it, public-sector requirements flow in directly, and the theme on top is exactly the part Fink shows as a showcase.',
	'Das verbreitete Kostenmodell, Headless spare je Baustein 15 bis 60 % gegenüber dem Eigenbau, ließ sich in der Stichprobe nicht bestätigen: Bei vier von fünf Bausteinen liegt der Nachbau-Aufwand auf Fink-Niveau oder darüber. Beträge aus solchen Modellen sind Obergrenzen, keine belegten Ersparnisse.':
		'The widespread cost model, headless saving 15 to 60 % per building block compared to building it yourself, could not be confirmed in the sample: for four of the five blocks the rebuild effort sits at or above the Fink level. Figures from such models are upper bounds, not proven savings.',
	'Grenzen des Experiments': 'Limits of the experiment',
	'Fünf von 97 Fink-Komponenten, je Art einer. Komplexe Nachbarn wie Baum, Combobox oder Datumsfeld mit Eingabe vertreten ihre Art noch dünn.':
		'Five of 97 Fink components, one per kind. Complex neighbours such as tree, combobox or date input represent their kind thinly.',
	'Offene Posten: Zusammengesetzte Eingaben (Ark UI, Base UI), Datumswahl (Base UI) und Anzeige, Status und Layout (alle Headless-Basen). Die Summen sind deshalb Untergrenzen.':
		'Open items: composite inputs (Ark UI, Base UI), date picking (Base UI) and display, status and layout (all headless bases). The totals are therefore lower bounds.',
	'Der Vergleich misst vier Headless-Basen; Radix, Reka UI, Ariakit, Headless UI und Angular CDK sind als Kandidaten geprüft, aber nicht gemessen.':
		'The comparison measures four headless bases; Radix, Reka UI, Ariakit, Headless UI and Angular CDK were examined as candidates but not measured.',
	'Aufwand nur als Codezeilen, nicht als Arbeitszeit. Alle Varianten sind KI-gestützt entstanden, die Nachbauten mit Fink als Vorlage.':
		'Effort measured only in lines of code, not working time. All variants were created with AI assistance, the rebuilds using Fink as the template.',
	'Nur Chromium; keine Prüfung von Hand mit Screenreadern.': 'Chromium only; no manual testing with screen readers.',
	'Pflege, Updates und BITV-Prüfungen über Jahre sind nicht erfasst.': 'Maintenance, updates and BITV audits over years are not covered.',
	'Das Review der Metrik stammt von vier KI-Rezensenten in den Rollen Management, Entwicklung, Barrierefreiheit und Datenanalyse; alle Befunde wurden von Hand verifiziert (REVIEW.md im Experiment).':
		'The review of the metric was carried out by four AI reviewers in the roles of management, development, accessibility and data analysis; all findings were verified by hand (REVIEW.md in the experiment).',
	'Nächster Schritt: TanStack Table als Spezialist für die Tabelle.': 'Next step: TanStack Table as the table specialist.',
	'Quelle: experiments/basis-vergleich (STICHPROBE.md, REVIEW.md), Messstand':
		'Source: experiments/basis-vergleich (STICHPROBE.md, REVIEW.md), measurement date',
	', Fink-Quellen am Tag': ', Fink sources at tag',
	'Anbieterdaten: Design-System-Landschaft europäischer Peers (docs/design-system-landschaft.md), Stand 20.11.2026.':
		'Provider data: landscape of European peer design systems (docs/design-system-landschaft.md), as of 20 Nov 2026.',
	'Die Hochrechnung oben lässt die größten Arten offen. Diese Rechnung vervollständigt sie unter vier großzügigen Annahmen — sie zeigt, wie viel eigenen Code der komplette Bau von Fink auf jeder Basis braucht (die Basis-Bibliothek selbst ist nicht eingerechnet). Beispiel React Aria: 6.423 Zeilen aus den sechs Verhaltensarten, plus 4.805 Anzeige-Schicht — 2.857 für die 22 eigenen (wie auf KoliBri gezählt) und 1.948 als Mittel der eigenen für die 15 übernommenen — ergibt 11.228. Alle Zahlen enthalten je Baustein Verhalten, Gestaltung und Texte. Nicht eingerechnet ist die Basis-Bibliothek selbst: KoliBri bringt Semantik, Verhalten, Styling und Hochkontrastmodus für 50 Bausteine fertig mit (deshalb zählen sie 0); die Headless-Spalten enthalten dagegen nur den Baustein-Code — eine Style-Grundlage wie KoliBris Theme müsste dort zusätzlich gebaut werden und ist nicht mitgerechnet, ebenso wenig wie auf der KoliBri-Seite die Theme-Arbeit, die im Paket steckt: Die Spalte „Grundlast“ zeigt die zweite Dimension: die Basis in KB — KoliBris 514 KB gegen 12 bis 66 KB. Sie misst nur, was die leere Seite lädt: Lions Bibliothek lädt erst mit dem ersten Baustein, React-Aria-Seiten tragen die Laufzeit sofort — die Spalte ist also mit Vorsicht zu lesen (Einzelheiten in Schritt 3).':
		'The extrapolation above leaves the largest kinds open. This calculation completes it under four generous assumptions — it shows how much own code the complete build of Fink needs on each base (the base library itself is not included). Example React Aria: 6,423 lines from the six behaviour kinds, plus a 4,805 display layer — 2,857 for the 22 own ones (as counted on KoliBri) and 1,948 as the average of the own ones for the 15 adopted — yields 11,228. Every figure includes behaviour, styling and texts per block. The base library itself is not counted: KoliBri ships semantics, behaviour, styling and high-contrast mode for 50 blocks ready-made (which is why they count 0); the headless columns, by contrast, contain only the block code — a styling foundation like KoliBri’s theme would have to be built there on top and is not included, just as the theme work inside the KoliBri package is not counted on the KoliBri side. The “baseline” column shows the second dimension: the base in KB — KoliBri at 514 KB against 12 to 66 KB. It measures only what the empty page loads: Lion’s library loads with the first block, React Aria pages carry the runtime immediately — read the column with care (details in Step 3).',
	Art: 'Kind',
	'Das Wichtigste zuerst': 'What matters first',
	'Verhalten: gleichwertig — alle Basen bestehen die Prüfungen stabil (53 von 53 beziehungsweise 39 + 14 „Baustein fehlt“ bei Base UI).':
		'Behaviour: equivalent — every base passes the checks stably (53 of 53, or 39 + 14 “block missing” for Base UI).',
	'Code: der komplette Fink-Bau kostet auf einer Headless-Basis 11.228 bis 11.950 Zeilen statt 7.535 — ein Mehraufwand von 3.700 bis 4.400 Zeilen.':
		'Code: the complete Fink build costs 11,228 to 11,950 lines on a headless base instead of 7,535 — an extra 3,700 to 4,400 lines.',
	'Lade-Größe: die Gegenposition — KoliBri lädt 514 KB Grundlast, die Headless-Basen 12 bis 66 KB. Welche Seite wiegt, entscheidet die Situation; das Gesamtfazit am Ende wägt ab. Die 12 bis 66 KB sind nur die leeren Seiten: Lions Bibliothek lädt erst mit dem ersten Baustein, die React-Basen tragen die Laufzeit sofort — gemessen wird deshalb beides, die leere Seite und die volle Seite (Schritt 3).':
		'Load size: the counterweight — KoliBri loads a 514 KB baseline, the headless bases 12 to 66 KB. Which side weighs more depends on the situation; the final verdict weighs them up. The 12 to 66 KB are only the empty pages: Lion’s library loads with the first block and the React bases carry the runtime immediately — so both are measured, the empty page and the full page (Step 3).',
	'Schritt 1 · Aufwand: eigener Code je Baustein': 'Step 1 · Effort: own code per building block',
	'Schritt 2 · Prüfungen (drei Läufe ohne Wiederholungen)': 'Step 2 · Checks (three runs without retries)',
	'Schritt 3 · Auslieferung: was die Seite lädt': 'Step 3 · Delivery: what the page loads',
	'Schritt 4 · Hochrechnung auf die Gesamtbibliothek (97 Komponenten)': 'Step 4 · Extrapolation to the whole library (97 components)',
	'Schritt 5 · Gesamtbild: Code und geladene Basis': 'Step 5 · Overall picture: code and loaded base',
	'Schritt 6 · Tiefenblick: vier Features auf allen Basen': 'Step 6 · Closer look: four features on all bases',
	'Schritt 2: Gleicher Aufwand heißt noch nichts über Qualität — die Prüfungen testen Verhalten, Barrierefreiheit und Robustheit.':
		'Step 2: equal effort says nothing about quality — the checks test behaviour, accessibility and robustness.',
	'Schritt 3: Der Code ist nur die halbe Rechnung — die andere Hälfte lädt der Browser.':
		'Step 3: code is only half the accounting — the browser loads the other half.',
	'Schritt 4: Mit KB allein fehlt noch die Zeile — die Hochrechnung rechnet den eigenen Code auf alle 97 Komponenten hoch.':
		'Step 4: KB alone is still missing the line — the extrapolation projects the own code onto all 97 components.',
	'Schritt 5: Die Summe mit offenen Posten wird vervollständigt — zum Gesamtbild aus Code und geladener Basis.':
		'Step 5: the total with its open items gets completed — to the overall picture of code and loaded base.',
	'Schritt 6: Woher der Mehraufwand kommt, zeigt der Tiefenblick — vier Features im Detail.':
		'Step 6: where the extra effort comes from — four features in detail.',
	'Einordnung: was jede Basis mitbringt und wo KoliBri angreifbar ist, folgt in Stärken und Schwächen.':
		'Perspective: what every base ships and where KoliBri is vulnerable follows in strengths and weaknesses.',
	'Grundlast (geladen)': 'Baseline (loaded)',
	Gesamtfazit: 'Overall verdict',
	'Die Waage in einem Bild: KoliBri kauft 3.700 bis 4.400 Zeilen Ersparnis mit rund 450 bis 500 KB mehr Lade-Grundlast, festem DOM und einer kleineren Gemeinde; die Headless-Basen kaufen Lade-Größe, tiefere Widget-Logik und freies DOM mit dem Aufwand, Breite, Gestaltung, Hochkontrastmodus und 37 Anzeige-Bausteine selbst zu bauen und zu prüfen.':
		'The scale in one picture: KoliBri buys 3,700 to 4,400 lines of savings with about 450 to 500 KB more load baseline, a fixed DOM and a smaller community; the headless bases buy load size, deeper widget logic and a free DOM at the cost of building and testing breadth, styling, high-contrast mode and 37 display blocks themselves.',
	'(Tabelle)': '(table)',
	'(Bibliotheken)': '(libraries)',
	'Gesamtgröße: Was kostet der Bau von Fink auf jeder Basis?': 'Total size: what does building Fink on each base cost?',
	'Die Hochrechnung oben lässt die größten Arten offen. Diese Rechnung vervollständigt sie unter vier großzügigen Annahmen — sie zeigt, wie viel eigenen Code der komplette Bau von Fink auf jeder Basis braucht (die Basis-Bibliothek selbst ist nicht eingerechnet). Beispiel React Aria: 6.423 Zeilen aus den sechs Verhaltensarten, plus 4.805 Anzeige-Schicht — 2.857 für die 22 eigenen (wie auf KoliBri gezählt) und 1.948 als Mittel der eigenen für die 15 übernommenen — ergibt 11.228. Alle Zahlen enthalten je Baustein Verhalten, Gestaltung und Texte. Nicht eingerechnet ist die Basis-Bibliothek selbst: KoliBri bringt Semantik, Verhalten, Styling und Hochkontrastmodus für 50 Bausteine fertig mit (deshalb zählen sie 0); die Headless-Spalten enthalten dagegen nur den Baustein-Code — eine Style-Grundlage wie KoliBris Theme müsste dort zusätzlich gebaut werden und ist nicht mitgerechnet, ebenso wenig wie auf der KoliBri-Seite die Theme-Arbeit, die im Paket steckt: Die Spalte „Grundlast“ zeigt die zweite Dimension: die Basis in KB — KoliBris 514 KB gegen 12 bis 66 KB.':
		'Per kind, the sample average times the number of components of that kind; rounding happens only at the end. The column “KoliBri (echt gezählt)” is not an estimate: each of the 47 own Fink components was counted individually (tag 0.1.1), with shared helpers and German texts distributed by actual imports — it stands as the counter-probe to the estimates in the other columns. “≥” means: there are open items — kinds for which this base has no measurement. Nothing unmeasured is treated as 0 or spread evenly. The “baseline” column includes the base — the second dimension: KoliBri at 514 KB against 12 to 66 KB.',
	Basis: 'Base',
	'Verhalten und Logik (6 Arten)': 'Behaviour and logic (6 kinds)',
	'Anzeige-Schicht dazu (37 Bausteine)': 'Display layer on top (37 blocks)',
	'Gesamt (97 Komponenten)': 'Total (97 components)',
	'Vier großzügige Annahmen stecken in der Rechnung, und alle drücken die Headless-Werte: (1) Die 22 eigenen Anzeige-Bausteine kosten auf jeder Basis dasselbe wie auf KoliBri — real ist mehr, weil einige auf KoliBri-Primitives aufbauen (Panel auf kol-card, Status auf kol-badge, App-Shell auf kol-nav). (2) Die 15 von KoliBri übernommenen kosten auf einer Headless-Basis so viel wie das Mittel der eigenen (1.948 Zeilen); auf KoliBri liefert die Basis sie gratis. (3) Die Art „Zusammengesetzte Eingaben“ kostet auf Ark UI und Base UI so viel wie auf React Aria und Lion. (4) Die Datumswahl kostet auf Base UI so viel wie der Eigenbau auf KoliBri.':
		'Four generous assumptions sit in this calculation, and all of them push the headless figures down: (1) the 22 own display blocks cost the same on every base as on KoliBri — in reality more, because some build on KoliBri primitives (panel on kol-card, status on kol-badge, app shell on kol-nav); (2) the 15 blocks adopted from KoliBri cost a headless base as much as the average of the own ones (1,948 lines); on KoliBri the base ships them for free; (3) the composite-input kind costs Ark UI and Base UI as much as React Aria and Lion; (4) date picking costs Base UI as much as the self-build on KoliBri.',
	'Ist KoliBri die beste Basis für ein Design System wie Fink?': 'Is KoliBri the best base for a design system like Fink?',
	'Nach diesen Messwerten ja — beim eigenen Code:': 'By these measurements yes — in own code:',
	'Zeilen am KoliBri-Weg, alternativ zwischen': 'lines on the KoliBri path, alternatively between',
	und: 'and',
	'Zeilen, und das unter Annahmen, die die Headless-Werte drücken. Was die anderen besser machen, steht oben bei den Stärken und Schwächen: tiefere Widget-Logik bei Datum und Tabellen, freies DOM, größere Gemeinden. Was KoliBri verbessern sollte, steht bei den Optimierungspotenzialen: input-file, Datumswahl als Kernbaustein, Nutzlast. Der Preis des KoliBri-Wegs bleibt sichtbar: Er lädt mehr (Grundlast 514 KB gegen 12 bis 66 KB) und legt die innere Struktur fest — der Unterschied liegt also nicht darin, wer weniger Code braucht, sondern darin, wer welche Arbeit übernimmt.':
		'lines — and under assumptions that push the headless figures down. What the others do better is listed above under strengths and weaknesses: deeper widget logic for dates and tables, a free DOM structure, larger communities. What KoliBri should improve is listed under optimisation potentials: badge colours, input file, date picking as a core block, payload. The price of the KoliBri path stays visible: it loads more (baseline 514 KB against 12 to 66 KB) and fixes the inner structure — so the difference is not who needs less code, but who takes over which work.',
	'Brauchen die anderen weniger Code als der KoliBri-Weg?': 'Do the others need less code than the KoliBri path?',
	'So ist die Tabelle zu lesen: Die Spalten messen Verschiedenes. Die KoliBri-Spalte zählt nur Finks eigenen Code — die 1:1-Bausteine kommen von KoliBri und kosten 0. Die Headless-Spalten rechnen den Nachbau aller Komponenten der Art hoch, denn dort liefert die Basis nichts vor. Beispiel „Überlagerungen“: KoliBris 806 Zeilen sind die vier eigenen Komponenten (Consent-Banner, Menü, Popconfirm, Tour); React Aria 333 Zeilen sind der Dialog-Nachbau mal 9, denn die Stichprobe misst je Art einen Repräsentanten. Zeilenweise steht also KoliBri-Realität gegen Headless-Schätzung — faire Aussagen macht erst die Summe mit ihren offenen Posten und die Gesamtgröße darunter.':
		'How to read this table: the columns measure different things. The KoliBri column counts only Fink’s own code — the 1:1 blocks come from KoliBri and cost 0. The headless columns extrapolate rebuilding every component of the kind, because the base ships nothing there. Example “overlays”: KoliBri’s 806 lines are the four own components (consent banner, menu, popconfirm, tour); React Aria’s 333 lines are the dialog rebuild times nine — the sample measures one representative per kind. Row by row this pits KoliBri reality against headless estimates; only the total with its open items — and the total size below — support fair statements.',
	'Nur die Summenzeile sieht so aus, und sie ist eine Untergrenze: Ark UI und Base UI wirken niedrig, weil die größten Arten offen sind. Fair vergleichbar sind nur die Arten, die jede Basis belegt hat — und dort liegt jede Headless-Basis über dem KoliBri-Weg:':
		'Only the totals row looks that way, and it is a lower bound: Ark UI and Base UI look low because the largest kinds are open. Fairly comparable are only the kinds every base covers — and there, every headless base sits above the KoliBri path:',
	'Zeilen auf denselben': 'lines on the same',
	'Komponenten — der KoliBri-Weg': 'components — the KoliBri path',
	'Der einzige direkt gemessene Fall mit weniger Code auf einer alternativen Basis ist der Kalender:':
		'The only directly measured case with less code on an alternative base is the calendar:',
	'Zeilen auf React Aria, Lion und Ark UI gegen': 'lines on React Aria, Lion and Ark UI against',
	'auf KoliBri, weil diese Basen die Kalender-Logik mitliefern. Bei den anderen vier Bausteinen liefert KoliBri den Baustein selbst; der alternative Weg kostet dort':
		'on KoliBri, because those bases ship the calendar logic. For the other four blocks KoliBri ships the block itself; the alternative path costs',
	bis: 'to',
	'Zeilen, wo der KoliBri-Weg bei 0 liegt.': 'lines where the KoliBri path sits at 0.',
	'Einfache Bedien- und Formularelemente': 'Simple controls and form elements',
	'Zusammengesetzte Eingaben': 'Composite inputs',
	Überlagerungen: 'Overlays',
	'Navigation und Aufklapp-Struktur': 'Navigation and disclosure structure',
	'Datensammlungen und Tabellen': 'Data collections and tables',
	Datumswahl: 'Date picking',
	'Anzeige, Status und Layout': 'Display, status and layout',
};
