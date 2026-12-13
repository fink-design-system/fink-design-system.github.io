import { defineFinkTheme } from '@fink-ui/theme-default/info';
import { DesyV11 } from '@public-ui/theme-desy';
import { themeInfo } from './catalog';

/** Offizielles KoliBri-Theme desy (Zoll), Styling 1:1; Fink ergänzt Kontrast-Korrekturen und die Icon-Schriften. */
export default defineFinkTheme({ ...themeInfo('desy'), base: DesyV11 });
