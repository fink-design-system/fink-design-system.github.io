import type { ReactNode } from 'react';
import { Tabs } from '@ark-ui/react';

export interface TabsProps {
	label: string;
	tabs: { label: string; disabled?: boolean }[];
	onSelect?: (index: number) => void;
	/** Inhaltsflächen in der Reihenfolge der Reiter. */
	children: ReactNode[];
}

/** Tabs auf Ark UI: TabsRoot mit deaktiviertem Reiter; die Auswahl wandert mit den Pfeiltasten mit. */
export function TabsBaustein({ label, tabs, onSelect, children }: TabsProps) {
	return (
		<Tabs.Root defaultValue="0" onValueChange={(e) => onSelect?.(Number(e.value))}>
			<Tabs.List className="sp-tablist" aria-label={label}>
				{tabs.map((reiter, index) => (
					<Tabs.Trigger key={index} className="sp-tab" value={String(index)} disabled={reiter.disabled}>
						{reiter.label}
					</Tabs.Trigger>
				))}
			</Tabs.List>
			{children.map((inhalt, index) => (
				<Tabs.Content key={index} className="sp-panel" value={String(index)}>
					{inhalt}
				</Tabs.Content>
			))}
		</Tabs.Root>
	);
}
