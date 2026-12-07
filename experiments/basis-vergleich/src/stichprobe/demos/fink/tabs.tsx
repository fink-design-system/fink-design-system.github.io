/** Anwendung von Tabs auf fink. Prüfstand, zählt nicht zum Aufwand. */
import { FinkTabs } from '@fink-ui/react';
import { REITER } from '../../tabs/vorgabe';
import { log } from '../../ereignis';

export function TabsDemo() {
	return (
		<FinkTabs _label={REITER.label} _tabs={REITER.reiter.map((reiter) => ({ _label: reiter.label, _disabled: reiter.disabled }))} _on={{ onSelect: (_e, index) => log('tab', index) }}>
			{REITER.inhalte.map((text, i) => (
				<div key={i}>{text}</div>
			))}
		</FinkTabs>
	);
}
