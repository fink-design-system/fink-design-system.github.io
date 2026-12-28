/** Seitenblätterung auf Ark UI: Pagination liefert Seitenliste, Knöpfe und Zustände. */
import { Pagination } from '@ark-ui/react';
import { Hinweisblase } from '../basis/tipp-ark';
import { KNOEPFE, TEXTE, sichtbar, zahl, ziel, type Eigenschaften, type Richtung } from './logik';
import { Rahmen, useBlaettern } from './react';

const AUSLOESER = { first: Pagination.FirstTrigger, previous: Pagination.PrevTrigger, next: Pagination.NextTrigger, last: Pagination.LastTrigger };

export function Baustein(p: Eigenschaften) {
	const s = useBlaettern(p);
	const richtung = (r: Richtung) => {
		const Ausloeser = AUSLOESER[r];
		return (
			sichtbar(p, r) && (
				<Hinweisblase text={KNOEPFE[r][0]} align={p.tooltipAlign ?? 'top'}>
					<Ausloeser className="vu-knopf" aria-label={KNOEPFE[r][0]} onClick={(e) => s.gehe(e.nativeEvent, ziel(r, s.seite, s.anzahl))}>
						<span aria-hidden="true">{KNOEPFE[r][1]}</span>
					</Ausloeser>
				</Hinweisblase>
			)
		);
	};
	return (
		<Rahmen p={p} s={s}>
			<Pagination.Root
				className="pg-liste"
				count={p.max}
				pageSize={s.groesse}
				page={s.seite}
				siblingCount={p.siblingCount ?? 1}
				boundaryCount={p.boundaryCount ?? 1}
				translations={{ rootLabel: p.label || TEXTE.label, itemLabel: ({ page }) => zahl(page) }}
				asChild
			>
				<div>
					{richtung('first')}
					{richtung('previous')}
					<Pagination.Context>
						{(api) =>
							api.pages.map((e, i) =>
								e.type === 'ellipsis' ? (
									<Pagination.Ellipsis key={`l${i}`} index={i} aria-hidden="true">
										…
									</Pagination.Ellipsis>
								) : (
									<Pagination.Item key={e.value} {...e} className="vu-knopf" aria-description={`${TEXTE.seite} ${zahl(e.value)}`} onClick={e.value === s.seite ? undefined : (ev) => s.gehe(ev.nativeEvent, e.value)}>
										{zahl(e.value)}
									</Pagination.Item>
								),
							)
						}
					</Pagination.Context>
					{richtung('next')}
					{richtung('last')}
				</div>
			</Pagination.Root>
		</Rahmen>
	);
}
