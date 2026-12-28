import { FinkTagInput } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef } from './pruef/tag-input';

finkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={FinkTagInput} unterstrich />);
