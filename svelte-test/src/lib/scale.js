// Scales "1½ tsp" / "250 ml" / "2 tbsp" for the serving picker. Logic is the old scaleQty() + formatNum(),
// only shortened (a lookup table replaced the two loops).
const FRACS = { '⅛': .125, '¼': .25, '⅓': 1 / 3, '⅜': .375, '½': .5, '⅝': .625, '⅔': 2 / 3, '¾': .75, '⅞': .875 };

function pretty(n) {
  const whole = Math.floor(n), dec = n - whole;
  if (dec < .06) return String(whole);
  if (dec > .94) return String(whole + 1);
  const hit = Object.entries(FRACS).find(([, v]) => Math.abs(dec - v) < .06);
  return hit ? (whole ? `${whole}${hit[0]}` : hit[0]) : String(Math.round(n));
}

// finds "2½", "½" or "2.5" in the text and multiplies each by `factor`
export const scale = (text, factor) =>
  factor === 1 ? text : text.replace(/\d+[⅛¼⅓⅜½⅝⅔¾⅞]|[⅛¼⅓⅜½⅝⅔¾⅞]|\d+(?:\.\d+)?/g, m => {
    const frac = m.match(/[⅛¼⅓⅜½⅝⅔¾⅞]/)?.[0];
    return pretty(((frac ? FRACS[frac] + (parseInt(m) || 0) : parseFloat(m))) * factor);
  });
