# Performance-Mechanismen anderer JS/TS-Frameworks — Recherche für KoliBri

Stand: 02.01.2027 · Recherche im Rahmen der KoliBri-Render-Optimierung (Phase 2 / rc.3) ·
Linse: welche Mechanismen sind auf KoliBri (Web Components, Stencil, Shadow DOM, ADR-021) übertragbar oder als Architektur-Referenz brauchbar?

## 1. Preact — streamline-VDOM und Options-Scheduler

**Was es ist:** ~3-kB-React-Alternative mit eigenem minimalem Virtual-DOM-Diff.

**Mechanismen:**
- Streamlined diff: rekursiver DOM-Diff in einem Durchgang; Lifecycle/Effect-Callbacks werden gesammelt und danach gebündelt ausgeführt (weniger Tree-Pässe).
- Kein synthetic event system: native Browser-Events direkt, keine Event-Abstraktionsschicht je Interaktion.
- Options-Hooks als Scheduler: `options.debounceRendering` bündelt das globale Render-Queue (z. B. auf `requestAnimationFrame` umstellbar); `options.vnode`/`diffed`/`_commit` hängen in jeden Diff/Commit-Schritt.
- Signals mit automatischem Update-Batching.

**KoliBri-Einschätzung:** übertragbar/prüfenswert — das **Update-Coalescing auf Host-Ebene** (Preact bündelt je Frame statt je Prop) ist das Referenz-Muster gegen KoliBris je-`@Watch`-synchronem Render-Pfad; ein Host-Ebenen-Batch (mehrere Prop-Änderungen → ein Render-Pass) würde Render-Pässe je Element senken. Der Diff-Mechanismus selbst ist für Stencil nicht übertragbar.

