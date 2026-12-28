import { FinkDialog } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef } from './pruef/dialog';

finkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={FinkDialog} unterstrich />);
