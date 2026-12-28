import { KolTableStateful } from '@public-ui/react';
import { kolibriSeite } from '../../ein-theme-ce/geruest';
import { Anwendung } from './generisch';
import { pruef } from './pruef/table-stateful';

void kolibriSeite('Baustein', '', <Anwendung pruef={pruef} baustein={KolTableStateful as any} unterstrich />);
