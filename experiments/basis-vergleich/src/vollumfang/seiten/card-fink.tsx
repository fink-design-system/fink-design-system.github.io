import { FinkCard } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef } from './pruef/card';

finkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={FinkCard} unterstrich />);
