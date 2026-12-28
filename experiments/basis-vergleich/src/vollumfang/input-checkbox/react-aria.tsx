/** Kontrollkästchen auf React Aria: Checkbox. */
import { Checkbox } from 'react-aria-components';
import { Hinweisblase } from '../basis/tipp-react-aria';
import { Info } from '../basis/info-react-aria';
import { Beschriftung, Rahmen, Zeichen, useKaestchen, type KaestchenProps } from './react';

export function Baustein(p: KaestchenProps) {
	const z = useKaestchen(p);
	// Mit Maus oder Finger unterdrückt React Aria den nativen Klick am Kästchen; Tastatur und Hilfsmittel lösen ihn aus.
	const klick = (e: { pointerType: string }) => {
		if (!/mouse|touch|pen/.test(e.pointerType)) return;
		const ev = new MouseEvent('click');
		Object.defineProperty(ev, 'target', { value: z.wurzel.current!.querySelector('input[type="checkbox"]') });
		p.on?.onClick?.(ev);
	};
	return (
		<Rahmen p={p} z={z} Tipp={Hinweisblase} Info={Info}>
			<Checkbox className="cb-label" isSelected={z.an} isIndeterminate={z.halb} isDisabled={p.disabled} onChange={z.schalte} onPress={klick}>
				<Zeichen p={p} z={z} />
				<span className={p.hideLabel ? 'tf-nurlesen' : 'cb-text'}>
					<Beschriftung p={p} />
				</span>
			</Checkbox>
		</Rahmen>
	);
}
