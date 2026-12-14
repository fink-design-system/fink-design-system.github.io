import '@fink-ui/react/fink.css';
import '@fink-ui/theme-default/fink.css';
// Codicons im Light DOM (Navigation, Kompositionen): Icon-Klassen auch im Dokument.
import '@fink-ui/theme-default/assets/icon-fonts/icon-fonts.css';
import { i18n, language, t } from './i18n';
import './styles/site.css';

import { FinkProvider, registerFinkTheme } from '@fink-ui/react';
import { FINK_DEFAULT_THEME } from '@fink-ui/theme-default';
import { withFontAwesome } from '@fink-ui/theme-default/icons/fontawesome';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { applyBaseSiteTokens } from './site/siteTokens';
import { preloadStoredTheme } from './themes';

// Die Bibliothek bringt kein Theme mit: Die Website meldet das Fink-Theme an, bevor der Provider KoliBri registriert.
// Mit Font Awesome (Opt-in), weil Katalog und Beispiele Icons wie `fa-solid fa-star` zeigen.
void registerFinkTheme(withFontAwesome(FINK_DEFAULT_THEME));
// Die Seitenstyles nutzen die Tokens im Light DOM; die Website setzt sie selbst auf :root (App-Layer, ADR-15).
applyBaseSiteTokens(FINK_DEFAULT_THEME.info.name, FINK_DEFAULT_THEME.css);
// Ein gespeichertes anderes Theme wird vor dem ersten Rendern als Modul geladen.
await preloadStoredTheme();

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<FinkProvider
			defaultColorScheme="light"
			defaultLanguage={language}
			onLanguageChange={(lng) => void i18n.changeLanguage(lng)}
			fallback={<div className="boot">{t('Fink Design System wird geladen')}</div>}
		>
			<App />
		</FinkProvider>
	</StrictMode>,
);
