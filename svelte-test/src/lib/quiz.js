// Quiz scoring. OLD: showResult() + showIndepthResult() + buildReason() + buildIndepthReason() mixed with
// innerHTML building (app.js ~200 lines). NEW: pure functions that take answers and return data.
// The component decides how to show it, which is what makes them easy to read and test.
import { TEAS, cap } from './data.js';

// Extra points for particular answers: "question-id:answer" -> { signal: points }
const BONUS = {
  'feel:tired': { energy: 2, caffeine: 1 },   'feel:stressed': { relax: 2, noCaffeine: 1 },
  'feel:sick': { warm: 1, noCaffeine: 1 },    'feel:active': { energy: 2, caffeine: 1 },
  'flavor:fruity': { cold: 1 },               'caffeine:low': { noCaffeine: 1 },
  'health:healthClarity': { focus: 2 },       'health:healthCalm': { relax: 2, noCaffeine: 1 }
};

const KEYWORDS = {
  flavorNote: {
    earthy: ['earthy','smoky','woody','umami','mineral','peaty','roasted'],
    floralnote: ['floral','grassy','vegetal','sweet','delicate','jasmine','rose'],
    fruitynote: ['fruity','citrus','citrusy','berry','tropical','peachy','bright','tangy'],
    spiced: ['spicy','warming','spice','ginger','cinnamon','cardamom','pepper'],
    nutty: ['nutty','roasted','toasty','caramel','malty','biscuity']
  },
  region: {
    regionJapan: ['japan'],
    regionChina: ['china','fujian','yunnan','sichuan','wuyi','zhejiang','taiwan'],
    regionIndia: ['india','assam','darjeeling','nilgiri','ceylon','sri lanka']
  },
  health: {
    healthImmunity: ['antioxidant','immune','vitamin','elderflower','hibiscus','rosehip'],
    healthDigestion: ['digestion','digestive','gut','peppermint','ginger','dandelion'],
    healthClarity: ['focus','energy','matcha','yerba','sencha'],
    healthCalm: ['relax','sleep','calming','chamomile','lavender','valerian','passionflower']
  }
};
const FRUITY = KEYWORDS.flavorNote.fruitynote;
const RARE = ['aged','fermented','premium','rare','unique','oxidized','smoked'];
const CLASSIC = ['blacktea','greentea','chamomile','peppermint','matcha','rooibos'];
const has = (words, list) => list.some(l => words.some(w => l.toLowerCase().includes(w)));

/** Turn the picked options into { answers: {questionId: value}, signals: {value: points} } */
function read(questions, picks, mode) {
  const answers = {}, signals = {};
  const add = (k, n) => (signals[k] = (signals[k] || 0) + n);
  questions.forEach((q, i) => {
    if (picks[i] === undefined) return;
    const v = q.options[picks[i]].value;
    answers[q.id] = v;
    add(v, 2);
    Object.entries(BONUS[`${q.id}:${v}`] || {}).forEach(([k, n]) => add(k, n));
    if (mode === 'basic' && q.id === 'flavor' && v === 'fruity') add('relax', 1);
  });
  return { answers, signals };
}

/** Extra scoring that only the in-depth quiz has (flavour notes, region, strength, health, milk, experience). */
function depthBonus(tea, a) {
  let s = 0;
  const c = tea.caffeine, origin = tea.origin.toLowerCase();
  if (a.flavorNote && a.flavorNote !== 'any') s += has(KEYWORDS.flavorNote[a.flavorNote] || [], tea.flavor) ? 6 : -3;
  if (a.region === 'regionHerbal') s += c === 'none' ? 5 : -2;
  else if (a.region && a.region !== 'regionAny') s += has(KEYWORDS.region[a.region] || [], [origin]) ? 5 : -2;
  if (a.strength === 'strengthLight')  s += c === 'none' || c === 'low' ? 3 : -1;
  if (a.strength === 'strengthMedium') s += c === 'medium' ? 3 : 0;
  if (a.strength === 'strengthBold')   s += c === 'high' ? 3 : -1;
  if (a.health && a.health !== 'healthAny') {
    const words = KEYWORDS.health[a.health] || [];
    if (words.some(w => tea.id.includes(w) || tea.tags.some(t => t.includes(w)))) s += 4;
  }
  if ((a.milk === 'milkMilky' || a.milk === 'milkLatte') && (tea.tags.includes('milk tea') || ['blacktea','assam','ceylon','rooibos','matcha'].includes(tea.id))) s += 3;
  if (a.milk === 'milkPlain' && (c === 'none' || c === 'low')) s += 1;
  const rare = has(RARE, tea.tags), classic = CLASSIC.includes(tea.id);
  if (a.experience === 'expBeginner') s += (rare ? -3 : 0) + (classic ? 2 : 0);
  if (a.experience === 'expAdvanced' || a.experience === 'expExpert') s += (rare ? 3 : 0) + (classic ? -1 : 0);
  return s;
}

