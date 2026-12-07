/** Anwendung von Tabs auf react-aria. Prüfstand, zählt nicht zum Aufwand. */
import { TabsBaustein } from '../../tabs/react-aria';
import '../../tabs/react-aria.css';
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
