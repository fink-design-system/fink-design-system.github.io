import { TabelleDemo } from '../demos/fink';
import { TABELLE } from '../table-stateful/vorgabe';
import { finkSeite } from '../geruest-fink';

finkSeite('Sortierbare Tabelle', TABELLE.label, <TabelleDemo />);