// A list of "maybe a phrase" values; `||` chains mean "first one that applies" (the old if / else if).
const reasonBasic = (t, s) => [
  (s.morning && t.bestTimes.includes('morning') && 'perfect for starting your morning')
    || (s.afternoon && t.bestTimes.includes('afternoon') && 'a great choice for the afternoon')
    || (s.evening && (t.bestTimes.includes('evening') || t.bestTimes.includes('night')) && 'ideal for winding down in the evening'),
  s.focus && t.quizScore.focus >= 2 && 'supports mental focus and concentration',
  s.relax && t.quizScore.relax >= 2 && 'helps you relax and de-stress',
  s.energy && t.quizScore.energy >= 2 && 'gives you a natural energy lift',
  (s.noCaffeine && t.caffeine === 'none' && 'completely caffeine-free')
    || (s.caffeine && ['high', 'medium'].includes(t.caffeine) && 'delivers the caffeine kick you need'),
  s.warm && t.quizScore.warm >= 2 && 'wonderfully warming',
  s.cold && t.quizScore.cold >= 2 && 'brilliant served cold or iced',
  s.fruity && has(FRUITY, t.flavor) && 'naturally bright and fruity',
  s.sick && 'known for its immune-boosting properties'
];

const NOTE = { earthy: 'earthy and grounding', floralnote: 'beautifully floral', fruitynote: 'bright and fruity', spiced: 'warmly spiced', nutty: 'rich and roasted' };
const REGION = { regionJapan: 'a celebrated Japanese tea', regionChina: 'a classic Chinese tea', regionIndia: 'a prized South Asian tea', regionHerbal: 'a pure herbal blend' };
const reasonDepth = (t, a) => [
  (a.time === 'morning' && t.bestTimes.includes('morning') && 'an ideal morning tea')
    || (a.time === 'afternoon' && t.bestTimes.includes('afternoon') && 'perfect for the afternoon')
    || (a.time === 'evening' && (t.bestTimes.includes('evening') || t.caffeine === 'none') && 'ideal for winding down'),
  a.goal === 'focus' && t.quizScore.focus >= 2 && 'sharpens focus and mental clarity',
  a.goal === 'relax' && t.quizScore.relax >= 2 && 'deeply calming and soothing',
  a.goal === 'energy' && t.quizScore.energy >= 2 && 'provides a sustained natural energy lift',
  (a.caffeine === 'noCaffeine' && t.caffeine === 'none' && 'completely caffeine-free')
    || (a.caffeine === 'low' && ['low', 'none'].includes(t.caffeine) && 'gently low in caffeine')
    || (a.caffeine === 'caffeine' && ['high', 'medium'].includes(t.caffeine) && 'delivers the caffeine kick you wanted'),
  a.temp === 'cold' && t.quizScore.cold >= 2 && 'excellent served iced',
  NOTE[a.flavorNote], REGION[a.region]
];

// "Honey, lemon, and ginger" style sentence + the tea's first sentence.
function sentence(tea, phrases) {
  const [first, ...rest] = phrases.filter(Boolean);
  const intro = tea.desc.split('.')[0];
  if (!first) return `${tea.name} is a wonderful all-around tea — ${intro.toLowerCase()}.`;
  const tail = rest.length > 1 ? `, ${rest.slice(0, -1).join(', ')}, and ${rest.at(-1)}` : rest.length ? ` and ${rest[0]}` : '';
  return `${cap(first)}${tail}. ${intro}.`;
}

/** The one function the Quiz component calls. */
export function rank(questions, picks, mode) {
  const { answers, signals } = read(questions, picks, mode);
  const scored = TEAS.map(tea => {
    let score = 0;
    for (const [k, w] of Object.entries(signals)) if (tea.quizScore[k] !== undefined) score += tea.quizScore[k] * w;
    if (mode === 'indepth') score += depthBonus(tea, answers);
    return { tea, score };
  }).sort((a, b) => b.score - a.score);
  const [winner, ...others] = scored.map(s => s.tea);
  const reason = sentence(winner, mode === 'indepth' ? reasonDepth(winner, answers) : reasonBasic(winner, signals));
  return { winner, runners: others.slice(0, 3), reason };
}
