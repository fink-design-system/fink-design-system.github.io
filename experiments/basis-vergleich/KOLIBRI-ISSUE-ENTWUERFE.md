# Issue-Entwürfe für KoliBri

Stand 28.12.2026. **Veröffentlicht am 28.12.2026** in `public-ui/kolibri`: Entwürfe 1 bis 6 als #12063 bis #12068 (in dieser Reihenfolge, ergänzt um einen Abschnitt „Umgebung“), Entwurf 7 als Kommentar in #11953, Entwurf 8 als Kommentar in #11717. Ohne Entwurf kam #12069 dazu (`aria-current` in der Blätterung). Alle neun hängen als Unter-Issues am Epic #12051.

Geprüft wurde der Quellcode von `develop` (Commit `ccdb982256`). Er unterscheidet sich vom Tag `5.0.0` nur in Workflows und Dokumentation, nicht in `packages/components` oder `packages/themes`. Deshalb wurde das Verhalten im Browser am veröffentlichten Paket 5.0.0 nachgestellt: reine Web Components ohne React und ohne Fink, Default-Theme, Chromium über Playwright, macOS. Firefox, Safari und Screenreader sind nicht geprüft. Die Korrekturvorschläge sind weder gebaut noch getestet.

| Ursache | Ergebnis in `develop` | Vorhandenes Issue | Vorschlag |
| --- | --- | --- | --- |
| 1a. Tooltip nach späterem `_hideLabel` (Textfeld, Kästchen) | besteht | keins gefunden | neues Issue, Entwurf 1 |
| 1b. Reiter: `_tabs` neu gesetzt | anderer Fehler als angenommen: Der Fokus springt in die Reiterleiste | keins gefunden | neues Issue, Entwurf 2 |
| 2. Info-Knopf im Feldnamen | besteht | keins gefunden | neues Issue, Entwurf 3 |
| 3. `onClick` am Kästchen | besteht | keins gefunden | neues Issue, Entwurf 4 |
| 4. `_name` und `_value` beim Absenden | besteht | keins gefunden; verwandt #946 und #11036 (beide geschlossen) | neues Issue, Entwurf 5 |
| 5. `onBlur` über den Knopf im Feld | besteht | keins gefunden; für die Combobox gelöst in #9991 | neues Issue, Entwurf 6 |
| 6. Fokus der Reiter im Hochkontrastmodus | besteht | **#11953, offen** | Kommentar, Entwurf 7 |
| 7. `_inline` und 44 Pixel | besteht | **#11717, offen** (LinkButton, nennt `kol-button` als vermutlich betroffen) | Kommentar, Entwurf 8 |

Nachträglich abgeglichen mit `KNOWN_ISSUES.de.md` in `develop` (Commit `ccdb982256`): Keiner der neun Fehler ist dort als bekannte Einschränkung geführt.

Gesucht wurde in allen 2.726 Issues samt Kommentaren und in den 15 offenen Pull Requests von KoliBri, in geschlossenen Pull Requests nur über Stichworte.

---

## Entwurf 1

**Titel:** 🐞 Bug: Formularfelder: Label-Tooltip erscheint nicht, wenn `_hideLabel` nach dem ersten Rendern gesetzt wird

### Beschreibung des Fehlers

Wird `_hideLabel` erst nach dem ersten Rendern auf `true` gesetzt, zeigt das Feld den Tooltip mit der Beschriftung nicht an. Das Tooltip-Element ist im DOM, wird aber nie eingeblendet. Wer das Feld sieht, hat dann gar keine sichtbare Beschriftung.

| Komponente | `_hideLabel` von Anfang an | `_hideLabel` nachträglich |
| --- | --- | --- |
| `kol-input-text` | Tooltip erscheint | **Tooltip fehlt** |
| `kol-input-checkbox` | Tooltip erscheint | **Tooltip fehlt** |
| `kol-button` (zum Vergleich) | Tooltip erscheint | Tooltip erscheint |

Vermutlich sind alle Felder betroffen, die auf `BaseFormFieldWebComponent` aufbauen. Geprüft sind die beiden genannten.

