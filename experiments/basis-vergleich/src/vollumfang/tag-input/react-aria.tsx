/** Tag-Eingabe auf React Aria: Textfeld der Basis, Tags als TagGroup (mit Pfeiltasten begehbar, Entf entfernt). */
import { Button, Tag, TagGroup, TagList } from 'react-aria-components';
import { Textfeld } from '../input-text/react-aria';
import { TEXTE, type Eigenschaften } from './logik';
import { TagEingabe, type ListeProps } from './react';

const Tags = ({ p, werte, entferne }: ListeProps) => (
	<TagGroup aria-label={TEXTE.ausgewaehlt(p.label)} onRemove={p.disabled ? undefined : (keys) => keys.forEach((k) => entferne(String(k)))}>
		<TagList className="ti-liste">
			{werte.map((v) => (
				<Tag key={v} id={v} textValue={v} className="ti-tag">
					{v}
					<Button slot="remove" className="vu-knopf" aria-label={TEXTE.entfernen(v)} isDisabled={p.disabled}>
						<span aria-hidden="true">✕</span>
					</Button>
				</Tag>
			))}
		</TagList>
	</TagGroup>
);

export const Baustein = (p: Eigenschaften) => <TagEingabe {...p} Textfeld={Textfeld} Tags={Tags} />;
