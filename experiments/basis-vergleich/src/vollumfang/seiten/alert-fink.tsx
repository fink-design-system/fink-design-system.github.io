import { FinkAlert } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef } from './pruef/alert';

finkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={FinkAlert} unterstrich />);
