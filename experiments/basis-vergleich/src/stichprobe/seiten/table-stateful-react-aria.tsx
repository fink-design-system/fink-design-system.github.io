import { TabelleDemo } from '../demos/react-aria/table-stateful';
import { TABELLE } from '../table-stateful/vorgabe';
import { reactAriaSeite } from '../geruest-react-aria';

reactAriaSeite('Sortierbare Tabelle', TABELLE.label, <TabelleDemo />);
