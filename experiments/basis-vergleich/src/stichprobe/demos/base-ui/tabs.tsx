/** Anwendung von Tabs auf base-ui. Prüfstand, zählt nicht zum Aufwand. */
import { TabsBaustein } from '../../tabs/base-ui';
import '../../tabs/base-ui.css';
import { REITER } from '../../tabs/vorgabe';
import { log } from '../../ereignis';

export function TabsDemo() {
	return (
		<TabsBaustein label={REITER.label} tabs={REITER.reiter} onSelect={(index) => log('tab', index)}>
			{REITER.inhalte.map((text) => (
				<div key={text}>{text}</div>
			))}
		</TabsBaustein>
	);
}
