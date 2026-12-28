import { FinkInputText, FinkAlert, FinkCard, FinkPagination, FinkTabs, FinkDialog, FinkCombobox, FinkTagInput, FinkCalendar, FinkTableStateful, FinkButton, FinkInputCheckbox } from '@fink-ui/react';
import { finkSeite } from '../../stichprobe/geruest-fink';
import { Anwendung } from './generisch';
import { pruef as alert } from './pruef/alert';
import { pruef as card } from './pruef/card';
import { pruef as pagination } from './pruef/pagination';
import { pruef as tabs } from './pruef/tabs';
import { pruef as dialog } from './pruef/dialog';
import { pruef as combobox } from './pruef/combobox';
import { pruef as tagInput } from './pruef/tag-input';
import { pruef as calendar } from './pruef/calendar';
import { pruef as tableStateful } from './pruef/table-stateful';
import { pruef as button } from './pruef/button';
import { pruef as inputCheckbox } from './pruef/input-checkbox';

finkSeite('Baustein', '', <><FinkInputText _label="Vorname" /><Anwendung pruef={alert} baustein={FinkAlert as any} unterstrich /><Anwendung pruef={card} baustein={FinkCard as any} unterstrich /><Anwendung pruef={pagination} baustein={FinkPagination as any} unterstrich /><Anwendung pruef={tabs} baustein={FinkTabs as any} unterstrich /><Anwendung pruef={dialog} baustein={FinkDialog as any} unterstrich /><Anwendung pruef={combobox} baustein={FinkCombobox as any} unterstrich /><Anwendung pruef={tagInput} baustein={FinkTagInput as any} unterstrich /><Anwendung pruef={calendar} baustein={FinkCalendar as any} unterstrich /><Anwendung pruef={tableStateful} baustein={FinkTableStateful as any} unterstrich /><Anwendung pruef={button} baustein={FinkButton as any} unterstrich /><Anwendung pruef={inputCheckbox} baustein={FinkInputCheckbox as any} unterstrich /></>);
