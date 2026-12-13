/*
 * Meldet das Fink-Theme an, sobald das Modul geladen ist: `import '@fink-ui/theme-default/auto';` vor
 * defineCustomElements() bzw. vor dem Start des Adapters (FinkProvider, Plugin, Angular-Bootstrap).
 */
import { registerFinkTheme } from '@fink-ui/components/dist/themes.mjs';
import { FINK_DEFAULT_THEME } from './index.js';

void registerFinkTheme(FINK_DEFAULT_THEME);
