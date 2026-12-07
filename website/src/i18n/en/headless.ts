/** Englische Texte der Headless-Vergleich-Unterseite der KoliBri-Nachnutzung. */
export const headless: Record<string, string> = {
	'Headless-Vergleich': 'Headless comparison',
	Stichprobe: 'Sample',
	'5 Komponenten × 5 Basen': '5 components × 5 bases',
	'Stabil bestanden': 'Passed stably',
	von: 'of',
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
	'Geprüft wird je Komponente derselbe Satz von Verhaltensprüfungen — Aufbau, Tastatur, Auswahl und Meldungen — plus vier allgemeine Prüfungen: axe-core (WCAG 2.2 AA, EN 301 549, Best Practices), deutsche Texte, Reflow bei 320 Pixeln und keine Konsolenfehler. Die Prüfungen laufen dreimal ohne Wiederholungen; „bestanden“ heißt dreimal bestanden, sonst steht die Prüfung als schwankend oder fehlgeschlagen im Protokoll. Ausnahmen tragen einen Grund: „Baustein fehlt“ (die Basis hat nichts dafür), „Prüfstandsgrenze“ (der Prüfstand kann es nicht messen) oder „Abweichung“ (der Nachbau erfüllt die Vorgabe nicht; die Prüfung läuft und muss scheitern).':
		'Each component is checked by the same set of behaviour checks — structure, keyboard, selection and messages — plus four general checks: axe-core (WCAG 2.2 AA, EN 301 549, best practices), German texts, reflow at 320 pixels and no console errors. The checks run three times without retries; “passed” means passed three times, otherwise the check is listed as fluctuating or failed in the protocol. Exceptions carry a reason: “building block missing” (the base has nothing for it), “test-rig limit” (the rig cannot measure it) or “deviation” (the rebuild does not meet the specification; the check runs and is expected to fail).',
	'Was wäre, wenn Fink mit alternativen Headless-Bibliotheken umgesetzt worden wäre?': 'What if Fink had been built with alternative headless libraries?',
	'Die Basen im Vergleich': 'The bases compared',
	'Fünf Basen, dieselbe Aufgabe: das Verhalten von fünf Fink-Komponenten als Baustein mit Eigenschaften bereitstellen. Diese Tabelle zeigt, was jede Basis schon liefert, bevor der erste Baustein gebaut wird — die Messabschnitte darunter zeigen, was der Bau dann kostet.':
		'Five bases, the same task: provide the behaviour of five Fink components as building blocks with properties. This table shows what each base already ships before the first block is built — the measurement sections below show what building then costs.',
	'Mitgebracht von der Basis': 'Shipped by the base',
	'Version (Messstand)': 'Version (measurement date)',
	'Verhalten und Logik': 'Behaviour and logic',
	'Semantik und Verhalten in 50 von 97 Bausteinen, darunter die sortierbare Tabelle':
		'semantics and behaviour in 50 of 97 building blocks, including the sortable table',
	'Gestaltung, Layout, Hochkontrastmodus': 'Styling, layout, high-contrast mode',
	'Theme mit komplettem Layout, Hochkontrastmodus in jeder Komponente': 'theme with complete layout, high-contrast mode in every component',
	'nichts — das Design System baut und prüft es selbst': 'nothing — the design system builds and tests it itself',
	'Anzeige-Bausteine (Alert, Badge, Card und 12 weitere)': 'Display blocks (alert, badge, card and 12 more)',
	keine: 'none',
	Übersetzungen: 'Translations',
	'integriert, erweiterbar': 'built in, extensible',
	'über 30 Sprachen': 'more than 30 languages',
	Frameworks: 'Frameworks',
	'Angular, Vue, React, reines HTML (Web Components)': 'Angular, Vue, React, plain HTML (web components)',
	React: 'React',
	'Angular, Vue, React, reines HTML (Web Components, Lit)': 'Angular, Vue, React, plain HTML (web components, Lit)',
	'Stärken und Schwächen von KoliBri': 'Strengths and weaknesses of KoliBri',
	'Das spricht für KoliBri': 'What speaks for KoliBri',
	'Datumswahl mit Markierungen, gesperrten Wochenenden und Grenzen': 'Date picking with markers, blocked weekends and bounds',
	'React Aria: Logik fertig (Fokusführung, Sprachen, Grenzen). Hürden: Tastatur-Handler am Raster werden gefiltert — Pos1 und Ende mussten außerhalb abgefangen werden; Beschreibungen an Zellen ebenfalls, die Markierungserklärung braucht einen Umweg. 205 Zeilen.':
		'React Aria: logic ready-made (focus navigation, languages, bounds). Hurdles: keyboard handlers on the grid are filtered — Home and End had to be intercepted outside; descriptions on cells too, the marker explanation needs a detour. 205 lines.',
	'Lion: Kalender fertig inklusive deutscher Texte. Hürden: alles, was lion-calendar nicht vorsieht — Markierungen, Auswahl am Gitter, volle Tagesnamen — erfordert Nachbearbeitung im Schatten-DOM nach jedem Rendern. 195 Zeilen.':
		'Lion: calendar ready-made including German texts. Hurdles: everything lion-calendar does not anticipate — markers, selection on the grid, full day names — requires post-processing in the shadow DOM after every render. 195 lines.',
	'Ark UI: Kalender fast fertig. Hürden: Kalenderdaten statt JavaScript-Datum (ohne die stürzt die Komponente ab), der Inhaltsbereich trägt die application-Rolle und braucht das Content-Element für die Fokusfalle, der Dokument-Fokus muss nach Pos1 und Ende manuell gesetzt werden. 228 Zeilen.':
		'Ark UI: calendar nearly ready-made. Hurdles: calendar dates instead of JavaScript dates (without them the component crashes), the content area carries the application role and needs the content element for the focus trap, the document focus must be set manually after Home and End. 228 lines.',
	'Modaler Dialog mit Fokusfalle und Escape': 'Modal dialog with focus trap and Escape',
	'KoliBri: fertig; der Baustein kommt mit 0 eigenen Zeilen aus.': 'KoliBri: finished; the block comes with 0 own lines.',
	'React Aria: Fokusführung fertig; der mitgelieferte Auslöser passte nicht in die Prüfseite und wurde umgangen. 37 Zeilen.':
		'React Aria: focus management ready-made; the shipped trigger did not fit the sample page and was bypassed. 37 lines.',
	'Ark UI: die Fokusfalle greift erst mit dem Content-Element; ohne es verliert der Dialog den Fokus nach draußen. 46 Zeilen.':
		'Ark UI: the focus trap only engages with the content element; without it the dialog loses focus to the outside. 46 lines.',
	'Base UI: Portal, Viewport und Backdrop sind selbst zu kombinieren — ohne sie fehlt die Positionierung. 48 Zeilen.':
		'Base UI: portal, viewport and backdrop must be combined yourself — without them the positioning is missing. 48 lines.',
	'Sortierbare Tabelle mit drei Sortierzuständen': 'Sortable table with three sort states',
	'Lion: keine Tabelle — kompletter Eigenbau mit aria-sort und Sortier-Ereignis. 131 Zeilen.':
		'Lion: no table — complete self-build with aria-sort and a sort event. 131 lines.',
	'Ark UI: keine Tabelle — Eigenbau. 132 Zeilen.': 'Ark UI: no table — self-build. 132 lines.',
	'Pflichtfeld mit Fehlermeldung als Alert': 'Required field with error message as an alert',
	'Lion: Validierung fertig; die Verkettung läuft über die eigene API (addToAriaDescribedBy), die Meldung liegt im Licht-DOM. 88 Zeilen.':
		'Lion: validation ready-made; the association runs through its own API (addToAriaDescribedBy), the message lives in the light DOM. 88 lines.',
	'Ark UI: Field.ErrorText muss explizit die alert-Rolle bekommen. 78 Zeilen.': 'Ark UI: Field.ErrorText must be given the alert role explicitly. 78 lines.',
	'Base UI: Description wird automatisch verknüpft, die Fehlermeldung über match — hier ist die Integration am glattesten. 78 Zeilen.':
		'Base UI: Description is associated automatically, the error via match — the smoothest integration here. 78 lines.',
	'Das spricht gegen KoliBri': 'What speaks against KoliBri',
	'Die Prüfstände selber ansehen': 'See the test pages yourself',
	'Starten (im Experiment-Ordner):': 'To start (in the experiment folder):',
	'Danach stehen die Seiten unter http://localhost:4319 bereit (zum Beispiel /stichprobe/alle-fink.html).':
		'The pages are then served at http://localhost:4319 (for example /stichprobe/alle-fink.html).',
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
	'Die Seite der KoliBri-Variante zeigt die Fink-Komponenten, deshalb heißen die Dateien alle-fink.html und stichprobe/<komponente>-fink.html.':
		'The page of the KoliBri variant shows the Fink components, which is why the files are named alle-fink.html and stichprobe/<component>-fink.html.',
	'bestanden (3/3)': 'passed (3/3)',
	Abweichung: 'Deviation',
	schwankend: 'fluctuating',
	fehlgeschlagen: 'failed',
	'Baustein fehlt': 'Block missing',
	Prüfstandsgrenze: 'Test-rig limit',
	'Base UI liefert keinen Kalender: Die 14 Kalender-Prüfungen laufen für diese Basis nicht (Baustein fehlt), sie zählen weder als bestanden noch als Fehler.':
		'Base UI ships no calendar: the 14 calendar checks do not run for this base (block missing); they count neither as passed nor as failures.',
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
	Seite: 'Page',
	Komponenten: 'Components',
	'KoliBri (echt gezählt)': 'KoliBri (actually counted)',
	'Zusammengesetzte Eingaben (10)': 'Composite inputs (10)',
	'Datumswahl (2)': 'Date picking (2)',
	KoliBri: 'KoliBri',
	'KoliBri 4.7.0-rc.1': 'KoliBri 4.7.0-rc.1',
	Summe: 'Total',
	'Das verbreitete Kostenmodell, Headless spare je Baustein 15 bis 60 % gegenüber dem Eigenbau, ließ sich in der Stichprobe nicht bestätigen: Bei vier von fünf Bausteinen liegt der Nachbau-Aufwand auf Fink-Niveau oder darüber. Beträge aus solchen Modellen sind Obergrenzen, keine belegten Ersparnisse.':
		'The widespread cost model, headless saving 15 to 60 % per building block compared to building it yourself, could not be confirmed in the sample: for four of the five blocks the rebuild effort sits at or above the Fink level. Figures from such models are upper bounds, not proven savings.',
	'Grenzen des Experiments': 'Limits of the experiment',
	'Fünf von 97 Fink-Komponenten, je Art einer. Komplexe Nachbarn wie Baum, Combobox oder Datumsfeld mit Eingabe vertreten ihre Art noch dünn.':
		'Five of 97 Fink components, one per kind. Complex neighbours such as tree, combobox or date input represent their kind thinly.',
	'Der Vergleich misst vier Headless-Basen; Radix, Reka UI, Ariakit, Headless UI und Angular CDK sind als Kandidaten geprüft, aber nicht gemessen.':
		'The comparison measures four headless bases; Radix, Reka UI, Ariakit, Headless UI and Angular CDK were examined as candidates but not measured.',
	'Aufwand nur als Codezeilen, nicht als Arbeitszeit. Alle Varianten sind KI-gestützt entstanden, die Nachbauten mit Fink als Vorlage.':
		'Effort measured only in lines of code, not working time. All variants were created with AI assistance, the rebuilds using Fink as the template.',
	'Nur Chromium; keine Prüfung von Hand mit Screenreadern.': 'Chromium only; no manual testing with screen readers.',
	'Pflege, Updates und BITV-Prüfungen über Jahre sind nicht erfasst.': 'Maintenance, updates and BITV audits over years are not covered.',
	Art: 'Kind',
	'Das Wichtigste zuerst': 'What matters first',
	'Schritt 1 · Aufwand: eigener Code je Baustein': 'Step 1 · Effort: own code per building block',
	'Schritt 2 · Prüfungen (drei Läufe ohne Wiederholungen)': 'Step 2 · Checks (three runs without retries)',
	'Schritt 3 · Auslieferung: was die Seite lädt': 'Step 3 · Delivery: what the page loads',
	'Schritt 4 · Hochrechnung auf die Gesamtbibliothek (97 Komponenten)': 'Step 4 · Extrapolation to the whole library (97 components)',
	'Schritt 7 · Tiefenblick: vier Features auf allen Basen': 'Step 7 · Closer look: four features on all bases',
	Gesamtfazit: 'Overall verdict',
	'(Tabelle)': '(table)',
	Basis: 'Base',
	und: 'and',
	'Brauchen die anderen weniger Code als der KoliBri-Weg?': 'Do the others need less code than the KoliBri path?',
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
	' Offen heißt vor allem: Gestaltete Anzeige-, Status- und Layout-Bausteine (37 Komponenten) liefert keine Headless-Basis — Alert, Badge, Card & Co. müssten dort selbst gebaut werden; für einige der 15 übernommenen (Meter, Fortschritt, Avatar, Toolbar) gibt es ungestaltetes Verhalten.':
		' Open mainly means: no headless base supplies styled display, status and layout building blocks (37 components) — Alert, Badge, Card and the like would have to be built there; for some of the 15 adopted ones (meter, progress, avatar, toolbar) unstyled behaviour exists.',
	' Zeilen; über alle Modelle': ' lines; across all models',
	', dazu 14 Kalender-Prüfungen ohne Baustein bei Base UI). Weil die Vorgabe KoliBris eigenes Verhalten ist, ist das kein Vorsprung für KoliBri.':
		", plus 14 calendar checks without a building block on Base UI). Because the specification is KoliBri's own behaviour, this is no lead for KoliBri.",
	'15 von 15, gestaltet': '15 of 15, styled',
	'16 Sprachen, vom Träger gepflegt': '16 languages, maintained by the owner',
	Adressat: 'Addressee',
	'Alle Bausteine': 'All building blocks',
	'Anzeige, Status und Layout (37)': 'Display, status and layout (37)',
	'Anzeige-Schicht': 'Display layer',
	'Auch an der geprüften Basis gab es Fehler: Vor 4.6.0 ersetzte eine gesetzte Übersetzung sämtliche Standardtexte, sodass Rohschlüssel wie kol-close sichtbar wurden (#11602).':
		'The audited base had defects too: before 4.6.0 a configured translation replaced all default texts, so raw keys such as kol-close became visible (#11602).',
	Aufräumen: 'Clean-up',
	'Automatisierbar ist nur ein Teil der WCAG-Kriterien. Ob ein Screenreader einen Baustein verständlich vorliest, ob die Bedienung mit Braillezeile oder Sprachsteuerung gelingt, erfasst der Prüfstand nicht; es gibt keine Prüfung mit Menschen, und alle Läufe laufen nur in Chromium. „Bestanden“ heißt darum genau dies: Dieser Prüfstand hat in drei Läufen nichts gefunden. Es ist kein Zertifikat. Für KoliBri steht daneben ein laufendes BITV-orientiertes Prüfverfahren des Trägers; React Aria gibt an, seine Komponenten mit Screenreadern zu testen. Beides ersetzt nicht die Prüfung der konkreten Anwendung.':
		'Only part of the WCAG criteria can be automated. Whether a screen reader reads a building block understandably, or whether operation with a braille display or voice control works, is not captured by the test rig; there is no testing with people, and all runs use Chromium only. “Passed” therefore means exactly this: this test rig found nothing in three runs. It is not a certificate. For KoliBri there is additionally an ongoing BITV-oriented audit by the owner; React Aria states that it tests its components with screen readers. Neither replaces testing the concrete application.',
	'Avatar und Fortschritt; ungestaltet': 'Avatar and progress; unstyled',
	'Avatar, Meter, Fortschritt, Toolbar; ungestaltet': 'Avatar, meter, progress, toolbar; unstyled',
	'Bedien-Bausteine aufnehmen, die Ark UI fertig mitbringt: Tag-Eingabe, Einmalcode, Segment-Auswahl, Splitter, Stepper, Tour, Bewertung, Karussell.':
		'Add the controls Ark UI ships ready-made: tag input, one-time code, segmented control, splitter, stepper, tour, rating, carousel.',
	'Beleg und Wirkung': 'Evidence and effect',
	'Breites Set für React, Vue, Solid oder Svelte: Ark UI. Tour, Splitter, PIN- und Tag-Eingabe inklusive, keine Tabelle.':
		'Broad set for React, Vue, Solid or Svelte: Ark UI. Tour, splitter, PIN and tag input included, no table.',
	'Code: Der KoliBri-Weg braucht für alle 97 Fink-Komponenten': 'Code: the KoliBri route needs, for all 97 Fink components,',
	'Das Muster über alle vier Features: Die Logik ist bei React Aria, Lion und Ark UI oft fertig — die Mühe steckt in den Rändern (Rollen, Verkettung, Fokusführung) und in der Gestaltung, und genau die liefert KoliBri in jeder Komponente mit. Ein Teil dieser Ränder ist allerdings Vorgabe von KoliBri (etwa die alarmierende Rolle), nicht Pflicht der WCAG.':
		"The pattern across all four features: the logic is often ready-made in React Aria, Lion and Ark UI — the effort lies in the edges (roles, linking, focus management) and in the styling, and that is exactly what KoliBri supplies in every component. Part of these edges, however, is KoliBri's specification (such as the alerting role), not a WCAG requirement.",
	'Datumswahl als Kernbaustein: Kalender-Raster mit Markierungen, Sperrtagen und Grenzen in kol-input-date.':
		'Date picking as a core building block: calendar grid with markers, blocked days and bounds in kol-input-date.',
	'Die Vorgabe ist KoliBris Verhalten; die Prüfungen belegen Gleichstand, keinen Vorsprung. Unabhängig von KoliBri sind nur axe-core, Reflow und Konsolenfehler.':
		"The specification is KoliBri's behaviour; the checks prove parity, not a lead. Only axe-core, reflow and console errors are independent of KoliBri.",
	'Ein React-Team mit Schwerpunkt Datum und Tabellen und eigenem Design-Team: React Aria. Die tiefste Logik; Gestaltung und alle Anzeige-Bausteine entstehen in Eigenregie.':
		'A React team focused on dates and tables with its own design team: React Aria. The deepest logic; styling and all display building blocks are built in-house.',
	'Einzelne Komponente': 'Single component',
	'Erwartetes Bild:': 'Expected picture:',
	'Festes DOM: Die innere Struktur der Komponenten ist nicht austauschbar. Seit Version 4 entschärfen Theme-Varianten das bekannteste Symptom, Eingriffe ins Innere einer kol-Komponente gehen weiterhin nicht.':
		'Fixed DOM: the inner structure of the components cannot be replaced. Since version 4 theme variants defuse the best-known symptom; changes inside a kol component are still not possible.',
	Fink: 'Fink',
	'Formulare, Kalender und Datumswahl, Overlays, Combobox, Datei-Upload': 'Forms, calendar and date picking, overlays, combobox, file upload',
	'Gemeinde (GitHub-Sterne)': 'Community (GitHub stars)',
	'Gesamt (Modell A)': 'Total (model A)',
	'Gestaltete Anzeige-Bausteine: Alert, Badge, Card und 12 weitere sind einfach da. Headless-Basen liefern für höchstens vier davon ungestaltetes Verhalten.':
		'Styled display building blocks: Alert, Badge, Card and 12 more are simply there. Headless bases provide unstyled behaviour for at most four of them.',
	'Grundbausteine samt Combobox und Einmalcode-Feld, keine Datumswahl, keine Tabelle':
		'Basic building blocks including combobox and one-time code field, no date picking, no table',
	Hebel: 'Lever',
	'Heute ist „geprüft“ ein laufendes Verfahren, kein Nachweis je Komponente; React Aria dokumentiert Tests mit Screenreadern.':
		'Today “audited” is an ongoing procedure, not a per-component proof; React Aria documents screen reader tests.',
	'Icon und Fortschritt; ungestaltet': 'Icon and progress; unstyled',
	Idee: 'Idea',
	'Idee: Fokus- und Tastaturmuster (Fokusfalle, Roving Tabindex) als exportierte Helfer.':
		'Idea: focus and keyboard patterns (focus trap, roving tabindex) as exported helpers.',
	Import: 'Import',
	'Ist KoliBri die bessere Basis für Fink?': 'Is KoliBri the better base for Fink?',
	'Jede Basis besteht jede laufende Prüfung in allen drei Läufen; zusammen': 'Every base passes every running check in all three runs; together',
	'KoliBri: fertig (table-stateful), 0 eigene Zeilen — mit Blättern, Auswahl und Spalteneinstellungen, die der Nachbau nicht abbildet.':
		'KoliBri: ready-made (table-stateful), 0 own lines — with paging, selection and column settings that the rebuild does not reproduce.',
	'KoliBri: fertig, 0 eigene Zeilen.': 'KoliBri: ready-made, 0 own lines.',
	'KoliBris 53 von 53 belegen keinen Vorsprung: Die Vorgabe ist KoliBris eigenes Verhalten. Belegt ist, dass die Headless-Basen dieses Verhalten vollständig erreichen.':
		"KoliBri's 53 of 53 prove no lead: the specification is KoliBri's own behaviour. What is proven is that the headless bases fully reach this behaviour.",
	'Leere Seite (Grundlast)': 'Empty page (baseline)',
	'Lion: Overlay-System fertig; der Dialog trägt seine Rolle am Host-Element (axe-Befund aria-allowed-role, im Nachbau behoben) und schließt über die Eigenschaft opened, nicht über eine Methode. 50 Zeilen.':
		'Lion: overlay system ready-made; the dialog carries its role on the host element (axe finding aria-allowed-role, fixed in the rebuild) and closes via the opened property, not a method. 50 lines.',
	'Mehr geladen, KoliBri mit einem Theme': 'Loaded on top, KoliBri with one theme',
	'Mehraufwand Headless (Zeilen)': 'Additional headless effort (lines)',
	'Mehraufwand der Headless-Basen: Modell A': 'Additional effort of the headless bases: model A',
	'Mehrere Frameworks, BITV-Pflicht, breites gestaltetes Set: KoliBri. Es ist die einzige Basis im Vergleich, die Gestaltung, Hochkontrastmodus und Anzeige-Bausteine für alle vier Framework-Welten mitliefert.':
		'Several frameworks, BITV obligation, broad styled set: KoliBri. It is the only base in the comparison that ships styling, high-contrast mode and display building blocks for all four framework worlds.',
	'Modell A (Bericht)': 'Model A (report)',
	'Modell B (einheitlich)': 'Model B (uniform)',
	'Modell C (Headless-freundlich)': 'Model C (headless-friendly)',
	'Nicht gemessen.': 'Not measured.',
	'Offen benannt:': 'Stated openly:',
	Prio: 'Priority',
	Prozess: 'Process',
	'Prüfnachweis: Das BITV-orientierte Verfahren läuft, ein veröffentlichter Nachweis je Komponente fehlt; React Aria dokumentiert Screenreader-Tests je Komponente.':
		'Audit evidence: the BITV-oriented procedure is running, a published per-component proof is missing; React Aria documents screen reader tests per component.',
	'Prüfnachweise veröffentlichen: Screenreader-Matrix je Komponente und Abschluss des BITV-orientierten Verfahrens.':
		'Publish audit evidence: a screen reader matrix per component and completion of the BITV-oriented procedure.',
	'Prüfungen ohne Baustein.': 'checks without a building block.',
	'React Aria: Sortierlogik fertig; die Tabelle ist ein Raster mit einem Tab-Stopp, die Kopfzellen werden mit Pfeiltasten erreicht. Alle neun Prüfungen bestehen, auch die Fokusanzeige im Hochkontrastmodus. 102 Zeilen.':
		'React Aria: sorting logic ready-made; the table is a grid with one tab stop, the header cells are reached with arrow keys. All nine checks pass, including the focus indicator in high-contrast mode. 102 lines.',
	'React Aria: Validierung fertig; FieldError verkettet die Meldung, filtert aber die Rolle heraus — weil die Vorgabe eine alarmierende Meldung verlangt, ist sie ein eigenes alert-Element. 86 Zeilen.':
		'React Aria: validation ready-made; FieldError links the message but filters out the role — because the specification demands an alerting message, it is a separate alert element. 86 lines.',
	'React, Vue, Solid, Svelte': 'React, Vue, Solid, Svelte',
	'Schmaleres Set bei zusammengesetzten Eingaben: Ark UI bringt Tag-Eingabe, Einmalcode, Datei-Upload, Segment-Auswahl, Splitter, Stepper, Tour und Karussell fertig mit; auf KoliBri sind das Fink-Eigenbauten.':
		'Narrower set for composite inputs: Ark UI ships tag input, one-time code, file upload, segmented control, splitter, stepper, tour and carousel ready-made; on KoliBri these are Fink in-house builds.',
	'Schritt 5 · Gesamtbild: eigener Code in drei Modellen': 'Step 5 · Overall picture: own code in three models',
	'Sensitivität: drei Modelle': 'Sensitivity: three models',
	'So ist die Tabelle zu lesen: Die Spalten messen Verschiedenes. Die KoliBri-Spalte zählt nur Finks eigenen Code — die 1:1-Bausteine kommen von KoliBri und kosten 0. Die Headless-Spalten rechnen den Nachbau aller Komponenten der Art hoch, denn dort liefert die Basis nichts vor. Beispiel „Überlagerungen“: KoliBris 806 Zeilen sind die vier eigenen Komponenten (Consent-Banner, Menü, Popconfirm, Tour); React Aria 333 Zeilen sind der Dialog-Nachbau mal 9. Damit kosten auf der Headless-Seite auch Tour und Menü nur so viel wie ein Dialog — genau diesen Einwand prüft Schritt 5 mit drei Modellen.':
		"How to read the table: the columns measure different things. The KoliBri column counts only Fink's own code — the 1:1 building blocks come from KoliBri and cost 0. The headless columns extrapolate the rebuild of all components of the kind, because there the base supplies nothing up front. Example “overlays”: KoliBri's 806 lines are the four own components (consent banner, menu, popconfirm, tour); React Aria's 333 lines are the dialog rebuild times 9. On the headless side tour and menu thus cost only as much as a dialog — exactly this objection is tested by step 5 with three models.",
	Status: 'Status',
	'Theme-Stile je Komponente nachladen statt das ganze Theme beim Registrieren.': 'Load theme styles per component instead of the whole theme at registration.',
	'Theme-Varianten statt Laufzeitfarben: Badge-Varianten lassen sich seit Version 4 über _variant und Theme-Klassen anlegen (rund 20 pro Theme).':
		'Theme variants instead of runtime colours: badge variants can be created via _variant and theme classes since version 4 (around 20 per theme).',
	Variante: 'Variant',
	'Verhalten für Meter, Fortschritt, Toolbar, Überschrift; ungestaltet': 'Behaviour for meter, progress, toolbar, heading; unstyled',
	'Verhalten: Gleichstand — alle Basen bestehen die Prüfungen stabil': 'Behaviour: parity — all bases pass the checks stably',
	Verhaltensarten: 'Behaviour kinds',
	'Vier Framework-Welten mit einem gestalteten Set: Web Components laufen in Angular, Vue, React und reinem HTML. Lion ist ebenfalls framework-übergreifend (ohne Gestaltung), Ark UI deckt React, Vue, Solid und Svelte ab (ohne Angular); React Aria und Base UI binden an React.':
		'Four framework worlds with one styled set: web components run in Angular, Vue, React and plain HTML. Lion is cross-framework too (without styling), Ark UI covers React, Vue, Solid and Svelte (without Angular); React Aria and Base UI are tied to React.',
	'Was ein einzelner Import aus dem React-Adapter lädt': 'What a single import from the React adapter loads',
	'Web Components mit Formular-Fokus und kleiner Lade-Größe: Lion. Robust in allen Frameworks, schmaler im Set.':
		'Web components with a forms focus and small load size: Lion. Robust in all frameworks, narrower in its set.',
	'Zeilen weniger eigenen Code als jede Headless-Basis — robust in drei Rechenmodellen, der Betrag hängt am Modell. Der Grund ist nicht bessere Logik, sondern dass KoliBri Gestaltung, Hochkontrastmodus, Rollen und Verkettung in 50 Bausteinen mitbringt.':
		'fewer lines of own code than any headless base — robust in three calculation models, the amount depends on the model. The reason is not better logic, but that KoliBri ships styling, high-contrast mode, roles and linking in 50 building blocks.',
	'Zentral behoben, überall angekommen: Korrekturen an Semantik und Übersetzungen ziehen in alle Komponenten und in jedes darauf gebaute System — zum Beispiel #11602 in 4.6.0, als eine gesetzte Übersetzung sämtliche Standardtexte ersetzte.':
		'Fixed centrally, arrives everywhere: corrections to semantics and translations flow into all components and into every system built on top — for example #11602 in 4.6.0, when a configured translation replaced all default texts.',
	'breit, zum Beispiel Datum, Tag-Eingabe, Datei-Upload, Tour, Splitter, PIN-Eingabe, Karussell':
		'broad, e.g. date, tag input, file upload, tour, splitter, PIN input, carousel',
	'davon 1:1 von KoliBri': 'of which 1:1 from KoliBri',
	'englische Standardtexte, je Komponente überschreibbar': 'English default texts, overridable per component',
	'gemessen (Zeilen)': 'measured (lines)',
	'kol-input-file mit Drop-Zone und Dateiliste.': 'kol-input-file with drop zone and file list.',
	'mit Overrides': 'with overrides',
	'nicht enthalten, Texte über Eigenschaften': 'not included, texts via properties',
	'tief, zum Beispiel Datum mit Zeitzonen, Tabelle, Drag & Drop, Virtualisierung': 'deep, e.g. date with time zones, table, drag & drop, virtualisation',
	'Öffentlicher Träger (ITZBund), EUPL-Lizenz, laufendes BITV-orientiertes Prüfverfahren.':
		'Public owner (ITZBund), EUPL licence, ongoing BITV-oriented audit procedure.',
	'Ökosystem stärken: Beispiele, Starter, Rezepte, Sichtbarkeit.': 'Strengthen the ecosystem: examples, starters, recipes, visibility.',
	'Schritt 6 · Pflegeanteil: wer die eigenen Zeilen dauerhaft verantwortet': 'Step 6 · Maintenance share: who owns the custom lines for good',
	'Zeilen zählen misst nur den Bau. Jede eigene Zeile bleibt danach bei Fink: Sie muss dauerhaft gepflegt, bei jedem Update der Basis erneut geprüft, bei Fehlern selbst behoben und gegenüber den Nutzenden verantwortet werden — für Richtigkeit und für Barrierefreiheit. Dieser Pflegeanteil endet nicht mit der Auslieferung, und er wächst mit jedem eigenen Baustein.':
		'Counting lines measures only the build. Every custom line then stays with Fink: it has to be maintained for good, checked again with every update of the base, fixed in-house when it breaks and answered for towards the users — for correctness and for accessibility. This maintenance share does not end with the release, and it grows with every custom building block.',
	'Dauerhafte Aufgabe': 'Ongoing task',
	'KoliBri-Weg': 'KoliBri route',
	'Headless-Weg (jede Basis)': 'Headless route (each base)',
	'Bausteine, die Fink selbst baut, pflegt und verantwortet': 'Building blocks Fink builds, maintains and owns itself',
	'{{anteil}} von {{alle}}': '{{anteil}} of {{alle}}',
	'Eigener Code, dauerhaft zu pflegen (Modelle A bis C)': 'Custom code to maintain for good (models A to C)',
	'{{zeilen}} Zeilen ({{mitOverrides}} mit Overrides)': '{{zeilen}} lines ({{mitOverrides}} with overrides)',
	'{{min}} bis {{max}} Zeilen': '{{min}} to {{max}} lines',
	'Gestaltung und Hochkontrastmodus prüfen': 'Checking styling and high-contrast mode',
	'vollständig eigen, in jedem Baustein': 'entirely in-house, in every building block',
	'Barrierefreiheit (BITV) verantworten': 'Answering for accessibility (BITV)',
	'für die eigenen Bausteine; die übernommenen im Prüfverfahren des Trägers (läuft, Nachweis je Komponente steht aus)':
		'for its own building blocks; the adopted ones are in the maintainer’s audit process (ongoing, per-component evidence pending)',
	'für alle Bausteine': 'for all building blocks',
	'Brüche der Basis nachziehen': 'Following breaking changes of the base',
	'ja — dazu die eigene Gestaltungsschicht, wenn sich Struktur oder Zustände der Basis ändern':
		'yes — plus its own styling layer whenever the base’s structure or states change',
	'Alle Zeilen ohne Tests: Gezählt sind nur die Quellen der Bausteine (Logik, Gestaltung, Helfer und deutsche Texte), ohne Leerzeilen und Kommentare. Die Headless-Bibliotheken pflegen ihr Verhalten selbst; was dort fehlt, ist die Schicht darüber, und die trägt Fink. Ein Pflegeaufwand in Personentagen ist nicht gemessen: Er hängt an Team, Prüftiefe und Update-Takt.':
		'All lines without tests: only the sources of the building blocks are counted (logic, styling, helpers and German texts), without blank lines and comments. The headless libraries maintain their own behaviour; what is missing there is the layer on top, and Fink carries it. A maintenance effort in person-days is not measured: it depends on the team, the depth of testing and the update cadence.',
	'Was KI daran ändert — und was nicht': 'What AI changes about this — and what it does not',
	'Bauen ist billig geworden: Alle Nachbauten dieses Experiments sind KI-gestützt entstanden, mit Fink als Vorlage. Zeilen zu schreiben ist kein Engpass mehr — der Zeilenvergleich unterschätzt deshalb eher, was den Unterschied ausmacht.':
		'Building has become cheap: all rebuilds in this experiment were made with AI support, using Fink as the template. Writing lines is no longer the bottleneck — so the line comparison rather understates what makes the difference.',
	'Gewissheit entsteht dadurch nicht: Die Nachbauten haben bestanden, weil es eine geprüfte Vorlage gab, gegen die gemessen wurde. Ohne Vorlage muss ein Mensch festlegen, was richtig ist — fachlich, sprachlich und in der Bedienung.':
		'That does not create certainty: the rebuilds passed because there was a tested template to measure them against. Without a template, a person has to decide what is correct — in substance, in wording and in interaction.',
	'Automatische Prüfungen decken nur einen Teil ab: axe-core und Verhaltenstests finden technische Fehler. Ob ein Screenreader einen Ablauf verständlich ansagt, ob Fokus und Texte im echten Einsatz tragen, prüft ein Mensch — bei einer BITV-Prüfung gehören diese Prüfschritte dazu.':
		'Automated checks cover only part of it: axe-core and behaviour tests find technical faults. Whether a screen reader announces a flow understandably, and whether focus and texts hold up in real use, is checked by a person — these steps are part of a BITV audit.',
	'Verantwortung lässt sich nicht abgeben: Für Barrierefreiheit, Sicherheit und Fehlerbehebung steht das Team gerade, das den Code ausliefert — egal, wer oder was ihn geschrieben hat.':
		'Responsibility cannot be handed off: the team that ships the code answers for accessibility, security and fixes — no matter who or what wrote it.',
	'Wie viel Mensch einzuplanen ist:': 'How much human work to plan for:',
	'Der menschliche Anteil hängt nicht an den getippten Zeilen, sondern an den Bausteinen, die jemand fachlich vorgeben, durchsehen, mit Hilfsmitteln prüfen und freigeben muss — einmal beim Bau und wieder bei jedem Update der Basis. Auf dem KoliBri-Weg sind das {{eigen}} Bausteine, auf jeder Headless-Basis {{alle}} — rund doppelt so viele. Freiheit bei DOM und Gestaltung ist auf den Headless-Basen echt; bezahlt wird sie mit dieser dauerhaften Verantwortung, nicht nur mit dem Schreiben.':
		'The human share does not depend on the lines typed, but on the building blocks someone has to specify, review, test with assistive technology and approve — once when building and again with every update of the base. On the KoliBri route that is {{eigen}} building blocks, on every headless base {{alle}} — roughly twice as many. The freedom over DOM and styling on the headless bases is real; it is paid for with this lasting responsibility, not just with the writing.',
	'Pflege: Jede eigene Zeile bleibt bei Fink — gepflegt, bei jedem Update geprüft, verantwortet. Auf KoliBri trägt Fink {{eigen}} von {{alle}} Bausteinen selbst, auf jeder Headless-Basis alle. KI macht das Schreiben billig, die Prüfung durch Menschen und die Verantwortung nicht.':
		'Maintenance: every custom line stays with Fink — maintained, checked with every update, owned. On KoliBri, Fink carries {{eigen}} of {{alle}} building blocks itself, on every headless base all of them. AI makes writing cheap, but not the human review or the responsibility.',
	'Weniger dauerhafte Verantwortung: Für 50 Bausteine pflegt KoliBri Code, Gestaltung und Barrierefreiheit. Fink pflegt und verantwortet {{eigen}} statt {{alle}} Bausteine (Schritt 6).':
		'Less lasting responsibility: for 50 building blocks, KoliBri maintains code, styling and accessibility. Fink maintains and owns {{eigen}} instead of {{alle}} building blocks (step 6).',
	'ja, für die übernommenen Bausteine': 'yes, for the adopted building blocks',
	'Fink 0.1.8 (React-Adapter)': 'Fink 0.1.8 (React adapter)',
	'KoliBri pur, React-Adapter': 'KoliBri alone, React adapter',
	'KoliBri pur, Web Components': 'KoliBri alone, web components',
	'Die Fink-Schicht über KoliBri verschlanken: Tokens und Icon-Schriften nur laden, wenn sie gebraucht werden, Theme-Verwaltung und React-Adapter prüfen.':
		'Slim down the Fink layer on top of KoliBri: load tokens and icon fonts only when needed, review theme management and the React adapter.',
	'Fink lädt {{leer}} KB mehr als KoliBri pur mit demselben Adapter (volle Seite: {{alle}} KB). Die größten Posten der leeren Seite: das Stylesheet mit Tokens und Icon-Schriften (28 KB, bei KoliBri pur 1 KB) und die Theme-Verwaltung (23 KB).':
		'Fink loads {{leer}} KB more than KoliBri alone with the same adapter (full page: {{alle}} KB). The largest items on the empty page: the stylesheet with tokens and icon fonts (28 KB, 1 KB for KoliBri alone) and theme management (23 KB).',
	gemessen: 'measured',
	'Das Default-Theme wiegt allein 86 KB gzip und lädt vollständig mit der leeren Seite — zwei Drittel der {{leer}} KB von KoliBri pur. Nachladen beschränkt das auf die genutzten Bausteine.':
		'The default theme alone weighs 86 KB gzip and loads in full with the empty page — two thirds of the {{leer}} KB of KoliBri alone. Loading on demand limits this to the building blocks in use.',
	'gemessen (Theme), Wirkung geschätzt': 'measured (theme), effect estimated',
	'Größter Eigenbaustein von Fink ({{fink}} Zeilen); React Aria, Lion und Ark UI liefern die Logik ({{min}} bis {{max}} Zeilen Nachbau).':
		"Fink's largest own building block ({{fink}} lines); React Aria, Lion and Ark UI ship the logic ({{min}} to {{max}} lines to rebuild).",
	'Finks zusammengesetzte Eingaben kosten {{zeilen}} eigene Zeilen in sechs Komponenten; die Issues #11658 bis #11662 sind offen.':
		"Fink's composite inputs cost {{zeilen}} lines of its own code in six components; issues #11658 to #11662 are open.",
	'Finks Datei-Upload legt 153 Zeilen Logik und 146 Zeilen CSS um fink-input-file (Fink 0.1.8).':
		"Fink's file upload wraps 153 lines of logic and 146 lines of CSS around fink-input-file (Fink 0.1.8).",
	'Farbübergänge im Default-Theme verkürzen und prefers-reduced-motion beachten.':
		'Shorten colour transitions in the default theme and respect prefers-reduced-motion.',
	'Das Theme blendet Hintergrund, Text und Rahmen gleichzeitig über 0,5 s. Nach einem Klick auf einen Sekundärbutton misst axe im Zwischenzustand 1,2:1; eingeschwungen ist der Kontrast einwandfrei.':
		'The theme fades background, text and border simultaneously over 0.5 s. After a click on a secondary button, axe measures 1.2:1 in the intermediate state; once settled, the contrast is fine.',
	'{{kolibri}} Sterne gegen {{min}} bis {{max}}.': '{{kolibri}} stars against {{min}} to {{max}}.',
	'Laufzeit-Farbauflösung (utils/resolve-color.ts, 53 Zeilen, genutzt von Chip, Avatar-Gruppe und Status) auf _variant umstellen.':
		'Switch runtime colour resolution (utils/resolve-color.ts, 53 lines, used by chip, avatar group and status) to _variant.',
	'Seit KoliBri 4 lassen sich Badge-Varianten über _variant und Theme-Klassen anlegen.':
		'Since KoliBri 4, badge variants can be created via _variant and theme classes.',
	'Welche Basis trägt ein Design System wie Fink? KoliBri wird gegen vier Headless-Bibliotheken gestellt — React Aria, Lion, Ark UI und Base UI, jede in ihrer neuesten Fassung. Fünf Komponenten aus fünf interaktiven Arten werden je Basis als Baustein mit denselben Eigenschaften nachgebaut, in denselben Fink-Tokens, mit demselben Prüfstand und drei Messläufen ohne Wiederholungen. Alle Zahlen stammen aus einem Messlauf vom {{stand}} mit Fink {{fink}}.':
		'Which base carries a design system like Fink? KoliBri is set against four headless libraries — React Aria, Lion, Ark UI and Base UI, each in its latest release. Five components from five interactive kinds are rebuilt per base as building blocks with the same properties, in the same Fink tokens, with the same test bench and three runs without retries. All figures come from one measurement run on {{stand}} with Fink {{fink}}.',
	'Lade-Größe: KoliBri ist schwerer. Volle Seite mit allen Bausteinen, KoliBri mit genau einem Theme als Web Components: {{kolibri}} gegen {{min}} bis {{max}} auf den Headless-Basen. Fink 0.1.8 lädt auf derselben Seite {{fink}}; {{schicht}} davon sind die Fink-Schicht über KoliBri, der Rest der React-Adapter-Weg.':
		'Load size: KoliBri is heavier. Full page with all building blocks, KoliBri with exactly one theme as web components: {{kolibri}} against {{min}} to {{max}} on the headless bases. Fink 0.1.8 loads {{fink}} on the same page; {{schicht}} of that is the Fink layer on top of KoliBri, the rest is the React adapter route.',
	'Tree-Shaking greift: Ein einzelner Import aus dem React-Adapter von Fink oder KoliBri lädt {{kb}} und {{klassen}} Komponentenklassen, nicht die ganze Bibliothek.':
		'Tree shaking works: a single import from the Fink or KoliBri React adapter loads {{kb}} and {{klassen}} component classes, not the whole library.',
	'Die Spielregeln: Die Vorgabe ist das Verhalten der Fink-Komponente. Alle Nachbauten übernehmen dieselben deutschen Texte und dieselbe Tastaturbedienung und stehen in den Fink-Tokens. Gezählt wird der Baustein (Logik, Gestaltung, interne Bedienwörter), nicht die anwendende Seite und keine Tests; der Code wird erst nach einheitlicher Formatierung gezählt, und der Fink-Code am selben Tag wie die geladenen Pakete ({{tag}}).':
		'The rules: the specification is the behaviour of the Fink component. All rebuilds adopt the same German texts and the same keyboard operation and use the Fink tokens. What counts is the building block (logic, styling, internal control words), not the consuming page and no tests; code is counted only after uniform formatting, and the Fink code at the same tag as the loaded packages ({{tag}}).',
	'Versionen:': 'Versions:',
	'Alle Basen laufen in ihrer neuesten Fassung vom {{stand}}: Fink 0.1.8, React Aria 1.23.0, Lion 0.28.0, Ark UI 5.40.1, Base UI 1.9.0 (Paket @base-ui/react), dazu React 19.3.1. Fink 0.1.8 ist gegen KoliBri 5.0.0-beta.5 veröffentlicht; im Experiment laufen alle KoliBri-Seiten einheitlich mit 5.0.0-beta.6, deren einzige Änderung eine CSS-Korrektur an der Auswahlliste ist (#11773). Fink registriert nur das eigene Theme; gemessen wird also mit genau einem Theme.':
		'All bases run in their latest release as of {{stand}}: Fink 0.1.8, React Aria 1.23.0, Lion 0.28.0, Ark UI 5.40.1, Base UI 1.9.0 (package @base-ui/react), plus React 19.3.1. Fink 0.1.8 is published against KoliBri 5.0.0-beta.5; in the experiment all KoliBri pages run uniformly on 5.0.0-beta.6, whose only change is a CSS fix to the listbox (#11773). Fink registers only its own theme, so measurements use exactly one theme.',
	'Die Vorgabe ist KoliBris Verhalten, also besteht KoliBri seine eigene Vorgabe zwangsläufig. Unabhängig von KoliBri sind nur axe-core, Reflow und Konsolenfehler. Die Nachbauten bilden nur den geprüften Ausschnitt nach — die Tabelle etwa ohne Blättern, Auswahl und Spalteneinstellungen —, was die Headless-Werte eher drückt. Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams; jede Aussage zugunsten von KoliBri ist deshalb an Rohdaten des Experiments belegt.':
		"The specification is KoliBri's behaviour, so KoliBri necessarily passes its own specification. Only axe-core, reflow and console errors are independent of KoliBri. The rebuilds cover only the tested slice — the table, for example, without paging, selection and column settings — which tends to lower the headless figures. Fink and this report come from the KoliBri team's orbit; every statement in KoliBri's favour is therefore backed by the experiment's raw data.",
	'Sterne: GitHub, Stand {{stand}} (KoliBri: public-ui/kolibri, React Aria: adobe/react-spectrum). Base UI 1.9.0 ist auf Kalender und Tabelle geprüft: Beides fehlt weiterhin. Weitere Headless-Bibliotheken (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) sind als Kandidaten geprüft, aber nicht gemessen; die Auswahl ist im Experiment dokumentiert (VARIANTEN-AUSWAHL.md).':
		'Stars: GitHub as of {{stand}} (KoliBri: public-ui/kolibri, React Aria: adobe/react-spectrum). Base UI 1.9.0 was checked for calendar and table: both are still missing. Further headless libraries (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) were considered as candidates but not measured; the selection is documented in the experiment (VARIANTEN-AUSWAHL.md).',
	'Genau das misst der Rest dieser Seite: Jede Spalte ist Fink auf dieser Basis — die KoliBri-Spalte ist die Realität (Fink 0.1.8), die anderen vier Spalten sind die Nachbauten mit denselben fünf Komponenten, derselben Vorgabe und denselben Prüfungen.':
		'That is exactly what the rest of this page measures: each column is Fink on that base — the KoliBri column is reality (Fink 0.1.8), the other four columns are the rebuilds with the same five components, the same specification and the same tests.',
	'Zeilen ohne Tests, ohne Leerzeilen und Kommentare, erst nach einheitlicher Formatierung gezählt. Die KoliBri-Spalte zählt bei den vier 1:1-Bausteinen 0 (die Basis liefert sie, registriert unter dem Fink-Präfix) und beim Kalender die eigenen Quellen samt deutscher Texte und des ganzen Helfers utils/shared.ts ({{kalender}}); die Hochrechnung verteilt den Helfer nach tatsächlichen Importen und zählt deshalb weniger. Ganz ohne Gestaltung ist die KoliBri-Spalte nicht: Fink legt {{overrides}} Zeilen Theme-Overrides über das Default-Theme von KoliBri ({{eintraege}} Theme-Einträge); sie stehen in Schritt 5. Tag-Eingabe und Datei-Upload sind eine zusätzliche Prüfseite, nur auf KoliBri, React Aria und Lion gebaut; die KoliBri-Spalte zählt dort Tag-Eingabe, Chip, Datei-Upload und die genutzten Helfer samt Texten. Kein Baustein: Base UI liefert keine Datumswahl; ein Nachbau wäre eine Neuentwicklung und kein Messwert.':
		"Lines without tests, blank lines and comments, counted only after uniform formatting. The KoliBri column counts 0 for the four 1:1 building blocks (the base ships them, registered under the Fink prefix) and, for the calendar, its own sources including German texts and the whole helper utils/shared.ts ({{kalender}}); the projection distributes the helper by actual imports and therefore counts less. The KoliBri column is not entirely free of styling: Fink puts {{overrides}} lines of theme overrides on top of KoliBri's default theme ({{eintraege}} theme entries); they appear in step 5. Tag input and file upload are an additional test page, built only on KoliBri, React Aria and Lion; there the KoliBri column counts tag input, chip, file upload and the helpers used, including texts. No building block: Base UI ships no date picker; a rebuild would be new development, not a measurement.",
	dazu: 'plus',
	'Übergänge: axe prüft den eingeschwungenen Zustand. Direkt nach einem Klick blendet KoliBris Default-Theme den Sekundärbutton 0,5 s lang über die Primärfarbe zurück; in diesem Zwischenzustand misst axe am Auslöser des Fink-Dialogs einen Kontrast von 1,2:1. Der Prüfstand wartet deshalb vor jeder axe-Prüfung 600 ms, für alle Basen gleich. Der Übergang steht als Hebel K5 im Optimierungsplan.':
		"Transitions: axe checks the settled state. Right after a click, KoliBri's default theme fades the secondary button back through the primary colour over 0.5 s; in this intermediate state axe measures a contrast of 1.2:1 on the Fink dialog's trigger. The test bench therefore waits 600 ms before every axe check, equally for all bases. The transition is listed as lever K5 in the optimisation plan.",
	'Gemessen wird die ganze Seite in Chromium, gzip, ohne Schriften. Fink 0.1.8 registriert nur das Fink-Theme und wird über seinen React-Adapter eingebunden. Daneben steht KoliBri pur als Referenz: KoliBri 5.0.0-beta.6 mit genau einem Theme (@public-ui/theme-default), denselben Tokens und derselben Methode, einmal mit KoliBris React-Adapter und einmal als reine Web Components, in einem eigenen Build ohne Fink.':
		"The whole page is measured in Chromium, gzip, without fonts. Fink 0.1.8 registers only the Fink theme and is included via its React adapter. KoliBri alone serves as a reference: KoliBri 5.0.0-beta.6 with exactly one theme (@public-ui/theme-default), the same tokens and the same method, once with KoliBri's React adapter and once as plain web components, in a separate build without Fink.",
	'Die Fink-Seiten laden zusätzlich Schriften (bis {{schriften}}). Alle React-Seiten — Fink, KoliBri mit Adapter, React Aria, Ark UI, Base UI — tragen die React-Laufzeit (rund 67 KB gzip), KoliBri als Web Components und Lion keine. Das Default-Theme von KoliBri wiegt allein 86 KB gzip, zwei Drittel der leeren Web-Components-Seite. Lions Bibliothek lädt erst mit dem ersten Baustein.':
		"The Fink pages also load fonts (up to {{schriften}}). All React pages — Fink, KoliBri with adapter, React Aria, Ark UI, Base UI — carry the React runtime (about 67 KB gzip); KoliBri as web components and Lion do not. KoliBri's default theme alone weighs 86 KB gzip, two thirds of the empty web-components page. Lion's library only loads with the first building block.",
	'Woher der Abstand kommt': 'Where the gap comes from',
	'KoliBri selbst: Als Web Components lädt die volle Seite {{kolibri}} gegen {{min}} bis {{max}} auf den Headless-Basen. Den größten Teil der Grundlast trägt das Theme.':
		'KoliBri itself: as web components, the full page loads {{kolibri}} against {{min}} to {{max}} on the headless bases. The theme accounts for most of the base load.',
	'Der React-Weg: KoliBri mit React-Adapter lädt {{aufschlag}} mehr als als Web Components — vor allem die React-Laufzeit, die die Headless-Basen für React ebenso tragen.':
		'The React route: KoliBri with the React adapter loads {{aufschlag}} more than as web components — mainly the React runtime, which the headless bases for React carry as well.',
	'Die Fink-Schicht: Fink 0.1.8 lädt {{leer}} (leer) und {{alle}} (volle Seite) mehr als KoliBri pur mit demselben Adapter — Fink-Theme mit Tokens und Overrides, Icon-Schriften, Theme-Verwaltung und Fink-Adapter.':
		'The Fink layer: Fink 0.1.8 loads {{leer}} (empty) and {{alle}} (full page) more than KoliBri alone with the same adapter — Fink theme with tokens and overrides, icon fonts, theme management and the Fink adapter.',
	'@public-ui/components und @fink-ui/components erklären Seiteneffekte nur für Loader, Einstiegsmodule und globales CSS. Der Bundler darf deshalb Komponentenmodule verwerfen, die eine Seite nicht nutzt. Die Probe baut jeweils nur einen Import und zählt, was statisch mitkommt:':
		'@public-ui/components and @fink-ui/components declare side effects only for the loader, entry modules and global CSS. The bundler may therefore drop component modules a page does not use. The probe builds a single import each time and counts what comes along statically:',
	'geladen (gzip)': 'loaded (gzip)',
	Komponentenklassen: 'Component classes',
	'Die Vue- und Angular-Adapter sind gleich gebaut, aber nicht gemessen.': 'The Vue and Angular adapters are built the same way but were not measured.',
	'Je Art der Mittelwert der Stichprobe (auf ganze Zeilen gerundet) mal die Zahl der Komponenten der Art. Die Spalte „KoliBri (echt gezählt)“ ist keine Schätzung: Jede der {{eigen}} eigenen Fink-Komponenten wurde einzeln gezählt (Tag {{tag}}, ohne Tests), gemeinsame Helfer und deutsche Texte nach tatsächlichen Importen verteilt — sie steht als Gegenprobe zu den Schätzungen der anderen Spalten. „≥“ heißt: Es gibt offene Posten — Arten, für die diese Basis keinen Messwert hat. Nichts wird auf 0 oder pauschal weitergerechnet, was nicht gemessen wurde.':
		"Per kind, the sample mean (rounded to whole lines) times the number of components of that kind. The column “KoliBri (actually counted)” is not an estimate: each of Fink's {{eigen}} own components was counted individually (tag {{tag}}, without tests), with shared helpers and German texts distributed by actual imports — it serves as a cross-check against the estimates in the other columns. “≥” means there are open items — kinds for which this base has no measurement. Nothing that was not measured is set to 0 or extrapolated across the board.",
	offen: 'open',
	'Die Hochrechnung lässt die größten Arten offen. Diese Rechnung vervollständigt sie: offene Zusammengesetzte Eingaben wie auf React Aria und Lion, offene Datumswahl wie der Eigenbau auf KoliBri, die 22 eigenen Anzeige-Bausteine wie auf KoliBri gezählt. Die Basis-Bibliothek selbst ist nicht eingerechnet. Modell A ist das Modell des Berichts: die 15 übernommenen Anzeige-Bausteine zum Mittel der eigenen ({{zeilen}} Zeilen).':
		"The projection leaves the largest kinds open. This calculation completes it: open composite inputs as on React Aria and Lion, an open date picker like the own build on KoliBri, the 22 own display building blocks counted as on KoliBri. The base library itself is not included. Model A is the report's model: the 15 adopted display building blocks at the mean of the own ones ({{zeilen}} lines).",
	'Modell A hat eine Schwäche: Es rechnet die eigenen Fink-Komponenten auf der Headless-Seite zum Preis eines einfachen Vertreters (Tour zum Preis eines Dialogs, Transfer-Liste zum Preis einer Tabelle). Modell B rechnet einheitlich — eigene Komponenten kosten auf jeder Basis so viel wie auf KoliBri. Modell C ist Headless-freundlich — die 15 übernommenen Anzeige-Bausteine kosten nur so viel wie ein Pflichtfeld.':
		"Model A has a weakness: on the headless side it prices Fink's own components at the cost of a simple representative (a tour at the price of a dialog, a transfer list at the price of a table). Model B prices uniformly — own components cost as much on every base as on KoliBri. Model C is headless-friendly — the 15 adopted display building blocks cost only as much as a required field.",
	'Zeilen (Untergrenze mit den {{overrides}} Zeilen Fink-Overrides auf der KoliBri-Seite). Gegen Modell B spricht, dass Ark UI viele Fink-Eigenkomponenten fertig mitbringt (Tour, Stepper, Inhaltsverzeichnis, Karussell, Bewertung, PIN- und Tag-Eingabe, Datei-Upload, Segment-Auswahl, Splitter); gegen Modell A, dass der Dialog der einfachste Vertreter seiner Art ist. Die Richtung ist in allen drei Modellen gleich.':
		"lines (lower bound including the {{overrides}} lines of Fink overrides on the KoliBri side). Against model B: Ark UI ships many of Fink's own components ready-made (tour, stepper, table of contents, carousel, rating, PIN and tag input, file upload, segmented control, splitter); against model A: the dialog is the simplest representative of its kind. The direction is the same in all three models.",
	'Beim eigenen Code ja, in allen drei Modellen. Das gilt für Finks Anforderungsprofil — vier Framework-Welten, BITV-Pflicht, ein breites gestaltetes Set. Für ein reines React-Produkt mit eigenem Design-Team ist das Urteil ausdrücklich nicht gefällt. Der Unterschied liegt darin, wer welche Arbeit übernimmt: KoliBri übernimmt Gestaltung und Barrierefreiheits-Ränder, die Headless-Basen die tiefere Widget-Logik.':
		"For own code, yes, in all three models. This applies to Fink's requirements profile — four framework worlds, BITV obligations, a broad styled set. For a pure React product with its own design team, no verdict is given. The difference lies in who does which work: KoliBri takes on styling and accessibility edges, the headless bases the deeper widget logic.",
	'{{zeilen}} Zeilen Overrides auf einem Theme, das KoliBri pflegt': '{{zeilen}} lines of overrides on a theme that KoliBri maintains',
	'Zeilen messen Menge, nicht Mühe. Deshalb vier repräsentative Features im Detail: was jede Basis selbst liefert und welche Hürden der Nachbau tatsächlich nahm. Die Stolpersteine sind die echten aus dem Experiment; mit den aktuellen Versionen bestehen die Nachbauten unverändert alle Prüfungen.':
		'Lines measure quantity, not effort. Hence four representative features in detail: what each base ships itself and which hurdles the rebuild actually had to clear. The stumbling blocks are the real ones from the experiment; with the current versions the rebuilds pass all tests unchanged.',
	'KoliBri: liefert nichts; Fink baute die Monatsansicht komplett selbst ({{zeilen}} Zeilen) — der größte eigene Baustein der Stichprobe.':
		'KoliBri: ships nothing; Fink built the month view entirely itself ({{zeilen}} lines) — the largest own building block in the sample.',
	'Base UI: keine Datumswahl in 1.9.0 — die Monatsansicht wäre ein kompletter Eigenbau wie auf KoliBri.':
		'Base UI: no date picker in 1.9.0 — the month view would be a complete own build as on KoliBri.',
	'Base UI: keine Tabelle in 1.9.0 — Eigenbau. 132 Zeilen.': 'Base UI: no table in 1.9.0 — own build. 132 lines.',
	'Gegenüber den vier Headless-Basen, je mit Beleg aus der Messung:': 'Compared with the four headless bases, each backed by the measurement:',
	'Weniger eigener Code: {{uebernommen}} der {{alle}} Bausteine kommen 1:1 von KoliBri; über alle Komponenten spart der KoliBri-Weg je nach Modell {{min}} bis {{max}} Zeilen.':
		'Less own code: {{uebernommen}} of the {{alle}} building blocks come 1:1 from KoliBri; across all components the KoliBri route saves {{min}} to {{max}} lines depending on the model.',
	'Gestaltung, Layout und Hochkontrastmodus sind fertig in jeder Komponente. Keine Headless-Basis liefert Gestaltung.':
		'Styling, layout and high-contrast mode are ready in every component. No headless base ships styling.',
	'Tree-shakebar: Ein einzelner Import lädt {{kb}} und {{klassen}} Komponentenklassen; ungenutzte Komponenten verwirft der Bundler.':
		'Tree-shakeable: a single import loads {{kb}} and {{klassen}} component classes; the bundler drops unused components.',
	'Lade-Größe: Mit genau einem Theme lädt eine volle Seite mit allen Bausteinen {{kolibri}} als Web Components, gegen {{min}} bis {{max}} auf den Headless-Basen. Die leere Seite trägt {{leer}}, davon 86 KB Theme.':
		'Load size: with exactly one theme, a full page with all building blocks loads {{kolibri}} as web components, against {{min}} to {{max}} on the headless bases. The empty page carries {{leer}}, 86 KB of which is theme.',
	'Keine Datumswahl: Der Kalender ist der größte eigene Fink-Baustein ({{zeilen}} Zeilen samt Texten und Helfer). Drei der vier Headless-Basen liefern die Logik dafür fertig; nur Base UI nicht.':
		"No date picker: the calendar is Fink's largest own building block ({{zeilen}} lines including texts and helper). Three of the four headless bases ship the logic ready-made; only Base UI does not.",
	'Langsame Farbübergänge: Das Default-Theme blendet Farben über 0,5 s; im Zwischenzustand nach einem Klick fällt der Kontrast eines Sekundärbuttons kurz auf 1,2:1.':
		"Slow colour transitions: the default theme fades colours over 0.5 s; in the intermediate state after a click, a secondary button's contrast briefly drops to 1.2:1.",
	'Kleinste Gemeinde im Vergleich: {{kolibri}} GitHub-Sterne gegen {{lion}} (Lion), {{ark}} (Ark UI), {{base}} (Base UI) und {{aria}} (React Aria); weniger Beispiele und community-gepflegte Lösungen.':
		'Smallest community in the comparison: {{kolibri}} GitHub stars against {{lion}} (Lion), {{ark}} (Ark UI), {{base}} (Base UI) and {{aria}} (React Aria); fewer examples and community-maintained solutions.',
	Optimierungsplan: 'Optimisation plan',
	'Die offenen Hebel, nach gemessener Wirkung sortiert und dem richtigen Adressaten zugeordnet: F für Fink, K für KoliBri. „Gemessen“ heißt in diesem Messlauf belegt, „geschätzt“ aus Paketinhalten abgeleitet.':
		'The open levers, sorted by measured effect and assigned to the right addressee: F for Fink, K for KoliBri. “Measured” means backed by this measurement run, “estimated” derived from package contents.',
	'Eine volle Fink-Seite mit allen Bausteinen lädt heute {{fink}}. KoliBri pur lädt mit demselben React-Adapter {{react}}, als Web Components {{wc}}. F1 zielt auf den Abstand zwischen Fink und KoliBri pur, K1 auf das Theme, das jede KoliBri-Seite vorab lädt. Zum Vergleich: React Aria {{aria}}, Ark UI {{ark}}, Base UI {{base}}, Lion {{lion}}.':
		'A full Fink page with all building blocks loads {{fink}} today. KoliBri alone loads {{react}} with the same React adapter, {{wc}} as web components. F1 targets the gap between Fink and KoliBri alone, K1 the theme every KoliBri page loads up front. For comparison: React Aria {{aria}}, Ark UI {{ark}}, Base UI {{base}}, Lion {{lion}}.',
	'Die Waage in einem Bild: KoliBri spart {{min}} bis {{max}} Zeilen eigenen Code und kostet dafür, mit einem Theme als Web Components gemessen, {{kbMin}} bis {{kbMax}} KB mehr auf einer vollen Seite, festes DOM und die kleinste Gemeinde. Die Headless-Basen kaufen Lade-Größe, tiefere Widget-Logik und freies DOM mit dem Aufwand, Gestaltung, Hochkontrastmodus und Anzeige-Bausteine selbst zu bauen und auf Dauer zu pflegen und zu verantworten. Fink 0.1.8 lädt auf derselben Seite {{fink}}; davon sind {{schicht}} die Fink-Schicht über KoliBri — der größte offene Hebel liegt bei Fink selbst.':
		'The balance in one picture: KoliBri saves {{min}} to {{max}} lines of own code and in return costs, measured with one theme as web components, {{kbMin}} to {{kbMax}} KB more on a full page, a fixed DOM and the smallest community. The headless bases buy load size, deeper widget logic and a free DOM with the effort of building styling, high-contrast mode and display building blocks themselves and maintaining and owning them for good. Fink 0.1.8 loads {{fink}} on the same page; {{schicht}} of that is the Fink layer on top of KoliBri — the largest open lever lies with Fink itself.',
	'Wie die Umsetzung auf den anderen Basen gewesen wäre: Auf React Aria am schnellsten bei Kalender und Tabelle, aber nur für React und ohne jede Gestaltung. Auf Ark UI mit den meisten fertigen Bausteinen für Finks Eigenkomponenten, aber ohne Tabelle und ohne Angular. Auf Lion framework-übergreifend und am leichtesten, aber ohne Tabelle und mit Nacharbeit im Schatten-DOM. Auf Base UI ohne Datumswahl und Tabelle. In jedem Fall wären Gestaltung, Hochkontrastmodus und die gestalteten Anzeige-Bausteine Eigenarbeit gewesen.':
		"What implementation on the other bases would have looked like: on React Aria fastest for calendar and table, but React only and without any styling. On Ark UI with the most ready-made building blocks for Fink's own components, but without a table and without Angular. On Lion cross-framework and lightest, but without a table and with rework in the shadow DOM. On Base UI without date picker and table. In every case, styling, high-contrast mode and the styled display building blocks would have been own work.",
	'Grundbausteine in React: Base UI. Datumswahl und Tabelle fehlen.': 'Basic building blocks in React: Base UI. Date picker and table are missing.',
	'Für Fink bleibt KoliBri die tragfähigere Basis. Der Preis ist die Lade-Größe; die größten offenen Hebel sind die Fink-Schicht (F1) und das Nachladen der Theme-Stile (K1).':
		'For Fink, KoliBri remains the more viable base. The price is load size; the largest open levers are the Fink layer (F1) and loading theme styles on demand (K1).',
	'Alle fünf Basen liegen als startbare Seiten im Experiment (experiments/basis-vergleich). Jede Seite zeigt die Komponenten in den Fink-Tokens mit dem Ereignisprotokoll des Prüfstands. Die Referenzseiten von KoliBri pur liegen unter ein-theme/ (React-Adapter) und ein-theme-wc/ (Web Components).':
		"All five bases are available as runnable pages in the experiment (experiments/basis-vergleich). Each page shows the components in the Fink tokens with the test bench's event log. The KoliBri-alone reference pages are under ein-theme/ (React adapter) and ein-theme-wc/ (web components).",
	'Die Hochrechnung hängt am Modell: {{min}} bis {{max}} Zeilen Mehraufwand über drei Modelle. Offene Posten: Zusammengesetzte Eingaben (Ark UI, Base UI), Datumswahl (Base UI), gestaltete Anzeige-Bausteine (alle Headless-Basen).':
		'The projection depends on the model: {{min}} to {{max}} lines of extra effort across three models. Open items: composite inputs (Ark UI, Base UI), date picker (Base UI), styled display building blocks (all headless bases).',
	'Fink 0.1.8 ist gegen KoliBri 5.0.0-beta.5 veröffentlicht, gemessen ist es mit 5.0.0-beta.6; der Unterschied ist eine CSS-Korrektur (#11773).':
		'Fink 0.1.8 is published against KoliBri 5.0.0-beta.5 but measured with 5.0.0-beta.6; the difference is a CSS fix (#11773).',
	'Die Referenz „KoliBri pur“ misst geladene Bytes und dass die Komponenten rendern; die Verhaltensprüfungen laufen auf den Fink-Seiten, nicht auf KoliBri pur.':
		'The “KoliBri alone” reference measures loaded bytes and that the components render; the behaviour tests run on the Fink pages, not on KoliBri alone.',
	'Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams. Methode und Modelle sind dieselben wie im Vorgängerbericht, den eine Fachjury aus fünf KI-Rollen kreuzverhört hat; dieser Messstand ist nicht erneut kreuzverhört.':
		"Fink and this report come from the KoliBri team's orbit. Method and models are the same as in the previous report, which an expert jury of five AI roles cross-examined; this measurement has not been cross-examined again.",
	'Nächster Schritt: TanStack Table als Spezialist für die Tabelle; Verhaltensprüfungen für KoliBri pur.':
		'Next step: TanStack Table as a table specialist; behaviour tests for KoliBri alone.',
	'Quelle: experiments/basis-vergleich (STICHPROBE.md, results/), Messstand {{stand}}, Fink-Quellen am Tag {{tag}}.':
		'Source: experiments/basis-vergleich (STICHPROBE.md, results/), measured on {{stand}}, Fink sources at tag {{tag}}.',
	'Frühere Messstände und das Protokoll der Fachjury liegen zur Orientierung in berichte/headless-jury; sie sind nicht Teil dieses Berichts.':
		"Earlier measurements and the expert jury's protocol are kept for orientation in berichte/headless-jury; they are not part of this report.",
};
