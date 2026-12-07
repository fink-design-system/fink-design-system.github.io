import { TabelleDemo } from '../demos/base-ui/table-stateful';
import { TABELLE } from '../table-stateful/vorgabe';
import { baseUiSeite } from '../geruest-base-ui';

baseUiSeite('Sortierbare Tabelle', TABELLE.label, <TabelleDemo />);
