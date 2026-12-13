import type { FinkThemeDefinition, FinkThemeInfo } from '@fink-ui/react';
import amsterdamInfo from '@fink-website/theme-amsterdam/info';
import baloiseInfo from '@fink-website/theme-baloise/info';
import bwstInfo from '@fink-website/theme-bwst/info';
import dbInfo from '@fink-website/theme-db/info';
import desyInfo from '@fink-website/theme-desy/info';
import dyouInfo from '@fink-website/theme-dyou/info';
import finkForestInfo from '@fink-website/theme-fink-forest/info';
import gentInfo from '@fink-website/theme-gent/info';
import infineonInfo from '@fink-website/theme-infineon/info';
import kernInfo from '@fink-website/theme-kern/info';
import kolibriDefaultInfo from '@fink-website/theme-kolibri-default/info';
import porscheInfo from '@fink-website/theme-porsche/info';
import postInfo from '@fink-website/theme-post/info';
import siemensIxInfo from '@fink-website/theme-siemens-ix/info';
import sixInfo from '@fink-website/theme-six/info';
import tegelInfo from '@fink-website/theme-tegel/info';
import telekomInfo from '@fink-website/theme-telekom/info';
import thueringenInfo from '@fink-website/theme-thueringen/info';

export interface ThemeEntry extends FinkThemeInfo {
	/** Lädt das Theme-Paket; erst dann kommen Tokens, Overrides und gegebenenfalls das fremde KoliBri-Theme ins Bundle. */
	load: () => Promise<{ default: FinkThemeDefinition }>;
}

/**
 * Alle Themes der Website außer Fink (das @fink-ui/theme-default liefert): je Design-System ein privates Paket in
 * themes/<name>, geladen erst bei Auswahl. Die Angaben aus `…/info` reichen für Umschalter und Listen, ohne ein Theme zu
 * laden.
 */
export const THEME_CATALOG: ThemeEntry[] = [
	{ ...kolibriDefaultInfo, load: () => import('@fink-website/theme-kolibri-default') },
	{ ...amsterdamInfo, load: () => import('@fink-website/theme-amsterdam') },
	{ ...baloiseInfo, load: () => import('@fink-website/theme-baloise') },
	{ ...dbInfo, load: () => import('@fink-website/theme-db') },
	{ ...dyouInfo, load: () => import('@fink-website/theme-dyou') },
	{ ...gentInfo, load: () => import('@fink-website/theme-gent') },
	{ ...infineonInfo, load: () => import('@fink-website/theme-infineon') },
	{ ...kernInfo, load: () => import('@fink-website/theme-kern') },
	{ ...porscheInfo, load: () => import('@fink-website/theme-porsche') },
	{ ...postInfo, load: () => import('@fink-website/theme-post') },
	{ ...siemensIxInfo, load: () => import('@fink-website/theme-siemens-ix') },
	{ ...sixInfo, load: () => import('@fink-website/theme-six') },
	{ ...tegelInfo, load: () => import('@fink-website/theme-tegel') },
	{ ...telekomInfo, load: () => import('@fink-website/theme-telekom') },
	{ ...thueringenInfo, load: () => import('@fink-website/theme-thueringen') },
	{ ...bwstInfo, load: () => import('@fink-website/theme-bwst') },
	{ ...desyInfo, load: () => import('@fink-website/theme-desy') },
	{ ...finkForestInfo, load: () => import('@fink-website/theme-fink-forest') },
];
