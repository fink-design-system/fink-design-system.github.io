import { KolTabs } from '@public-ui/react';
import { kolibriSeite } from '../../ein-theme-ce/geruest';
import { Anwendung } from './generisch';
import { pruef } from './pruef/tabs';

void kolibriSeite('Baustein', '', <Anwendung pruef={pruef} baustein={KolTabs as any} unterstrich />);
