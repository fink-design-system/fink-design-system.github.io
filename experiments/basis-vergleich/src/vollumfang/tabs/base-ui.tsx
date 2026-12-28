/** Reiter auf Base UI: Tabs, dazu Tooltip am Reiter. */
import { Tabs, Tooltip } from '@base-ui/react';
import { Children } from 'react';
import { klassen, pfeiltaste, type Reiter } from './logik';
import { Inhalt, Neu, useReiter, type TabsProps } from './react';

function ReiterKnopf({ reiter, index }: { reiter: Reiter; index: number }) {
	const knopf = (
		<Tabs.Tab value={index} disabled={reiter._disabled} className="tb-reiter" aria-label={reiter._hideLabel ? reiter._label : undefined}>
			<Inhalt reiter={reiter} />
		</Tabs.Tab>
	);
	return reiter._hideLabel ? (
		<Tooltip.Root>
			<Tooltip.Trigger delay={300} render={knopf} />
			<Tooltip.Portal>
				<Tooltip.Positioner side={reiter._tooltipAlign ?? 'top'} sideOffset={8}>
					<Tooltip.Popup className="vu-tipp">{reiter._label}</Tooltip.Popup>
				</Tooltip.Positioner>
			</Tooltip.Portal>
		</Tooltip.Root>
	) : (
		knopf
	);
}

export function Baustein(p: TabsProps) {
	const t = useReiter(p);
	return (
		<div ref={t.wurzel} className={klassen(p)}>
			<Tabs.Root className="tb-rahmen" value={t.wahl} onValueChange={(w) => t.waehle(Number(w))}>
				<div className="tb-kopf">
					<Tabs.List className="tb-liste" aria-label={p.label} onKeyDownCapture={(e) => pfeiltaste(e.nativeEvent, e.currentTarget, document.activeElement, p.behavior === 'select-manual')}>
						{p.tabs.map((r, i) => (
							<ReiterKnopf key={i} reiter={r} index={i} />
						))}
					</Tabs.List>
					<Neu p={p} />
				</div>
				{Children.toArray(p.children).map((kind, i) => (
					<Tabs.Panel key={i} value={i} className="tb-flaeche">
						{kind}
					</Tabs.Panel>
				))}
			</Tabs.Root>
		</div>
	);
}
