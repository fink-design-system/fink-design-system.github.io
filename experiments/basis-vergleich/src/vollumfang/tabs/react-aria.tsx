/** Reiter auf React Aria: Tabs, TabList, Tab, TabPanel; der Tooltip wird an den Reiter gehängt. */
import { Children, useRef, useState } from 'react';
import { Tab, TabList, TabPanel, Tabs, Tooltip, TooltipTriggerStateContext } from 'react-aria-components';
import { klassen, type Reiter } from './logik';
import { Inhalt, Neu, useReiter, type TabsProps } from './react';

/** TooltipTrigger passt nicht um Einträge einer Sammlung: der Tooltip bekommt Auslöser und Zustand selbst. */
function ReiterKnopf({ reiter, index }: { reiter: Reiter; index: number }) {
	const ref = useRef<HTMLDivElement>(null);
	const [offen, setOffen] = useState(false);
	// Ohne TooltipTrigger verlangt Tooltip den Zustand aus dem Kontext.
	const zustand = { isOpen: offen, open: () => setOffen(true), close: () => setOffen(false), shouldSkipAnimation: false };
	return (
		<>
			<Tab ref={ref} id={index} className="tb-reiter" aria-label={reiter._hideLabel ? reiter._label : undefined} onHoverChange={setOffen} onFocus={() => setOffen(true)} onBlur={() => setOffen(false)}>
				<Inhalt reiter={reiter} />
			</Tab>
			{reiter._hideLabel && (
				<TooltipTriggerStateContext.Provider value={zustand}>
					<Tooltip triggerRef={ref} className="vu-tipp" placement={reiter._tooltipAlign ?? 'top'} offset={8}>
						{reiter._label}
					</Tooltip>
				</TooltipTriggerStateContext.Provider>
			)}
		</>
	);
}

export function Baustein(p: TabsProps) {
	const t = useReiter(p);
	return (
		<div ref={t.wurzel} className={klassen(p)}>
			<Tabs
				className="tb-rahmen"
				selectedKey={t.wahl}
				onSelectionChange={(k) => t.waehle(Number(k))}
				keyboardActivation={p.behavior === 'select-manual' ? 'manual' : 'automatic'}
				disabledKeys={p.tabs.flatMap((r, i) => (r._disabled ? [i] : []))}
			>
				<div className="tb-kopf">
					<TabList className="tb-liste" aria-label={p.label}>
						{p.tabs.map((r, i) => (
							<ReiterKnopf key={i} reiter={r} index={i} />
						))}
					</TabList>
					<Neu p={p} />
				</div>
				{Children.toArray(p.children).map((kind, i) => (
					<TabPanel key={i} id={i} className="tb-flaeche">
						{kind}
					</TabPanel>
				))}
			</Tabs>
		</div>
	);
}
