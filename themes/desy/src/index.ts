import type { FinkThemeModule } from '@fink-ui/components';
import { DesyV11 } from '@public-ui/theme-desy';
import info from './info';

/*
 * Offizielles KoliBri-Theme desy (Zoll), Styling 1:1; Fink ergänzt Kontrast-Korrekturen und die Icon-Schriften. Das
 * Paket hängt nur an @fink-ui/components; die Werkzeuge zum Bauen reicht die Website beim Laden ein.
 */
export default (({ defineFinkTheme }) => defineFinkTheme({ ...info, base: DesyV11 })) satisfies FinkThemeModule;
