import { KolPagination } from '@public-ui/react';
import { kolibriSeite } from '../../ein-theme-ce/geruest';
import { Anwendung } from './generisch';
import { pruef } from './pruef/pagination';

void kolibriSeite('Baustein', '', <Anwendung pruef={pruef} baustein={KolPagination as any} unterstrich />);
