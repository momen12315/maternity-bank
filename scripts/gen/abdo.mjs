// Parses the transcribed "Abdo elsos" bank (scripts/gen/abdo/*.txt) into bank items.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'abdo');
const L = 'ABCDE';

function lines(file) {
  let p = 0;
  const out = [];
  for (const raw of fs.readFileSync(path.join(DIR, file), 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('#')) {
      const m = line.match(/p=(\d+)/);
      if (m) p = Number(m[1]);
      continue;
    }
    if (!p) throw new Error(`${file}: content before a page marker: ${line}`);
    out.push({ p, line, f: line.split('|').map((s) => s.trim()) });
  }
  return out;
}
const check = (o, note, arnote) => {
  if (!note) return o;
  o.flag = 'check';
  o.note = note;
  o.ar.note = arnote;
  return o;
};
const need = (file, f, n, line) => {
  if (f.length < n) throw new Error(`${file}: expected ${n} fields: ${line}`);
};

/** concept|Term|English|Arabic */
export function defines(file) {
  return lines(file).map(({ p, f, line }, i) => {
    need(file, f, 4, line);
    const [c, term, a, ara] = f;
    return { n: String(i + 1), p, t: 'define', q: 'Define: ' + term, a, ar: { q: 'عرّف: ' + term, a: ara }, c: [c] };
  });
}

/** "= concept|Q|ArQ" then "- en|ar" items; "! note|ar" plain note; "? note|ar" check. */
export function lists(file) {
  const out = [];
  let cur;
  for (const { p, f, line } of lines(file)) {
    const head = line[0];
    const rest = line.slice(1).trim().split('|').map((s) => s.trim());
    if (head === '=') {
      need(file, rest, 3, line);
      cur = { n: String(out.length + 1), p, t: 'list', q: rest[1].replace(/:$/, ''), a: [], ar: { q: rest[2].replace(/:$/, ''), a: [] }, c: [rest[0]] };
      out.push(cur);
    } else if (!cur) throw new Error(`${file}: item before a question: ${line}`);
    else if (head === '-') {
      need(file, rest, 2, line);
      cur.a.push(rest[0]);
      cur.ar.a.push(rest[1]);
    } else if (head === '!') {
      cur.note = rest[0];
      cur.ar.note = rest[1];
    } else if (head === '?') check(cur, rest[0], rest[1]);
    else throw new Error(`${file}: unknown line: ${line} (${f.length})`);
  }
  for (const it of out) if (!it.a.length) throw new Error(`${file}: empty list ${it.q}`);
  return out;
}

/** concept|T/F|en|ar|x|arx[|note|arnote]  (7 fields = no correction + note) */
export function tfs(file) {
  return lines(file).map(({ p, f, line }, i) => {
    need(file, f, 4, line);
    const [c, tf, q, arq] = f;
    if (tf !== 'T' && tf !== 'F') throw new Error(`${file}: bad T/F: ${line}`);
    let [x, arx, note, arnote] = f.slice(4);
    if (f.length === 7) [x, arx, note, arnote] = ['', '', f[5], f[6]];
    const o = { n: String(i + 1), p, t: 'tf', q, a: tf === 'T', ar: { q: arq }, c: [c] };
    if (x) {
      o.x = x;
      o.ar.x = arx;
    }
    if (tf === 'F' && !x) throw new Error(`${file}: false item without correction: ${line}`);
    return check(o, note, arnote);
  });
}

/** concept|en|ar[|note|arnote] -> true statements ("Remember that") */
export function facts(file) {
  return lines(file).map(({ p, f, line }, i) => {
    need(file, f, 3, line);
    const [c, q, arq, note, arnote] = f;
    return check({ n: String(i + 1), p, t: 'tf', q, a: true, ar: { q: arq }, c: [c] }, note, arnote);
  });
}

