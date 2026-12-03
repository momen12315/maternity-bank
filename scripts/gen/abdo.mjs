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

const M2 = 'Abdo · Module 2';
const M3 = 'Abdo · Module 3';
/** [id, title, titleAr, descAr, items] in bank order */
export const sections = [
  ['abdo-m2-define', M2 + ' · Definitions', 'موديول 2 · التعريفات', 'Antenatal care، علامات الحمل، تسمم الحمل والنزيف', defines('m2-define-1.txt')],
  ['abdo-m2-complete', M2 + ' · Complete', 'موديول 2 · أكمل', 'قوائم الأعراض والأسباب والرعاية', lists('m2-complete.txt')],
  ['abdo-m2-account', M2 + ' · Short account', 'موديول 2 · اكتب نبذة', 'إجابات طويلة: رعاية تمريضية ومضاعفات', lists('m2-account.txt')],
  ['abdo-m2-tf', M2 + ' · True / False', 'موديول 2 · صح وغلط', 'مع التصحيح لكل عبارة غلط', tfs('m2-tf.txt')],
  ['abdo-m2-mcq', M2 + ' · Choose', 'موديول 2 · اختر', 'اختيار من متعدد', mcqs('m2-mcq.txt')],
  ['abdo-m2-remember', M2 + ' · Remember that', 'موديول 2 · تذكر أن', 'حقائق مهمة (كلها صح)', facts('m2-remember.txt')],
  ['abdo-m3-define', M3 + ' · Definitions', 'موديول 3 · التعريفات', 'مصطلحات الولادة ومراحلها والطوارئ', defines('m3-define.txt')],
  ['abdo-m3-complete', M3 + ' · Complete', 'موديول 3 · أكمل', 'قوائم علامات الولادة والرعاية والطوارئ', [...lists('m3-complete.txt')]],
  ['abdo-m3-fill', M3 + ' · Fill in the blank', 'موديول 3 · املأ الفراغ', 'أكمل الجملة', fills('m3-fill.txt')],
  ['abdo-m3-account', M3 + ' · Short account', 'موديول 3 · اكتب نبذة', 'إجابات طويلة عن الولادة', lists('m3-account.txt')],
  ['abdo-m3-tf', M3 + ' · True / False', 'موديول 3 · صح وغلط', 'مع التصحيح لكل عبارة غلط', tfs('m3-tf.txt')],
  ['abdo-m3-mcq', M3 + ' · Choose', 'موديول 3 · اختر', 'اختيار من متعدد', mcqs('m3-mcq.txt')],
  ['abdo-m3-remember', M3 + ' · Remember that', 'موديول 3 · تذكر أن', 'حقائق مهمة (كلها صح)', facts('m3-remember.txt')],
];