### Reproduktion

```html
<kol-input-text id="feld" _label="Name"></kol-input-text>
<script>
	setTimeout(() => (document.getElementById('feld')._hideLabel = true), 1000);
</script>
```

1. Eine Sekunde warten, bis das Label verschwindet.
2. Das Feld mit der Tab-Taste fokussieren.
3. Es erscheint kein Tooltip.

### Erwartetes Verhalten

Der Tooltip erscheint bei Fokus und Mausberührung, egal wann `_hideLabel` gesetzt wurde.

### Ursache

`packages/components/src/internal/functional-components/form-field/base-web-component.tsx`:

- `setInputRef` (Zeile 398) meldet die Listener nur an, wenn der Tooltip in diesem Moment schon gezeigt werden soll. Die Funktion bleibt über alle Renderings dieselbe, deshalb ruft Stencil sie für das vorhandene Element vermutlich nicht erneut auf.
- `syncFormField` (Zeile 134) läuft nach jedem Rendern, gleicht aber nur Smart-Button und Info-Popover ab, nicht den Label-Tooltip.

`kol-button` ruft `syncTooltipListeners()` nach jedem Rendern auf und zeigt den Fehler deshalb nicht.

### Korrekturvorschlag

In `syncFormField` die Listener am gemerkten `tooltipAnchor` abgleichen, wenn `isTooltipShown()` zutrifft. `syncListeners` ist laut Kommentar für wiederholte Aufrufe ausgelegt. Dazu ein e2e-Test, der `_hideLabel` nachträglich setzt.

---

## Entwurf 2

**Titel:** 🐞 Bug: kol-tabs: Setzen von `_tabs` oder `_selected` zieht den Fokus in die Reiterleiste

### Beschreibung des Fehlers

Setzt die Anwendung `_tabs` oder `_selected` neu, springt der Tastaturfokus auf den gewählten Reiter. Das passiert auch, wenn der Fokus gerade in einem Eingabefeld außerhalb von `kol-tabs` steht, und auch dann, wenn `_tabs` denselben Inhalt hat wie vorher.

| Aktion bei Fokus in einem `<input>` außerhalb | Fokus danach |
| --- | --- |
| `_tabs` mit gleichem Inhalt neu setzen | `kol-tabs` |
| `_selected = 1` | `kol-tabs` |
| `_label` ändern (zum Vergleich) | `<input>` |

In Frameworks kann ein erneutes Rendern mit einem neu erzeugten Array für `_tabs` dazu führen, dass Menschen beim Tippen aus dem Feld geworfen werden. Das ist ein Fokuswechsel, den sie nicht ausgelöst haben.

### Reproduktion

```html
<input id="aussen" aria-label="Außen" />
<kol-tabs id="reiter" _label="Reiter" _tabs='[{"_label":"Eins"},{"_label":"Zwei"}]'></kol-tabs>
<script>
	setTimeout(() => (document.getElementById('reiter')._tabs = [{ _label: 'Eins' }, { _label: 'Zwei' }]), 5000);
</script>
```

1. In das Eingabefeld klicken und tippen.
2. Nach fünf Sekunden steht der Fokus auf dem Reiter „Eins“.

### Erwartetes Verhalten

Änderungen an `_tabs` und `_selected` durch die Anwendung verschieben den Fokus nicht, wenn er außerhalb der Reiterleiste liegt.

### Ursache

`packages/components/src/components/tabs/component.tsx`, `syncSelected()` (Zeile 266) ruft am Ende immer `focusTabById(nextTab)` auf. `applyTabs` (Zeile 456) und `applySelected` (Zeile 449) nutzen `syncSelected()` bei jeder Änderung.

### Korrekturvorschlag

