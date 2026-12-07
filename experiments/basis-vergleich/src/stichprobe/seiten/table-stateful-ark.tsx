import { TabelleDemo } from '../demos/ark/table-stateful';
import { TABELLE } from '../table-stateful/vorgabe';
import { arkSeite } from '../geruest-ark';

arkSeite('Sortierbare Tabelle', TABELLE.label, <TabelleDemo />);
