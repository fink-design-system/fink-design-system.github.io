import { defineFinkTheme, hostOverrides } from '@fink-ui/theme-default/info';
import { themeInfo } from './catalog';

/** Das KoliBri-Default-Theme zum Vergleich: unverändert bis auf transparente Hosts und das Logo im Dunkelmodus. */
export default defineFinkTheme({ ...themeInfo('default'), base: 'kolibri', overrides: hostOverrides });
