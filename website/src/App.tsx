import { FinkAppShell, FinkBackToTop, FinkKolibri, FinkNav, FinkVersion } from '@fink-ui/react';
import { useEffect, useMemo, useState } from 'react';
import { findComposition } from './compositions';
import { t } from './i18n';
import { Compare } from './pages/Compare';
import { ComponentDetail } from './pages/ComponentDetail';
import { ComponentsIndex } from './pages/ComponentsIndex';
import { CompositionsIndex } from './pages/CompositionsIndex';
import { Foundations } from './pages/Foundations';
import { GettingStarted } from './pages/GettingStarted';
import { DxReport } from './pages/DxReport';
import { Home } from './pages/Home';
import { PatternDetail } from './pages/PatternDetail';
import { PatternsIndex } from './pages/PatternsIndex';
import { Reuse } from './pages/Reuse';
import { ReuseComposition } from './pages/ReuseComposition';
import { ReuseHeadless } from './pages/ReuseHeadless';
import { ReuseMigration } from './pages/ReuseMigration';
import { ReusePerformance } from './pages/ReusePerformance';
import { navigate, useRoute } from './router';
import { readConsent, resetConsent, saveConsent, startTracking, type Consent } from './site/analytics';
import { CookieBanner } from './site/CookieBanner';
import { GitHubLink } from './site/GitHubLink';
import { KolibriPowered } from './site/KolibriPowered';
import { LanguageToggle } from './site/LanguageToggle';
import { Logo } from './site/Logo';
import { SchemeToggle } from './site/SchemeToggle';
import { ThemeSwitcher } from './site/ThemeSwitcher';
import { FINK_VERSION } from './site/finkVersion';

const NAV_COMPACT_KEY = 'fink-nav-compact';

// Sieben Hauptthemen: Starter gehören zu Getting Started, Theming zu den Grundlagen,
// der Vergleich ist ein Report der KoliBri-Nachnutzung (/reuse/vergleich).
const pages = [
	{ path: '/', label: t('Start'), icon: 'codicon codicon-home' },
	{ path: '/getting-started', label: t('Getting Started'), icon: 'codicon codicon-rocket' },
	{ path: '/foundations', label: t('Grundlagen'), icon: 'codicon codicon-symbol-color' },
	{ path: '/components', label: t('Komponenten'), icon: 'codicon codicon-symbol-misc' },
	{ path: '/patterns', label: t('Patterns'), icon: 'codicon codicon-library' },
	{ path: '/compositions', label: t('Kompositionen'), icon: 'codicon codicon-play' },
	{ path: '/reuse', label: t('KoliBri-Nachnutzung'), icon: 'codicon codicon-references' },
	{ path: '/dx-report', label: t('DX-Report'), icon: 'codicon codicon-book' },
];

function renderPage(route: string) {
	if (route === '/getting-started') return <GettingStarted />;
	if (route === '/foundations') return <Foundations />;
	if (route === '/components') return <ComponentsIndex />;
	if (route.startsWith('/components/')) return <ComponentDetail id={decodeURIComponent(route.slice('/components/'.length))} />;
	if (route === '/patterns') return <PatternsIndex />;
	if (route.startsWith('/patterns/')) return <PatternDetail id={decodeURIComponent(route.slice('/patterns/'.length))} />;
	if (route === '/compositions') return <CompositionsIndex />;
	if (route === '/reuse/vergleich') return <Compare />;
	if (route === '/reuse') return <Reuse />;
	if (route === '/reuse/composition') return <ReuseComposition />;
	if (route === '/reuse/performance') return <ReusePerformance />;
	if (route === '/reuse/migration') return <ReuseMigration />;
	if (route === '/reuse/headless') return <ReuseHeadless />;
	if (route === '/dx-report') return <DxReport />;
	return <Home />;
}

