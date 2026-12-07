import { html } from 'lit';
import { TabelleDemo } from '../demos/lion';
import { TABELLE } from '../table-stateful/vorgabe';
import { lionSeite } from '../geruest-lion';

lionSeite('Sortierbare Tabelle', TABELLE.label, TabelleDemo());
