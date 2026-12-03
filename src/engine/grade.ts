import type { Item, Response, Grade } from '../types';
import { answerKey, digits, oneEdit } from './normalize';
import { parseNumbers, statistics } from './stats';

export const graded = (score: number, detail = ''): Grade => ({ score, correct: score === 1, detail });
export const blanks = (item: Extract<Item, { t: 'fill' }>) => item.a.split('; ');
function candidates(text: string) {
  return text
    .split(' / ')
    .flatMap((part) => [
      part,
      part.replace(/\([^)]*\)/g, ''),
      ...Array.from(part.matchAll(/\(([^)]+)\)/g), (m) => m[1]),
    ])
    .map(answerKey)
    .filter(Boolean);
}
const close = (a: number, b: number) =>
  Math.abs(a - b) <= 0.011 + Number.EPSILON * Math.max(1, Math.abs(a), Math.abs(b));
const STOP = new Set(
  ('a an the of and or to in on at by for with from as is are was were be been being it its this that these those ' +
    'which who whom whose what when where how than then into onto during after before between within without ' +
    'per about also can may might will shall should must has have had do does did not no so such any all each ' +
    'other more most some very same only both either neither her his their them they she he we you your our ' +
    'means mean called refers refer known define definition term use used using one two usually often generally approximately ' +
    'في من على الى إلى عن هو هي ان أن او أو و ثم مع بعد قبل التي الذي الذين هذا هذه ذلك تلك كل بين عند حتى لا ما يتم تعني يعني بها به لها له عاده غالبا').split(' '),
);
/** Content words, so a typed definition is compared by meaning-carrying words, not by exact wording. */
const SYNONYMS: Record<string, string> = {
  termination: 'end', terminate: 'end', terminated: 'end', ending: 'end', ended: 'end', ends: 'end',
  hemorrhage: 'bleeding', haemorrhage: 'bleeding', blood: 'bleeding', baby: 'fetus', infant: 'fetus', foetus: 'fetus',
  mom: 'mother', maternal: 'mother', woman: 'mother', women: 'mother', elevated: 'increase', raised: 'increase',
  high: 'increase', rise: 'increase', increased: 'increase', decreased: 'decrease', low: 'decrease', reduced: 'decrease',
};
export const keywords = (text: string) => [
  ...new Set(
    answerKey(text)
      .split(' ')
      .filter((word) => (word.length > 2 || /^\d+$/.test(word)) && !STOP.has(word))
      .map((word) => SYNONYMS[word] ?? word),
  ),
];
/** Rough stem: drops Arabic article/prefixes and common English/Arabic endings. */
const stem = (word: string) =>
  word
    .replace(/^(?:وال|بال|لل|ال|و)(?=..)/, '')
    .replace(/(?:ات|ين|ون|ه)$/, '')
    .replace(/(?:ments|ment|ings|ing|ness|ies|es|ed|al|us|s)$/, '');
/** A typed word counts when it is the same word, a close spelling, or shares its stem (fetus ~ fetal). */
function similar(a: string, b: string) {
  if (a === b) return true;
  if (/^\d+$/.test(a) || /^\d+$/.test(b)) return false;
  if (Math.min(a.length, b.length) >= 4 && oneEdit(a, b)) return true;
  const x = stem(a);
  const y = stem(b);
  if (x.length >= 3 && x === y) return true;
  if (Math.min(x.length, y.length) >= 3 && Math.min(a.length, b.length) >= 5 && oneEdit(x, y)) return true;
  return Math.min(x.length, y.length) >= 5 && x.slice(0, 5) === y.slice(0, 5);
}
/** Score a typed definition: enough key words (or close/similar ones) is full marks, at least one is half marks. */
export function gradeDefinition(item: Extract<Item, { t: 'define' }>, typed: string): Grade {
  const words = keywords(typed);
  if (!words.length) return graded(0, '0');
  const asked = new Set(keywords(item.q + ' ' + item.ar.q));
  const best = [item.a, item.ar.a ?? '']
    .map((answer) => {
      const all = keywords(answer);
      const key = all.filter((word) => !asked.has(word));
      const wanted = key.length >= 2 ? key : all;
      const hits = wanted.filter((word) => words.some((w) => similar(w, word))).length;
      // Long model answers are not all required: about a third of the first eight key words is enough.
      const need = Math.min(wanted.length, Math.max(2, Math.ceil(0.3 * Math.min(wanted.length, 8))));
      return { hits, total: wanted.length, need };
    })
    .filter(({ total }) => total > 0)
    .sort((x, y) => y.hits / y.need - x.hits / x.need)[0];
  if (!best) return graded(0, '0');
  return graded(best.hits >= best.need ? 1 : best.hits > 0 ? 0.5 : 0, String(best.hits));
}
export function grade(item: Item, response: Response): Grade {
  const parts = Array.isArray(response)
    ? response.map(String)
    : typeof response === 'string'
      ? [response]
      : [];
  switch (item.t) {
    case 'mcq':
    case 'tf':
      return graded(Number(item.a === response));
    case 'define':
      if (typeof response === 'string') return gradeDefinition(item, response);
      return graded(response === 1 || response === 0.5 ? response : 0);
    case 'list':
      return graded(response === 1 || response === 0.5 ? response : 0);
    case 'fill': {
      const english = blanks(item);
      const translated = item.ar.a?.split(/؛\s*|; /);
      const user = Array.isArray(response) ? parts : (parts[0] ?? '').split(/؛\s*|;\s*/);
      const hits = english.filter((part, i) => {
        const value = answerKey(user[i] ?? '');
        const valid = candidates(part).concat(
          candidates(translated?.[i] ?? ''),
          ...(item.alt ?? []).map((alt) =>
            candidates(english.length === 1 ? alt : (alt.split('; ')[i] ?? '')),
          ),
        );
        return valid.some(
          (key) => key === value || (value.length >= 5 && key.length >= 6 && oneEdit(key, value)),
        );
      }).length;
      return graded(hits / english.length, `${hits}/${english.length}`);
    }
    case 'match': {
      const hits = item.pairs.filter(
        (pair, i) =>
          parts[i] !== undefined && parts[i] !== '' && item.pairs[Number(parts[i])]?.[1] === pair[1],
      ).length;
      return graded(hits / item.pairs.length, `${hits}/${item.pairs.length}`);
    }
    case 'calc': {
      let population = false;
      const pop = item.sample ? statistics(item.data, false) : null;
      const hits = item.ask.filter((metric, i) => {
        const raw = parts[i]?.trim() ?? '';
        const expected = item.a[metric];
        if (metric === 'mode') {
          const none = /^(none|no mode|لا يوجد)$/i.test(raw);
          if (expected === 'none') return none;
          const values = parseNumbers(raw.replace(/و/g, ','));
          const targets = Array.isArray(expected) ? expected : [Number(expected)];
          return (
            !!values &&
            values.length === targets.length &&
            values.sort((a, b) => a - b).every((v, j) => close(v, targets[j]))
          );
        }
        const value = parseNumbers(digits(raw));
        if (!value || value.length !== 1 || typeof expected !== 'number') return false;
        if (close(value[0], expected)) return true;
        if (
          (metric === 'variance' || metric === 'sd') &&
          pop &&
          pop[metric] !== null &&
          close(value[0], pop[metric])
        )
          population = true;
        return false;
      }).length;
      return graded(
        hits / item.ask.length,
        population ? 'sample SD uses n−1' : `${hits}/${item.ask.length}`,
      );
    }
  }
}
