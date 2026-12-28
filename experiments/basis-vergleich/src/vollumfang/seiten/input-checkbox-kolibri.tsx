import { KolInputCheckbox } from '@public-ui/react';
import { kolibriSeite } from '../../ein-theme-ce/geruest';
import { Anwendung } from './generisch';
import { pruef } from './pruef/input-checkbox';

void kolibriSeite('Baustein', '', <Anwendung pruef={pruef} baustein={KolInputCheckbox as any} unterstrich />);
