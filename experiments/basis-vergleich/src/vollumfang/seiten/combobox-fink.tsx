import { FinkCombobox } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef } from './pruef/combobox';

finkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={FinkCombobox} unterstrich />);
