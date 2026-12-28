/** Symbolknopf mit dem Tooltip der jeweiligen Basis, für die React-Basen. */
import type { Ref } from 'react';
import type { Tipp } from '../input-text/teile';

export function Knopf({ Tipp, text, zeichen, onClick, knopfRef, className = '' }: { Tipp: Tipp; text: string; zeichen: string; onClick: () => void; knopfRef?: Ref<HTMLButtonElement>; className?: string }) {
	return (
		<Tipp text={text} align="top">
			<button ref={knopfRef} type="button" className={`vu-knopf ${className}`} aria-label={text} onClick={onClick}>
				<span aria-hidden="true">{zeichen}</span>
			</button>
		</Tipp>
	);
}
