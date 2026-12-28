/** Beschriftung mit Sprachabschnitten und Überschrift nach Ebene (0 = keine Überschrift), für die React-Basen. */
import type { ReactNode } from 'react';
import type { Beschriftung } from '../input-text/logik';

export const Text = ({ label }: { label: Beschriftung }) => (typeof label === 'string' ? <>{label}</> : <>{label.map((s, i) => <span key={i} lang={s.lang}>{s.text}</span>)}</>);

export function Ueberschrift({ level = 0, children, ...rest }: { level?: number; id?: string; className?: string; children: ReactNode }) {
	const Tag = (level >= 1 && level <= 6 ? `h${level}` : 'strong') as 'h2';
	return (
		<Tag {...rest}>
			{children}
		</Tag>
	);
}
