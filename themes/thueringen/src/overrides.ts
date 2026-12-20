import type { FinkThemeTools } from '@fink-ui/components';

/**
 * Buttons des Thüringen-CD (Bootstrap-artig, Werte aus .btn-primary/.btn-secondary/.btn-danger):
 * Primary gefüllt in Petrol mit heller Schrift, Secondary/normal als Tonfläche (color.secondary)
 * mit Textfarbe, Danger in der dunklen Signalstufe mit heller Schrift. Schriftgewicht 700
 * (Bold-Schnitt des Originals).
 */
const buttons = (b: '.kol-button' | '.kol-link') => `
@layer kol-theme-component {
	${b}__text {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${b}--primary {
		--text-background-color: var(--fink-color-primary);
		--text-border-color: var(--fink-color-primary);
		--text-color: var(--fink-color-light);
	}
	${b}--secondary,
	${b}--normal {
		--text-background-color: var(--fink-color-secondary);
		--text-border-color: var(--fink-color-secondary);
		--text-color: var(--fink-color-text);
	}
	${b}--danger {
		--text-background-color: var(--fink-color-danger);
		--text-border-color: var(--fink-color-danger);
		--text-color: var(--fink-color-light);
	}
}`;

/**
 * Stil-Adaption „Thüringer Ministerium für Wirtschaft, Wissenschaft und Digitale Gesellschaft“:
 * Petrol als Primärfarbe, Koralle als Signalrot, graue Seitenfläche mit weißen Komponenten,
 * 2px-Radien, gestrichelter Fokusring in Signalrot, Source Sans Pro, schwarze besuchte Links.
 * Keine öffentliche Design-System-Dokumentation — Werte aus dem kompilierten CSS von
 * wirtschaft.thueringen.de (TYPO3-Bundle, Stand November 2025); Dark-Werte abgeleitet
 * (Einzelbegründungen in packages/tokens/src/tokens/themes/thueringen.json).
 *
 * Erste Marke, die vollständig über die Fidelity-Bauklötze gestylt ist: slimInputs (2px),
 * focusForm (dashed 2px, offset 2px — das Signaturmerkmal des Originals), linkStyle (dauerhaft
 * unterstrichen), navStates (aktiver Eintrag in Petrol), switchShape (Track 2px via
 * control.switch-track).
 */
export const thueringenOverrides = (tools: FinkThemeTools) => {
	const {
		INPUT_COMPONENTS,
		focusColor,
		focusForm,
		forComponents,
		linkStyle,
		mergeOverrides,
		navStates,
		neutralTableHeader,
		sharedOverrides,
		slimInputs,
		switchShape,
		tintedAlert,
	} = tools;
	return mergeOverrides(sharedOverrides, forComponents(INPUT_COMPONENTS, slimInputs('var(--fink-radius-md)')), {
		GLOBAL: `${focusColor}${focusForm({ width: '2px', style: 'dashed', offset: '2px' })}`,
		'KOL-BUTTON': buttons('.kol-button'),
		'KOL-LINK-BUTTON': buttons('.kol-link'),
		/* Inhaltslinks sind im Original dauerhaft unterstrichen (nav- und tasto-seitig: none). */
		'KOL-LINK': linkStyle('always'),
		/* Aktiver Nav-Eintrag: Original setzt Petrol als Signalfarbe der Kante. */
		'KOL-NAV': navStates('var(--fink-color-primary)'),
		/* Switch: kein Original-Vorbild — Track folgt der 2px-Formensprache (control.switch-track). */
		'KOL-INPUT-CHECKBOX': switchShape(),
		'KOL-TABLE-STATELESS': neutralTableHeader('var(--fink-color-mute)'),
		'KOL-TABLE-STATEFUL': neutralTableHeader('var(--fink-color-mute)'),
		'KOL-ALERT': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}
${tintedAlert}`,
		'KOL-CARD': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
	.kol-card {
		border-color: var(--fink-color-mute-variant);
		box-shadow: none;
	}
}`,
		'KOL-BADGE': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}`,
		'KOL-MODAL': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
}`,
		'KOL-DRAWER': `
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
}`,
	});
};
