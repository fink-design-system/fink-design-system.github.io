/** Gemeinsame Anwendung der React-Seiten. Zählt nicht zum Aufwand. */
import { Fragment, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { log } from '../../stichprobe/ereignis';
import { DETAILS, START, mitRueckrufen, type Props } from './pruefstand';

export function Anwendung({ feld }: { feld: (p: Props, expert: ReactNode) => ReactNode }) {
	const [props, setProps] = useState<Props>(START);
	window.setze = (p) => flushSync(() => setProps((alt) => ({ ...alt, ...p })));
	const { expert, neu, ...rest } = props;
	return (
		<form
			noValidate
			onSubmit={(e) => {
				e.preventDefault();
				log('submit', null);
			}}
		>
			<Fragment key={neu}>{feld(mitRueckrufen(rest), expert ? <span slot="expert">{expert}</span> : null)}</Fragment>
			<button type="submit" className="pruef-button">
				Weiter
			</button>
			<p id={DETAILS.id}>{DETAILS.text}</p>
			<input type="hidden" id="spiegel" />
		</form>
	);
}
