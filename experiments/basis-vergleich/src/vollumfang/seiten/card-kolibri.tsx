import { KolCard } from '@public-ui/react';
import { kolibriSeite } from '../../ein-theme-ce/geruest';
import { Anwendung } from './generisch';
import { pruef } from './pruef/card';

void kolibriSeite('Baustein', '', <Anwendung pruef={pruef} baustein={KolCard as any} unterstrich />);
