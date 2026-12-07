import type { ReactNode } from 'react';
import { Tab, TabList, TabPanel, Tabs } from 'react-aria-components';

export interface TabsProps {
	label: string;
	tabs: { label: string; disabled?: boolean }[];
	onSelect?: (index: number) => void;
	/** Inhaltsflächen in der Reihenfolge der Reiter. */
	children: ReactNode[];
}

/** Tabs auf React Aria: TabList mit deaktiviertem Reiter; die Auswahl wandert mit den Pfeiltasten mit. */
export function TabsBaustein({ label, tabs, onSelect, children }: TabsProps) {
	return (
		<Tabs defaultSelectedKey="0" onSelectionChange={(key) => onSelect?.(Number(key))}>
			<TabList className="sp-tablist" aria-label={label}>
				{tabs.map((reiter, index) => (
					<Tab key={index} id={index} className="sp-tab" isDisabled={reiter.disabled}>
						{reiter.label}
					</Tab>
				))}
			</TabList>
			{children.map((inhalt, index) => (
				<TabPanel key={index} id={index} className="sp-panel">
					{inhalt}
				</TabPanel>
			))}
		</Tabs>
	);
}
