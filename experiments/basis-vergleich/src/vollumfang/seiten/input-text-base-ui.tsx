import { baseUiSeite } from '../../stichprobe/geruest-base-ui';
import { Textfeld } from '../input-text/base-ui';
import { Anwendung } from './react';

baseUiSeite('Textfeld', '', <Anwendung feld={(p, expert) => <Textfeld {...(p as any)} ref={(f) => void (f && (window.feld = f))}>{expert}</Textfeld>} />);
