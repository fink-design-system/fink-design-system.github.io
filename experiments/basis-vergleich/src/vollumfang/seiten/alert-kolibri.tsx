import { KolAlert } from '@public-ui/react';
import { kolibriSeite } from '../../ein-theme-ce/geruest';
import { Anwendung } from './generisch';
import { pruef } from './pruef/alert';

void kolibriSeite('Baustein', '', <Anwendung pruef={pruef} baustein={KolAlert as any} unterstrich />);
