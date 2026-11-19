// Builds the lists the app uses. OLD: app.js lines 1-15, reading globals made by 14 <script> tags.
// NEW: ordinary imports. (vite.config.js adds the `export` the data files lacked.)
import { TEAS_HIGH }   from '../../../data/high-caffeine.js';
import { TEAS_HIGH2 }  from '../../../data/high-caffeine-2.js';
import { TEAS_MEDIUM } from '../../../data/medium-caffeine.js';
import { TEAS_MEDIUM2 } from '../../../data/medium-caffeine-2.js';
import { TEAS_LOW }    from '../../../data/low-caffeine.js';
import { TEAS_LOW2 }   from '../../../data/low-caffeine-2.js';
import { TEAS_FREE }   from '../../../data/caffeine-free.js';
import { TEAS_FREE2 }  from '../../../data/caffeine-free-2.js';
import { TEAS_NEW, STORE_DATA_NEW } from '../../../data/new-teas.js';
import { STORE_DATA }  from '../../../data/store.js';
import { RECIPES_1 }   from '../../../data/recipes-1.js';
import { RECIPES_2 }   from '../../../data/recipes-2.js';
import { RECIPES_3 }   from '../../../data/recipes-3.js';
import { HARDWARE }    from '../../../data/hardware.js';

// Some emoji fields are plain letters or country flags (Windows shows flags as "TR"): swap in a cup.
const pic = e => typeof e === 'string' && /\p{Extended_Pictographic}/u.test(e) && !/\p{Regional_Indicator}/u.test(e) ? e : '🍵';
const fixEmoji = list => list.map(x => ({ ...x, emoji: pic(x.emoji) }));

export const TEAS = fixEmoji([...TEAS_HIGH, ...TEAS_HIGH2, ...TEAS_MEDIUM, ...TEAS_MEDIUM2, ...TEAS_LOW, ...TEAS_LOW2, ...TEAS_FREE, ...TEAS_FREE2, ...TEAS_NEW]);
export const RECIPES = fixEmoji([...RECIPES_1, ...RECIPES_2, ...RECIPES_3]);
export const STORE = { ...STORE_DATA, ...STORE_DATA_NEW };
export const GEAR = HARDWARE;

export const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
export const byId = (list, id) => list.find(x => x.id === id);

// One table replaces caffeineClass(), caffeineLabel() and the three copies of the store's badge if/else chains.
// tone = which colour <Pill> uses; color = the active-chip colour in the filter row.
export const CAF = {
  high:   { tone: 'amber',  label: '☕ High Caffeine',   short: 'High Caffeine', color: '#b83030' },
  medium: { tone: 'yellow', label: '☕ Medium Caffeine', short: 'Medium',        color: '#96651a' },
  low:    { tone: 'green',  label: '🍃 Low Caffeine',    short: 'Low',           color: '#2a7a40' },
  none:   { tone: 'green',  label: '🌿 Caffeine-Free',   short: 'Caffeine-Free', color: '#1a5a8a' }
};
