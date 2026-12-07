import { TabelleDemo } from '../demos/fink/table-stateful';
import { TABELLE } from '../table-stateful/vorgabe';
import { finkSeite } from '../geruest-fink';

finkSeite('Sortierbare Tabelle', TABELLE.label, <TabelleDemo />);
