import { KolInputText, KolAlert, KolCard, KolPagination, KolTabs, KolDialog, KolCombobox, KolTableStateful, KolButton, KolInputCheckbox } from '@public-ui/react';
import { kolibriSeite } from '../../ein-theme-ce/geruest';
import { Anwendung } from './generisch';
import { pruef as alert } from './pruef/alert';
import { pruef as card } from './pruef/card';
import { pruef as pagination } from './pruef/pagination';
import { pruef as tabs } from './pruef/tabs';
import { pruef as dialog } from './pruef/dialog';
import { pruef as combobox } from './pruef/combobox';
import { pruef as tableStateful } from './pruef/table-stateful';
import { pruef as button } from './pruef/button';
import { pruef as inputCheckbox } from './pruef/input-checkbox';

void kolibriSeite('Baustein', '', <><KolInputText _label="Vorname" /><Anwendung pruef={alert} baustein={KolAlert as any} unterstrich /><Anwendung pruef={card} baustein={KolCard as any} unterstrich /><Anwendung pruef={pagination} baustein={KolPagination as any} unterstrich /><Anwendung pruef={tabs} baustein={KolTabs as any} unterstrich /><Anwendung pruef={dialog} baustein={KolDialog as any} unterstrich /><Anwendung pruef={combobox} baustein={KolCombobox as any} unterstrich /><Anwendung pruef={tableStateful} baustein={KolTableStateful as any} unterstrich /><Anwendung pruef={button} baustein={KolButton as any} unterstrich /><Anwendung pruef={inputCheckbox} baustein={KolInputCheckbox as any} unterstrich /></>);
