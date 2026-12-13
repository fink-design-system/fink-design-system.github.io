import { defineFinkTheme } from '@fink-ui/theme-default/info';
import { DesyV11 } from '@public-ui/theme-desy';
import info from './info';

/** Offizielles KoliBri-Theme desy (Zoll), Styling 1:1; Fink ergänzt Kontrast-Korrekturen und die Icon-Schriften. */
export default defineFinkTheme({ ...info, base: DesyV11 });
