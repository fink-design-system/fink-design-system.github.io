import { FinkTabs } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef } from './pruef/tabs';

finkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={FinkTabs} unterstrich />);
