import { KolCombobox } from '@public-ui/react';
import { kolibriSeite } from '../../ein-theme-ce/geruest';
import { Anwendung } from './generisch';
import { pruef } from './pruef/combobox';

void kolibriSeite('Baustein', '', <Anwendung pruef={pruef} baustein={KolCombobox as any} unterstrich />);
