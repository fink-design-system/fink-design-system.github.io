import '@fink-ui/react/fink.css';
import { i18n, language, t } from './i18n';
import './styles/site.css';

import { FinkProvider } from '@fink-ui/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { NoticeProvider } from './site/notice';
import { preloadStoredTheme } from './themes';

// Nur Fink ist in der Bibliothek eingebaut; ein gespeichertes anderes Theme wird vor dem ersten Rendern als Modul geladen.
await preloadStoredTheme();

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<FinkProvider
			defaultColorScheme="light"
			defaultLanguage={language}
			onLanguageChange={(lng) => void i18n.changeLanguage(lng)}
			fallback={<div className="boot">{t('Fink Design System wird geladen')}</div>}
		>
			<NoticeProvider>
				<App />
			</NoticeProvider>
		</FinkProvider>
	</StrictMode>,
);
