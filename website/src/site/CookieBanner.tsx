import { t } from '../i18n';
import type { Consent } from './analytics';

/**
 * Cookie-Banner für die Matomo-Statistik: offen, bis im Cookie-Banner eine Entscheidung gespeichert
 * ist (analytics.ts). Beide Knöpfe sind gleichwertig gestaltet — keine Dark Patterns.
 */
export function CookieBanner({ open, onChoose }: { open: boolean; onChoose: (consent: Consent) => void }) {
	if (!open) return null;
	return (
		<div className="cookie-banner" role="region" aria-label={t('Datenschutz-Einstellungen')}>
			<p className="cookie-banner-text">
				{t(
					'Diese Website misst die Nutzung der Seiten mit einer eigenen Matomo-Statistik (stats.modevel.de, ohne Weitergabe an Dritte). Die Messung wird erst nach Ihrer Zustimmung geladen; bei Ablehnen werden keine Statistik-Cookies gesetzt und nichts geladen.',
				)}
			</p>
			<div className="cookie-banner-actions">
				<button type="button" className="cookie-banner-button" onClick={() => onChoose('granted')}>
					{t('Zustimmen')}
				</button>
				<button type="button" className="cookie-banner-button" onClick={() => onChoose('denied')}>
					{t('Ablehnen')}
				</button>
			</div>
		</div>
	);
}
