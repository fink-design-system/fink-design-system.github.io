import { KolInputText } from '@public-ui/react';
import { kolibriSeite } from '../../ein-theme-ce/geruest';
import { Anwendung } from './react';

const unterstrich = (p: Record<string, unknown>) => Object.fromEntries(Object.entries(p).map(([k, v]) => [`_${k}`, v]));

void kolibriSeite('Textfeld', '', <Anwendung feld={(p, expert) => (<KolInputText {...(unterstrich(p) as any)} ref={(f: unknown) => void (f && (window.feld = f))}>{expert}</KolInputText>)} />);