Quellen: [preactjs.com](https://preactjs.com), [Options guide](https://preactjs.com/guide/v10/options), [Preact's best kept secret (Marvin Hagemeister)](https://marvinh.dev/blog/preact-options), [Signals guide](https://preactjs.com/guide/v11/signals)

## 2. SolidJS — fine-grained Reaktivität ohne Virtual-DOM

**Was es ist:** Signals-UI-Bibliothek: Komponenten laufen genau einmal, State-Änderungen aktualisieren direkt nur die abhängigen DOM-Knoten.

**Mechanismen:**
- Fine-grained Dependency-Tracking: Signal-Reads werden verfolgt; ein Update re-evaluiert nur den betroffenen Teilgraphen — kein Tree-Diffing.
- Komponenten-Funktionen laufen einmal (nur die Renderer-Gerüste, nicht die Werte); Updates laufen außerhalb des Component-Stacks.
- Memos für abgeleitete Werte mit Caching statt Re-Berechnung.

**KoliBri-Einschätzung:** der tragende Insight — **Prop→DOM-Zuordnung direkt statt je Render-Pass neu auflösen**. KoliBri macht das bereits teilweise (Watchers schreiben renderProps; die Cache-Kette beseitigt den Config-Walk), aber `resolveFcProps` läuft weiterhin je Render-Pass (shallow Spread). Ein Solid-artiger direkter Pfad (je Prop ein fester DOM-Schreibort, kein Sammel-Spread) ist prüfenswert und klein. Die Voll-Reaktivität (Proxy-Graph) ist ohne Framework-Wechsel nicht übertragbar.

Quellen: [Reactivity – SolidJS Docs](https://docs.solidjs.com/concepts/reactivity), [Fine-grained reactivity (v1-Doku)](https://v1.solidjs.com/advanced-concepts/fine-grained-reactivity), [About Solid](https://www.solidjs.com/about), [JSER.dev Under the hood](https://jser.dev/react/2023/02/26/reactivity-in-solidjs)

## 3. Svelte 5 (Runes) — Compiler statt Laufzeit-Diff

**Was es ist:** Compiler-Framework: Komponenten werden zu vanilla JS kompiliert, das DOM-Knoten imperativ erzeugt und per Signal-Graph gezielt mutiert.

**Mechanismen:**
- Kein Virtual-DOM, kein Diffing zur Laufzeit: der Compiler kennt die DOM-Struktur statisch und erzeugt direkte Zuweisungen.
- Runes (`$state`/`$derived`/`$effect`): explizite, compile-time sichtbare Abhängigkeiten statt implizitem Dirty-Checking.
- Direkte, gezielte DOM-Mutationen je Signal-Update statt Re-Render-Zyklen.

**KoliBri-Einschätzung:** nicht übertragbar (Stencil-Renderer-Pfad), aber **als Architektur-Referenz wichtig**: Svelte beweist, dass der Weg „keine Re-Render-Zyklen, nur gezielte Mutationen" der schnelle ist — genau die Richtung der KoliBri-Schicht-Reduktion (FC-Schichten/BEM-Registry/props-from-config). Für den ADR-Dialog als Vergleichsargument nutzbar.

Quellen: [Introducing runes (svelte.dev)](https://svelte.dev/blog/runes), [Svelte 5: Runes, Signals, Direct DOM Mutations (dev.to)](https://dev.to/smtahosin/svelte-5-isnt-pure-compiler-magic-how-runes-fine-grained-signals-and-direct-dom-mutations-36a3), [Svelte Performance: Compiler Model (arc.dev)](https://arc.dev/employer-blog/svelte-performance-compiler-model)

## 4. Lit — Web-Components-native (direktes KoliBri-Pendant)

**Was es ist:** Google's Web-Components-Bibliothek: reactive properties + lit-html Templates, Shadow-DOM-first — der direkteste Vergleichsmaßstab für KoliBri.

**Mechanismen:**
- Reactive properties mit generierten Accessors: je Prop ein Property-Setter, der `requestUpdate` triggert — kein Proxy, kein Watcher-Stack.
- Batched update cycle: mehrere synchron gesetzte Properties koaleszieren zu **einem** Update pro Microtask (`performUpdate`).
- lit-html „Parts": Templates merken sich ihre Bindungsstellen (memoized Parts); Re-Renders schreiben nur geänderte DOM-Segmente, kein Diffing des Baums.

**KoliBri-Einschätzung:** direktes Referenz-Modell für die Schicht-Frage: Lit liefert native-like Elemente **ohne** 29-Listener-Hülle, ohne Sync-`@Watch`-Stack, mit Microtask-Coalescing und Part-Memoisierung. Für den ADR-021/Schicht-Dialog: Lit ist der Beweis, dass die WC-Basis-Cheaper geht — als Architektur-Argument nutzbar, als Migrationsweg wäre es ein Framework-Wechsel.

Quellen: [Reactive Properties – Lit Docs](https://lit.dev/docs/components/properties), [Components Overview (batched updates)](https://lit.dev/docs/components/overview), [Update lifecycle](https://lit.dev/docs/components/lifecycle), [lit/lit GitHub](https://github.com/lit/lit)

## 5. Qwik — Resumability und lazy Event-Handler

**Was es ist:** SSR-First-Framework mit „Resumability": kein Hydration-Pass — State und Event-Handler-Referenzen (QRLs) werden serialisiert; Handler werden erst beim echten Ereignis geladen und ausgeführt.

**Mechanismen:**
- Kein Hydration: die App „resumed" — nahezu null JavaScript bei Initialload.
- QRL-Lazy-Handler: Event-Handler sind statisch analysierbare, lazy nachgeladene Module; der Qwikloader (kleines Bootstrap-Script) delegiert global und lädt den Handler nur beim echten Ereignis.
- Feingranulares Lazy-Loading auch für sichtbare/interaktive Komponenten.

**KoliBri-Einschätzung:** der Listener-Posten (ADR-021: ~29 Listener je Host) hat hier sein Referenz-Muster — **globale Delegation + statisch analysierte Lazy-Handler** ist die solide Variante des bei KoliBri entkräfteten deferred-Ansatzes (deferred = dynamisch zur ersten Nutzung; Qwik = compile-time analysierte Lazy-Module). Für KoliBri ohne Architektur-Bruch nicht 1:1 übertragbar (ADR-021 verlangt native Event-Semantik je Element), aber als Issue-Diskussions-Referenz für die Listener-Kosten nutzbar.

Quellen: [Resumable — Qwik Docs](https://qwik.dev/docs/concepts/resumable), [Qwikloader — Qwik Docs](https://qwik.dev/docs/advanced/qwikloader), [Resumability Explained](https://blog.codercops.com/blog/qwik-2-resumability-explained)

## Die drei tragenden Insights für KoliBri

1. **Update-Coalescing fehlt:** Preact und Lit bündeln je Frame/Microtask — KoliBri rendert je `@Watch` synchron. Ein Host-Ebenen-Batch wäre der verbleibende, prüfbare Render-Pass-Hebel.
2. **Prop→DOM direkt statt Sammel-Spread:** Solid/Svelte zeigen den Weg „kein Re-Resolve je Render" — `resolveFcProps` (je Render-Pass shallow Spread) wäre der nächste kleine Posten nach der Cache-Kette.
3. **Architektur-Referenzen für den ADR-Dialog:** Lit (Schicht-Frage) und Qwik (Listener-Kosten) sind die Belege, dass die schnelleren Modelle existieren — beides heißt aber Framework-Design-Wechsel, kein Bugfix.
