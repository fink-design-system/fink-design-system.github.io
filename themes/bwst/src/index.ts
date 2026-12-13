import { defineFinkTheme } from '@fink-ui/theme-default/info';
import { BWSt } from '@public-ui/theme-bwst';
import info from './info';

/** Offizielles KoliBri-Theme bwst, Styling 1:1; Fink ergänzt Kontrast-Korrekturen und die Icon-Schriften. */
export default defineFinkTheme({ ...info, base: BWSt });
