import { defineFinkTheme, hostOverrides } from '@fink-ui/theme-default/info';
import info from './info';

/** Das KoliBri-Default-Theme zum Vergleich: unverändert bis auf transparente Hosts und das Logo im Dunkelmodus. */
export default defineFinkTheme({ ...info, base: 'kolibri', overrides: hostOverrides });
