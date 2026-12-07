/** Anwendung von Tabs auf ark. Prüfstand, zählt nicht zum Aufwand. */
import { TabsBaustein } from '../../tabs/ark';
import '../../tabs/ark.css';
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
