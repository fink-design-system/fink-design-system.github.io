import { TabelleDemo } from '../demos/base-ui';
import { TABELLE } from '../table-stateful/vorgabe';
import { baseUiSeite } from '../geruest-base-ui';

baseUiSeite('Sortierbare Tabelle', TABELLE.label, <TabelleDemo />);
