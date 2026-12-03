// Finds questions that repeat (same type, nearly the same wording) so the merged bank asks each once.
const STOP = new Set('a an the of and or to in on at by for with from as is are was were be been it its this that which who what when where how than into during after before between per can may will should must has have had do does not no all each other more most some very same only both any define following except give short account complete choose correct answer true false write'.split(' '));
export const words = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => w.replace(/(?:ies|es|s)$/, ''));
const jaccard = (a, b) => {
  const x = new Set(a), y = new Set(b);
  if (!x.size || !y.size) return 0;
  let i = 0;
  for (const w of x) if (y.has(w)) i++;
  return i / (x.size + y.size - i);
};
const term = (q) => words(q.replace(/^define:?/i, '').replace(/\(.*?\)/g, '')).join(' ');
/** Text that identifies the question; for define items the term, otherwise the stem (plus options/answer). */
function key(item) {
  if (item.t === 'define') return { term: term(item.q) };
  if (item.t === 'tf') return { w: words(item.q), a: item.a };
  if (item.t === 'mcq') return { w: words(item.q), o: words(item.o.join(' ')), a: item.o['ABCDE'.indexOf(item.a)] };
  if (item.t === 'list') return { w: words(item.q), l: words(item.a.join(' ')) };
  if (item.t === 'fill') return { w: words(item.q), a: words(item.a) };
  return { w: words(item.q) };
}
/** Similarity 0..1 between two items of comparable type. */
export function same(x, y) {
  const kinds = new Set([x.t, y.t]);
  if (x.t !== y.t && !(kinds.has('tf') && kinds.size === 1)) {
    // a term asked as "define" in one bank and "write the scientific term"/fill in the other
    const d = x.t === 'define' ? x : y.t === 'define' ? y : null;
    const f = d === x ? y : x;
    if (d && f.t === 'fill' && term(d.q) && words(f.a).join(' ') === term(d.q)) return 1;
    return 0;
  }
  const a = key(x), b = key(y);
  if (x.t === 'define') return a.term && a.term === b.term ? 1 : 0;
  if (x.t === 'tf') return a.a === b.a ? jaccard(a.w, b.w) : jaccard(a.w, b.w) * 0.5;
  if (x.t === 'mcq') return Math.min(jaccard(a.w, b.w), jaccard(a.o, b.o) + 0.2);
  if (x.t === 'list') return Math.max(jaccard(a.w, b.w) * 0.6 + jaccard(a.l, b.l) * 0.4, jaccard(a.l, b.l));
  return jaccard(a.w, b.w);
}

const nums = (text) => (String(text).match(/\d+(?:\.\d+)?/g) ?? []).sort().join(',');
/** Pairs the wording test misses but that ask the same thing (checked by hand). */
const MANUAL = [
  ['abdo-m2:98', 'ch2-account:10'],
  ['abdo-m3:79', 'abdo-m3:46'],
];
const GENERIC = new Set('give short account include includ are is list mention enumerate following characterized by about any four five three'.split(' '));
const canon = (text) =>
  String(text)
    .toLowerCase()
    .replace(/pre[\s-]eclampsia/g, 'preeclampsia')
    .replace(/vesicular/g, 'hydatidiform')
    .replace(/\b1st\b/g, 'first').replace(/\b2nd\b/g, 'second').replace(/\b3rd\b/g, 'third').replace(/\b4th\b/g, 'fourth')
    .replace(/differentiation/g, 'differentiate').replace(/placental/g, 'placenta').replace(/measurements/g, 'measures');
/** The words that say what a list question is about ("signs of missed abortion" ≠ "signs of complete abortion"). */
const SMALL = new Set('a an the of and or to in on at by for with from as is are was be it its this that during'.split(' '));
const topic = (q) =>
  canon(q)
    .replace(/^\s*(?:complete|give (?:a )?short account(?: of| on)?)\s*:\s*/, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !SMALL.has(w) && !GENERIC.has(w))
    .map((w) => w.replace(/(?:ies|es|s)$/, ''));
const jac = (a, b) => {
  const x = new Set(a), y = new Set(b);
  let i = 0;
  for (const w of x) if (y.has(w)) i++;
  return x.size + y.size - i ? i / (x.size + y.size - i) : 0;
};
/** True when y repeats x (same question, so the merged bank should keep only one of them). */
export function duplicate(x, y) {
  if (MANUAL.some(([a, b]) => (a === x.id && b === y.id) || (a === y.id && b === x.id))) return true;
  if (x.t !== y.t) return false;
  if (x.t === 'define') return same(x, y) === 1;
  if (x.t === 'list') return jac(topic(x.q), topic(y.q)) >= 0.75;
  if (x.t === 'match') return JSON.stringify(x.pairs) === JSON.stringify(y.pairs);
  const numbers = (it) => nums(it.q) + '|' + (it.t === 'mcq' ? nums(it.o['ABCDE'.indexOf(it.a)]) : '');
  if (numbers(x) !== numbers(y)) return false;
  const s = same(x, y);
  if (x.t === 'tf') return s >= 0.7;
  if (x.t === 'mcq') return s >= 0.66;
  return s >= 0.9;
}
/**
 * Walks the bank in order and keeps one copy of each repeated question: the fuller list
 * (more points), otherwise the first. Returns dropped id -> the item kept instead.
 */
export function dedupe(all) {
  const kept = [];
  const drop = new Map();
  for (const x of all) {
    const i = kept.findIndex((y) => duplicate(x, y));
    if (i < 0) kept.push(x);
    else if (x.t === 'list' && x.a.length > kept[i].a.length) {
      drop.set(kept[i].id, x);
      for (const [id, k] of drop) if (k === kept[i]) drop.set(id, x);
      kept[i] = x;
    } else drop.set(x.id, kept[i]);
  }
  return drop;
}
