import { reactAriaSeite } from '../../stichprobe/geruest-react-aria';
import { Textfeld } from '../input-text/react-aria';
import { Anwendung } from './react';

reactAriaSeite('Textfeld', '', <Anwendung feld={(p, expert) => <Textfeld {...(p as any)} ref={(f) => void (f && (window.feld = f))}>{expert}</Textfeld>} />);
