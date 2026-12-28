import { FinkInputCheckbox } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef } from './pruef/input-checkbox';

finkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={FinkInputCheckbox} unterstrich />);