export function App() {
	const route = useRoute();
	const [navOpen, setNavOpen] = useState(false);
	// Kompakte Navigation (nur Symbole) bleibt über Seitenwechsel und Neuladen erhalten.
	const [navCompact, setNavCompact] = useState(() => {
		try {
			return localStorage.getItem(NAV_COMPACT_KEY) === 'true';
		} catch {
			return false;
		}
	});
	const changeNavCompact = (compact: boolean) => {
		setNavCompact(compact);
		try {
			localStorage.setItem(NAV_COMPACT_KEY, String(compact));
		} catch {
			// ohne Speicher gilt die Wahl bis zum Neuladen
		}
	};
	// Cookie-Banner: offen, bis eine Entscheidung gespeichert ist; „Cookie-Einstellungen“ fragt erneut.
	const [consent, setConsent] = useState<Consent | undefined>(() => readConsent());
	useEffect(() => {
		if (consent === 'granted') startTracking();
	}, [consent]);
	const chooseConsent = (choice: Consent) => {
		setConsent(choice);
		saveConsent(choice);
	};
	const openCookieSettings = () => {
		resetConsent();
		setConsent(undefined);
	};
	const links = useMemo(
		() =>
			pages.map((page) => ({
				_label: page.label,
				_href: `#${page.path}`,
				_icons: page.icon,
				_active: page.path === '/' ? route === '/' : route.startsWith(page.path),
			})),
		[route],
	);

	useEffect(() => {
		if (route === '/composition' || route.startsWith('/composition/')) navigate(route.replace('/composition', '/compositions/foerderportal'));
		// Eingestellte Routen auf die sieben Hauptthemen umleiten
		if (route === '/starter') navigate('/getting-started');
		if (route === '/theming') navigate('/foundations');
		if (route === '/compare') navigate('/reuse/vergleich');
	}, [route]);

	useEffect(() => {
		setNavOpen(false);
		const page = [...pages].reverse().find((p) => (p.path === '/' ? route === '/' : route.startsWith(p.path)));
		// Unterseiten der Reports tragen ihren eigenen Titel
		const reportTitle =
			route === '/reuse/composition'
				? t('Zusammensetzung')
				: route === '/reuse/performance'
					? t('Performance')
					: route === '/reuse/migration'
						? t('Migration & Mapping')
						: route === '/reuse/vergleich'
							? t('Vergleich')
							: route === '/reuse/headless'
								? t('Headless-Vergleich')
								: undefined;
		document.title = `${reportTitle ?? page?.label ?? 'Start'} · Fink Design System`;
		window.scrollTo({ top: 0 });
	}, [route]);

	const compositionMatch = route.match(/^\/compositions\/([^/]+)/);
	const composition = compositionMatch ? findComposition(compositionMatch[1]) : undefined;
	const cookieBanner = <CookieBanner open={consent === undefined} onChoose={chooseConsent} />;
	if (composition) {
		const CompositionComponent = composition.app;
		return (
			<>
				<CompositionComponent />
				{cookieBanner}
			</>
		);
	}

	return (
		<>
			<FinkAppShell
				_label={t('Fink Design System')}
				_navLabel={t('Dokumentation')}
				_navOpen={navOpen}
				_navCompact={navCompact}
				onFinkNavToggle={(event) => setNavOpen(event.detail)}
				onFinkNavCompactToggle={(event) => changeNavCompact(event.detail)}
			>
				<Logo slot="brand" />
				<div slot="actions" className="header-tools">
					<FinkVersion _label={FINK_VERSION} className="header-version" />
					<LanguageToggle />
					<ThemeSwitcher />
					<SchemeToggle />
					<GitHubLink />
				</div>
				<FinkNav slot="nav" _label={t('Dokumentation')} _links={links} _hasIconsWhenExpanded />
				{/* Erster Inhalt im Hauptbereich: liegt so in der main-Landmark und verschiebt die Kopfzeile der App Shell nicht. */}
				<div className="site-banner">
					<p className="site-banner-text">
						{t(
							'Fink ist ein Showcase und baut vollständig auf der Technologie von KoliBri auf: KoliBri liefert das Fundament mit Semantik, Verhalten und Barrierefreiheit, Fink zeigt, wie Corporate Design und Anwendungsbausteine obendraufkommen. Weil alles Web Components sind, lässt sich das in jedem webbasierten Projekt robust wiederverwenden.',
						)}
					</p>
					<KolibriPowered />
				</div>
				<div key={route}>{renderPage(route)}</div>
				<FinkBackToTop />
				<span slot="footer" className="site-footer">
					<FinkKolibri _labeled className="site-footer-logo" />
					<span>{t('Fink Design System · Showcase auf Basis von Public UI – KoliBri (EUPL-1.2)')}</span>
					<button type="button" className="cookie-settings-link" onClick={openCookieSettings}>
						{t('Cookie-Einstellungen')}
					</button>
				</span>
			</FinkAppShell>
			{cookieBanner}
		</>
	);
}
