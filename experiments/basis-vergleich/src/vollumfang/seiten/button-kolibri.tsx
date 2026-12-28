import { KolButton } from '@public-ui/react';
import { kolibriSeite } from '../../ein-theme-ce/geruest';
import { Anwendung } from './generisch';
import { pruef } from './pruef/button';

void kolibriSeite('Baustein', '', <Anwendung pruef={pruef} baustein={KolButton as any} unterstrich />);
