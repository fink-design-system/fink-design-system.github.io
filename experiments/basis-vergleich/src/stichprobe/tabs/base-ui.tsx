import type { ReactNode } from 'react';
import { Tabs } from '@base-ui/react';

export interface TabsProps {
	label: string;
	tabs: { label: string; disabled?: boolean }[];
	onSelect?: (index: number) => void;
	/** Inhaltsflächen in der Reihenfolge der Reiter. */
	children: ReactNode[];
}

/**
 * Tabs auf Base UI. activateOnFocus schaltet den Reiter mit den Pfeiltasten sofort um, wie die Vorgabe;
 * Base UI verlangt sonst zusätzlich Enter oder Leertaste.
 */
export function TabsBaustein({ label, tabs, onSelect, children }: TabsProps) {
	return (
		<Tabs.Root defaultValue={0} onValueChange={(wert) => onSelect?.(Number(wert))}>
			<Tabs.List className="sp-tablist" aria-label={label} activateOnFocus>
				{tabs.map((reiter, index) => (
					<Tabs.Tab key={index} className="sp-tab" value={index} disabled={reiter.disabled}>
						{reiter.label}
					</Tabs.Tab>
				))}
			</Tabs.List>
			{children.map((inhalt, index) => (
				<Tabs.Panel key={index} className="sp-panel" value={index}>
					{inhalt}
				</Tabs.Panel>
			))}
		</Tabs.Root>
	);
}
