import { TabelleDemo } from '../demos/ark';
import { TABELLE } from '../table-stateful/vorgabe';
import { arkSeite } from '../geruest-ark';

arkSeite('Sortierbare Tabelle', TABELLE.label, <TabelleDemo />);