In `syncSelected()` nur fokussieren, wenn der Fokus bereits in der Reiterleiste liegt. Bedienung mit Maus und Tastatur setzt den Fokus schon selbst in `selectNextTabEvent` und `onSelect`. Zu prüfen ist das Anlegen eines neuen Reiters (#10758, #11872): Dort könnte der Fokuswechsel gewollt sein.

---

## Entwurf 3

**Titel:** 🐞 Bug: `_infoPopover`: Beschriftung des Info-Knopfs wird Teil des Feldnamens

### Beschreibung des Fehlers

Mit `_infoPopover` ändert sich der zugängliche Name des Felds. Die Beschriftung des Info-Knopfs wird angehängt:

| Komponente | `_label` | `_infoPopover._label` | Name des Felds |
| --- | --- | --- | --- |
| `kol-input-text` | Vorname | Info | `Vorname Info` |
| `kol-input-checkbox` | Vorname | Info | `Vorname Info` |

Der Name stammt aus dem Barrierefreiheitsbaum von Chromium. Screenreader dürften ihn so vorlesen; mit einem Screenreader geprüft ist das nicht. Bei längeren Knopftexten wie „Mehr Informationen zur Eingabe“ wird der Feldname entsprechend lang.

### Reproduktion

```html
<kol-input-text _label="Vorname" _infoPopover='{"_label":"Info","_content":"Text"}'></kol-input-text>
```

1. In den DevTools das `<input>` auswählen und den Bereich „Accessibility“ öffnen.
2. Der Name lautet „Vorname Info“.

### Erwartetes Verhalten

Der Name des Felds bleibt „Vorname“. Der Info-Knopf hat seinen eigenen Namen.

### Ursache

`packages/components/src/internal/functional-components/form-field/label.tsx` (Zeilen 77–85) rendert den `PopoverButtonFC` innerhalb des `<label>`. Alles darin zählt zum Namen des Felds.

### Korrekturvorschlag

Den Knopf neben dem `<label>` rendern, beide in einem gemeinsamen Element. Das ändert die DOM-Struktur, die Themes müssen geprüft werden. Für `<legend>` gilt dieselbe Überlegung; das ist noch nicht untersucht.

---

## Entwurf 4

**Titel:** 🐞 Bug: kol-input-checkbox: `_on.onClick` wird nie aufgerufen

### Beschreibung des Fehlers

`kol-input-checkbox` ruft den Callback `_on.onClick` nie auf, weder bei Mausklick noch bei der Leertaste. `onInput` und `onChange` kommen an.

| Bedienung | aufgerufene Callbacks |
| --- | --- |
| Klick auf die Beschriftung | `onInput`, `onChange` |
| Leertaste | `onInput`, `onChange` |
| Klick in `kol-input-text` (zum Vergleich) | `onClick` |

Der Typ von `_on` ist `InputTypeOnDefault` und enthält `onClick`. TypeScript meldet also keinen Fehler, der Callback läuft ohne Hinweis ins Leere.

### Reproduktion

```html
<kol-input-checkbox id="box" _label="Zustimmung"></kol-input-checkbox>
<script>
	document.getElementById('box')._on = { onClick: () => console.log('onClick'), onChange: () => console.log('onChange') };
</script>
```

Ein Klick auf das Kästchen gibt nur `onChange` aus.

### Erwartetes Verhalten

`onClick` wird je Bedienung genau einmal aufgerufen. Falls das nicht gewollt ist, sollte `onClick` aus dem Typ und der Dokumentation von `kol-input-checkbox` verschwinden.

### Ursache

`packages/components/src/components/input-checkbox/component.tsx`, `getInputProps()` (Zeile 524) übergibt `onBlur`, `onChange`, `onFocus`, `onInput` und `onKeyDown`, aber kein `onClick`. Andere Felder, etwa `kol-input-number` und `kol-textarea`, übergeben `onClick: this.handleClick`.

### Korrekturvorschlag

`onClick: this.handleClick` in `getInputProps()` ergänzen. `handleClick` löst zusätzlich ein eigenes `click`-Ereignis am Host aus. Ein Klick auf die Beschriftung kommt dort heute schon zweimal als natives Ereignis an (vgl. #5881, geschlossen), deshalb sollte ein Test die Anzahl festhalten.

---

## Entwurf 5

**Titel:** 🐞 Bug: kol-button: `_name` und `_value` fehlen beim Absenden mit `_type="submit"`

### Beschreibung des Fehlers

Ein `kol-button` mit `_type="submit"`, `_name` und `_value` sendet das umgebende `<form>` ab, sein Name und Wert fehlen aber in den Formulardaten. Auch `event.submitter` ist `null`.

| Knopf | `event.submitter` | Formulardaten |
| --- | --- | --- |
| `kol-button` mit `_name="aktion"`, `_value="a"` | `null` | leer |
| `<button name="aktion" value="a">` | der Knopf | `aktion=a` |

Bei mehreren Absende-Knöpfen, etwa „Speichern“ und „Löschen“, lässt sich im `submit`-Handler und auf dem Server nicht erkennen, welcher gedrückt wurde.

### Reproduktion

```html
<form id="formular">
	<kol-button id="knopf" _label="Speichern" _type="submit" _name="aktion" _value="a"></kol-button>
</form>
<script>
	document.getElementById('formular').addEventListener('submit', (event) => {
		event.preventDefault();
		console.log(event.submitter, [...new FormData(event.target, event.submitter)]);
	});
</script>
```

Ein Klick gibt `null []` aus.

### Erwartetes Verhalten

`aktion=a` steht in den Formulardaten, aber nur, wenn genau dieser Knopf gedrückt wurde.

### Ursache

- `packages/components/src/components/form/controller.ts`, `propagateSubmitEventToForm` ruft `form.requestSubmit()` ohne Knopf auf. Der Knopf liegt im Shadow DOM und gehört nicht zum Formular; `requestSubmit(knopf)` ist mit ihm nicht möglich.
- `packages/components/src/components/button/base.tsx`, `handleClick` setzt den Formularwert nur für `type="button"`, nicht für `submit`.

### Korrekturvorschlag

Für die Dauer des Absendens einen versteckten nativen `<button type="submit">` mit Name und Wert in das Formular einfügen und an `requestSubmit()` übergeben. Damit wären Formulardaten und `event.submitter` gefüllt; `submitter` wäre dann aber der Hilfsknopf, nicht der `kol-button`. Der Weg über `kol-form` ist nicht geprüft.

Verwandt: #946, #11036 (beide geschlossen).

---

## Entwurf 6

**Titel:** 🐞 Bug: Formularfelder: kein `onBlur` und kein `_touched`, wenn der Fokus das Feld über einen Knopf im Feld verlässt

### Beschreibung des Fehlers

Hat ein Feld einen Knopf, etwa `_smartButton`, und geht der Fokus vom Eingabefeld über diesen Knopf aus dem Feld heraus, dann

- wird `_on.onBlur` nicht aufgerufen,
- bleibt `_touched` auf `false`, eine Fehlermeldung aus `_msg` erscheint also nicht,
- wird beim nächsten Fokussieren auch `_on.onFocus` nicht aufgerufen.

Für Menschen, die mit der Tastatur arbeiten, ist das der normale Weg: Der Knopf ist der nächste Tab-Stopp nach dem Eingabefeld.

| `kol-input-text` mit | `onBlur` | `_touched` |
| --- | --- | --- |
| ohne Knopf | ja | `true` |
| `_smartButton` | **nein** | `false` |
| `_infoPopover` | **nein** | `false` |
| `_type="search"` mit Leeren-Knopf | **nein** | `false` |

Beim Info-Popover und beim Leeren-Knopf wurde der Fokus per Skript gesetzt, beim Smart-Button mit der Tab-Taste.

### Reproduktion

```html
<kol-input-text
	id="feld"
	_label="Vorname"
	_smartButton='{"_label":"Suchen","_icons":"kolicon-eye"}'
	_msg='{"_type":"error","_description":"Bitte prüfen."}'
></kol-input-text>
<button>danach</button>
```

1. In das Feld klicken.
2. Zweimal die Tab-Taste drücken, der Fokus steht auf „danach“.
3. Die Meldung erscheint nicht. Ohne `_smartButton` erscheint sie.

### Erwartetes Verhalten

`onBlur` wird genau einmal aufgerufen, sobald der Fokus das ganze Feld verlässt, und `_touched` wird gesetzt. Wechsel innerhalb des Felds lösen nichts aus.

### Ursache

`packages/components/src/internal/functional-components/form-field/base-web-component.tsx`, `handleFocusLeave` (Zeile 360) hängt nur am `blur` des nativen Eingabefelds. Geht der Fokus zum Knopf, gilt das zu Recht nicht als Verlassen. Verlässt er danach den Knopf, prüft niemand mehr, und `focusEventSent` bleibt `true`.

### Korrekturvorschlag

Das Verlassen über `focusout` am Host entscheiden, wie es `kol-combobox` seit #9991 macht (`@Listen('focusout')` in `components/combobox/component.tsx`).

---

## Entwurf 7: Kommentar zu #11953

> Der Fehler besteht auch in 5.0.0. Nachgemessen mit reinen Web Components, Default-Theme, Chromium und `forcedColors: 'active'`: Der gewählte Reiter hat ohne und mit Tastaturfokus denselben Umriss (`solid 3px`, Abstand `-3px`), beide Bildschirmfotos sind identisch. `forced-colors.scss` ist in `develop` (`ccdb982256`) unverändert.

---

## Entwurf 8: Kommentar zu #11717

> `kol-button` ist ebenfalls betroffen. Gemessen mit 5.0.0, Default-Theme, Chromium: mit und ohne `_inline` jeweils 44 Pixel hoch, sowohl `.kol-button` als auch das native `<button>`.
>
> Bei `kol-button` reicht es nicht, `min-height` in `_button.mixin.scss` (Zeile 27) auf `--standalone` zu beschränken. `components/a11y.scss` (Zeilen 65–68) setzt `min-width` und `min-height` zusätzlich auf jedes `button`-Element. `_inline` muss auch dort greifen.

---

## Messergebnisse zum Listener-Entwurf (02.01.2027, perf/phase2)

Der passive-Flags-Anteil des Entwurfs ist seit rc.2 produktiv (SCROLLING_EVENTS: touchmove/touchstart/wheel mit `passive: true`). Die Erweiterung auf alle übrigen Control-Events ist an einer belegten Semantik-Grenze gezogen: `dispatchHostEvent` (`events.ts:86–88`) trägt `preventDefault` vom Host-Event zurück auf das native Event — der Rückfluss läuft durch den Control-Listener-Stapel. Nur `click` und `keydown` erreichen diesen Pfad (`onControlEvent` reagiert ausschließlich auf beide); sie bleiben non-passive. Die übrigen 17 Control-Events wurden passiv registriert (Commit `53efc11ee2`, Branch `perf/phase2`).

Gemessen (Pi 5, 10 Blöcke, Kontrolldoppel bestanden 0,4 %/2,7 %): gemischt 900 Elemente **−3,5 %** gegen rc.2 — identisch zum Stand ohne die passive-Erweiterung (Band −2,0 bis −4,5 % über die heutigen Läufe); 450 Elemente +2,0 % (Lauf-Band 0,2–2,1 %). Registrierungszahl unverändert (der Patch ändert nur das passive-Flag, nicht die addEventListener-Aufrufe). CPU-Profil: addEventListener-Self-Time +1,3 ms (450) / +3,4 ms (900, Mac-Skala).

**Konsequenz für das Issue:** Die passive-Erweiterung ist kein Render-Hebel — der Listener-Posten im Render-Szenario ist die Registrierungs-Kosten-Konstante des ADR-021-Designs (~29 Listener je Host). Jede weitere Reduktion (Gebündelung, Delegation) ändert die native Event-Semantik und ist eine ADR-021-Design-Entscheidung, kein Bugfix. Der verbleibende Entwurfsanteil (bedarfsgesteuerte Registrierung) wurde bereits entkräftet (deferred, 4,1 %/2,1 % unter dem Gate).
