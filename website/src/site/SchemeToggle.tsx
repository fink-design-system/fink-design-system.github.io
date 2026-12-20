import { FinkButton, useFink, type FinkColorScheme } from '@fink-ui/react';
import { t } from '../i18n';

const ORDER: FinkColorScheme[] = ['system', 'light', 'dark'];
const ICON: Record<FinkColorScheme, string> = {
	system: 'codicon codicon-device-desktop',
	light: 'codicon codicon-lightbulb',
	dark: 'codicon codicon-circle-large-filled',
};
const NEXT_LABEL: Record<FinkColorScheme, string> = {
	system: t('Helles Farbschema'),
	light: t('Dunkles Farbschema'),
	dark: t('Farbschema System'),
};

/** Ein Button, drei Zustände: Bildschirm (System) → Glühbirne (hell) → gefüllter Kreis (dunkel) → Bildschirm. */
export function SchemeToggle() {
	const { colorScheme, setColorScheme } = useFink();
	const current = ORDER.includes(colorScheme) ? colorScheme : 'system';
	const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
	return (
		<FinkButton
			_label={t('Farbschema wechseln ({{ziel}})', { ziel: NEXT_LABEL[next] })}
			_hideLabel
			_icons={ICON[current]}
			_variant="ghost"
			_on={{ onClick: () => setColorScheme(next) }}
		/>
	);
}
