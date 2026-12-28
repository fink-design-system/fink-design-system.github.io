/** Combobox auf Ark UI. */
import { Combobox, Portal, createListCollection } from '@ark-ui/react';
import { TEXTE } from './logik';
import { Leeren, Vorschlag, useCombobox, type ComboboxProps } from './react';
import { Fuss, LabelInhalt, Zeile } from '../input-text/teile';
import { Info } from '../basis/info-ark';
import { Hinweisblase } from '../basis/tipp-ark';

export function Baustein(props: ComboboxProps) {
	const c = useCombobox(props);
	const { p, z } = c;
	return (
		<div ref={z.wurzel} className={`${z.klassen} cb`}>
			<Combobox.Root
				collection={createListCollection({ items: c.liste })}
				inputValue={z.wert}
				onInputValueChange={(d) => d.reason === 'input-change' && c.tippe(d.inputValue)}
				value={c.liste.includes(z.wert) ? [z.wert] : []}
				onValueChange={(d) => d.value[0] !== undefined && c.waehle(d.value[0])}
				allowCustomValue
				selectionBehavior="preserve"
				disabled={p.disabled}
				required={p.required}
				invalid={c.attribute['aria-invalid'] === 'true'}
				ids={{ input: z.id }}
				lazyMount
				unmountOnExit
			>
				<div className="tf-kopf">
					<Combobox.Label className="tf-label">
						<LabelInhalt p={p} />
					</Combobox.Label>
					{p.infoPopover && !z.expert && <Info p={{ infoPopover: p.infoPopover }} />}
				</div>
				<Combobox.Control className="cb-zeile">
					<Zeile p={p} z={z} Tipp={Hinweisblase}>
						<Combobox.Input {...c.attribute} />
					</Zeile>
					<Leeren c={c} Tipp={Hinweisblase} />
					{!p.disabled && (
						<Combobox.Trigger className="vu-knopf" aria-label={TEXTE.zeigen}>
							<span aria-hidden="true">▾</span>
						</Combobox.Trigger>
					)}
				</Combobox.Control>
				<Fuss p={p} z={z} />
				<Portal>
					<Combobox.Positioner>
						<Combobox.Content className="cb-flaeche cb-liste">
							{c.liste.map((v) => (
								<Combobox.Item key={v} item={v} className="cb-option">
									<Vorschlag text={v} anfrage={c.anfrage} />
								</Combobox.Item>
							))}
						</Combobox.Content>
					</Combobox.Positioner>
				</Portal>
			</Combobox.Root>
		</div>
	);
}
