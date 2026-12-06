import { brandTheme } from './brand';
import { dbOverrides } from './overrides/db';
import tokens from './tokens/db.json';

export default brandTheme('db', tokens, dbOverrides);
