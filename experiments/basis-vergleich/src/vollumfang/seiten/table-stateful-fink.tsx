import { FinkTableStateful } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef } from './pruef/table-stateful';

finkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={FinkTableStateful} unterstrich />);
