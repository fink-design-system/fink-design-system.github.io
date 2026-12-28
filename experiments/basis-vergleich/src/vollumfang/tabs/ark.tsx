/** Reiter auf Ark UI: Tabs, dazu Tooltip am Reiter. */
import { Portal, Tabs, Tooltip } from '@ark-ui/react';
import { Children, useId } from 'react';
import { klassen, type Reiter } from './logik';
import { Inhalt, Neu, useReiter, type TabsProps } from './react';

function ReiterKnopf({ reiter, index, id }: { reiter: Reiter; index: number; id: string }) {
	const knopf = (
		<Tabs.Trigger id={id} value={String(index)} disabled={reiter._disabled} className="tb-reiter" aria-label={reiter._hideLabel ? reiter._label : undefined}>
			<Inhalt reiter={reiter} />
		</Tabs.Trigger>
	);
	return reiter._hideLabel ? (
		<Tooltip.Root openDelay={300} ids={{ trigger: id }} positioning={{ placement: reiter._tooltipAlign ?? 'top' }}>
			<Tooltip.Trigger asChild>{knopf}</Tooltip.Trigger>
			<Portal>
				<Tooltip.Positioner>
					<Tooltip.Content className="vu-tipp">{reiter._label}</Tooltip.Content>
				</Tooltip.Positioner>
			</Portal>
		</Tooltip.Root>
	) : (
		knopf
	);
}

export function Baustein(p: TabsProps) {
	const t = useReiter(p);
	const basis = useId();
	return (
		<div ref={t.wurzel} className={klassen(p)}>
			<Tabs.Root
				className="tb-rahmen"
				value={String(t.wahl)}
				onValueChange={(e) => t.waehle(Number(e.value))}
				activationMode={p.behavior === 'select-manual' ? 'manual' : 'automatic'}
				ids={{ trigger: (v: string) => `${basis}-${v}` }}
			>
				<div className="tb-kopf">
					<Tabs.List className="tb-liste" aria-label={p.label}>
						{p.tabs.map((r, i) => (
							<ReiterKnopf key={i} reiter={r} index={i} id={`${basis}-${i}`} />
						))}
					</Tabs.List>
					<Neu p={p} />
				</div>
				{Children.toArray(p.children).map((kind, i) => (
					<Tabs.Content key={i} value={String(i)} className="tb-flaeche">
						{kind}
					</Tabs.Content>
				))}
			</Tabs.Root>
		</div>
	);
}
