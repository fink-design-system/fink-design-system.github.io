import { FinkButton } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef } from './pruef/button';

finkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={FinkButton} unterstrich />);