/** concept|q with ........|answer|ar q|ar answer */
export function fills(file) {
  return lines(file).map(({ p, f, line }, i) => {
    need(file, f, 5, line);
    const [c, q, a, arq, ara] = f;
    return { n: String(i + 1), p, t: 'fill', q, a, ar: { q: arq, a: ara }, c: [c] };
  });
}

/** "@concept|letter|en|ar" then "- en|ar" options; "? note|ar" check; "! printedLetter|note|ar" fixed key. */
export function mcqs(file) {
  const out = [];
  let cur;
  for (const { p, line } of lines(file)) {
    const head = line[0];
    const rest = line.slice(1).trim().split('|').map((s) => s.trim());
    if (head === '@') {
      need(file, rest, 4, line);
      cur = { n: String(out.length + 1), p, t: 'mcq', q: rest[2], o: [], a: rest[1].toUpperCase(), ar: { q: rest[3], o: [] }, c: [rest[0]] };
      out.push(cur);
    } else if (!cur) throw new Error(`${file}: option before a question: ${line}`);
    else if (head === '-') {
      need(file, rest, 2, line);
      cur.o.push(rest[0]);
      cur.ar.o.push(rest[1]);
    } else if (head === '?') check(cur, rest[0], rest[1]);
    else if (head === '!') {
      cur.flag = 'fixed';
      cur.bank = rest[0].toUpperCase();
      cur.note = rest[1];
      cur.ar.note = rest[2];
    } else throw new Error(`${file}: unknown line: ${line}`);
  }
  for (const it of out) if (L.indexOf(it.a) < 0 || L.indexOf(it.a) >= it.o.length) throw new Error(`${file}: bad key in ${it.q}`);
  return out;
}

const S = {
  define: ['Definitions', 'التعريفات'],
  complete: ['Complete', 'أكمل'],
  fill: ['Fill in the blank', 'املأ الفراغ'],
  account: ['Give short account', 'اكتب نبذة'],
  tf: ['True / False', 'صح وغلط'],
  mcq: ['Choose the correct answer', 'اختر الإجابة الصحيحة'],
  remember: ['Remember that (all true)', 'تذكر أن (كلها صح)'],
};
/** One lesson per module; the printed parts become sections inside it, numbered straight through. */
function module(id, title, titleAr, descAr, parts) {
  let n = 0;
  const m = id.slice(-1); // "2" / "3": section ids stay unique when topics mix both modules
  const items = parts.flatMap(([s, list]) => list.map((item) => ({ ...item, n: String(++n), s: 'm' + m + '-' + s })));
  const sections = parts.map(([s]) => ({ id: 'm' + m + '-' + s, title: `Module ${m} · ${S[s][0]}`, ar: `موديول ${m} · ${S[s][1]}` }));
  return [id, title, titleAr, descAr, items, sections];
}
/** [id, title, titleAr, descAr, items, sections] in bank order */
export const sections = [
  module('abdo-m2', 'Module 2 - Pregnancy', 'موديول 2 - الحمل', 'Antenatal care، علامات الحمل، النزيف، تسمم الحمل', [
    ['define', defines('m2-define-1.txt')],
    ['complete', lists('m2-complete.txt')],
    ['account', lists('m2-account.txt')],
    ['tf', tfs('m2-tf.txt')],
    ['mcq', mcqs('m2-mcq.txt')],
    ['remember', facts('m2-remember.txt')],
  ]),
  module('abdo-m3', 'Module 3 - Labor', 'موديول 3 - الولادة', 'مراحل الولادة، العوامل، الرعاية التمريضية والطوارئ', [
    ['define', defines('m3-define.txt')],
    ['complete', lists('m3-complete.txt')],
    ['fill', fills('m3-fill.txt')],
    ['account', lists('m3-account.txt')],
    ['tf', tfs('m3-tf.txt')],
    ['mcq', mcqs('m3-mcq.txt')],
    ['remember', facts('m3-remember.txt')],
  ]),
];
