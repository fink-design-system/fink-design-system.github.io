import { arkSeite } from '../../stichprobe/geruest-ark';
import { Textfeld } from '../input-text/ark';
import { Anwendung } from './react';

arkSeite('Textfeld', '', <Anwendung feld={(p, expert) => <Textfeld {...(p as any)} ref={(f) => void (f && (window.feld = f))}>{expert}</Textfeld>} />);
