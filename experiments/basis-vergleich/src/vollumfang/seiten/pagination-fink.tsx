import { FinkPagination } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef } from './pruef/pagination';

finkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={FinkPagination} unterstrich />);
