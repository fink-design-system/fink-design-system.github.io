import { KolDialog } from '@public-ui/react';
import { kolibriSeite } from '../../ein-theme-ce/geruest';
import { Anwendung } from './generisch';
import { pruef } from './pruef/dialog';

void kolibriSeite('Baustein', '', <Anwendung pruef={pruef} baustein={KolDialog as any} unterstrich />);
