/**
 * Matomo-Statistik der Showcase (stats.modevel.de, eigene Instanz, keine Weitergabe an Dritte).
 * Die Messung läuft erst nach ausdrücklicher Zustimmung über das Cookie-Banner: Ohne Entscheidung
 * oder bei Ablehnen wird weder das Skript geladen noch ein Request geschickt und keine Cookies
 * gesetzt. Die Wahl liegt im localStorage und ist über „Cookie-Einstellungen“ in der Fußzeile änderbar.
 */

export type Consent = 'granted' | 'denied';

const CONSENT_KEY = 'fink-consent';
const MATOMO_URL = 'https://stats.modevel.de/';
/** Website-ID der Showcase in der Matomo-Instanz (muss dort einmalig angelegt sein). */
const MATOMO_SITE_ID = '1';
/** Cookie-Präfixe, die Matomo setzt und die beim Widerruf wieder entfernt werden. */
const MATOMO_COOKIE_PREFIXES = ['_pk_', 'mtm_'];

type MatomoWindow = Window & { _paq?: unknown[][] };

const paq = (): unknown[][] => {
	const w = window as MatomoWindow;
	w._paq ??= [];
	return w._paq;
};

export const readConsent = (): Consent | undefined => {
	try {
		const value = localStorage.getItem(CONSENT_KEY);
		return value === 'granted' || value === 'denied' ? value : undefined;
	} catch {
		// ohne Speicher fragt das Banner bei jedem Besuch neu
		return undefined;
	}
};

/** Speichert die Entscheidung; Ablehnen stoppt eine laufende Messung sofort. */
export const saveConsent = (consent: Consent) => {
	try {
		localStorage.setItem(CONSENT_KEY, consent);
	} catch {
		// ohne Speicher gilt die Entscheidung bis zum Neuladen
	}
	if (consent === 'denied') stopTracking();
};

/** Entfernt die gespeicherte Wahl, damit das Banner neu fragt; eine laufende Messung läuft weiter. */
export const resetConsent = () => {
	try {
		localStorage.removeItem(CONSENT_KEY);
	} catch {
		// ignorieren
	}
};

let currentTracking: (() => void) | undefined;

/**
 * Lädt matomo.js einmalig und trackt Seitenwechsel des Hash-Routers als Pageviews.
 * Idempotent: StrictMode und mehrfache Aufrufe starten die Messung nur einmal.
 */
export const startTracking = () => {
	if (currentTracking) return;
	const track = () => {
		paq().push(['setCustomUrl', window.location.href]);
		paq().push(['setDocumentTitle', document.title]);
		paq().push(['trackPageView']);
	};
	// Reihenfolge wie im Matomo-Standard-Snippet; die Warteschlange verarbeitet matomo.js beim Laden.
	paq().push(['setSiteId', MATOMO_SITE_ID]);
	paq().push(['trackPageView']);
	paq().push(['enableLinkTracking']);
	const script = document.createElement('script');
	script.async = true;
	script.src = `${MATOMO_URL}matomo.js`;
	document.head.append(script);
	window.addEventListener('hashchange', track);
	currentTracking = track;
};

/** Stoppt die Pageviews der laufenden Sitzung und entfernt die gesetzten Matomo-Cookies. */
const stopTracking = () => {
	if (!currentTracking) return;
	window.removeEventListener('hashchange', currentTracking);
	currentTracking = undefined;
	forgetVisitor();
};

/** Läuft nur, wenn die Messung in dieser Sitzung bereits gestartet wurde. */
const forgetVisitor = () => {
	if (!document.cookie.includes('_pk_') && !document.cookie.includes('mtm_')) return;
	for (const cookie of document.cookie.split(';')) {
		const name = cookie.split('=')[0]?.trim();
		if (name && MATOMO_COOKIE_PREFIXES.some((prefix) => name.startsWith(prefix))) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
	}
};
