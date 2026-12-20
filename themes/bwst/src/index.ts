import type { FinkThemeModule } from '@fink-ui/components';
import { BWSt } from '@public-ui/theme-bwst';
import info from './info';

/*
 * Offizielles KoliBri-Theme bwst, Styling 1:1; Fink ergänzt Kontrast-Korrekturen und die Icon-Schriften. Das Paket hängt
 * nur an @fink-ui/components; die Werkzeuge zum Bauen reicht die Website beim Laden ein.
 */
export default (({ defineFinkTheme }) => defineFinkTheme({ ...info, base: BWSt })) satisfies FinkThemeModule;
