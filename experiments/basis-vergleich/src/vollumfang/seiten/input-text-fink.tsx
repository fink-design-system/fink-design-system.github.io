import { FinkInputText } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './react';

const unterstrich = (p: Record<string, unknown>) => Object.fromEntries(Object.entries(p).map(([k, v]) => [`_${k}`, v]));

finkSeite('Textfeld', '', <Anwendung feld={(p, expert) => (<FinkInputText {...(unterstrich(p) as any)} ref={(f: unknown) => void (f && (window.feld = f))}>{expert}</FinkInputText>)} />);
