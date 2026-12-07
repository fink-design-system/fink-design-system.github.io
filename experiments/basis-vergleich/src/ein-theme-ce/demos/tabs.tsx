/** Anwendung von Tabs auf KoliBri pur mit React-Adapter. Prüfstand. */
import { KolTabs } from '@public-ui/react-v19';
import { REITER } from '../../stichprobe/tabs/vorgabe';

export function TabsDemo() {
	return (
		<KolTabs _label={REITER.label} _tabs={REITER.reiter.map((reiter) => ({ _label: reiter.label, _disabled: reiter.disabled }))}>
			{REITER.inhalte.map((text, i) => (
				<div key={i}>{text}</div>
			))}
		</KolTabs>
	);
}
