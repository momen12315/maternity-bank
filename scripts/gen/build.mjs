import fs from 'node:fs';
import * as a from './ch2a.mjs';
import * as b from './ch2b.mjs';
import * as c from './ch3.mjs';
import { sections as abdo } from './abdo.mjs';

const S = [
  ['ch2', 'terms', 'A. Write the scientific term', 'أ. اكتب المصطلح العلمي', a.terms, '1'],
  ['ch2', 'define', 'B. Define the following', 'ب. عرّف التالي', a.define, '1-2'],
  ['ch2', 'complete', 'C. Complete the following', 'ج. أكمل التالي', a.complete, '3'],
  ['ch2', 'mcq', 'D. Choose the correct answer', 'د. اختر الإجابة الصحيحة', a.mcqs, '4-5'],
  ['ch2', 'tf', 'E. True / False', 'هـ. صح / غلط', b.tfs, '6-8'],
  ['ch2', 'match', 'F. Matching', 'و. التوصيل', b.matches, '8'],
  ['ch2', 'account', 'G. Give short account', 'ز. اكتب نبذة عن', b.accounts, '9'],
  ['ch2', 'differentiate', 'H. Differentiate between', 'ح. فرّق بين', b.differentiate, '10'],
  ['ch3', 'terms', 'A. Write the scientific term', 'أ. اكتب المصطلح العلمي', c.terms, '11'],
  ['ch3', 'define', 'B. Define the following', 'ب. عرّف التالي', c.define, '11-12'],
  ['ch3', 'complete', 'C. Complete the following', 'ج. أكمل التالي', c.complete, '12'],
  ['ch3', 'mcq', 'D. Choose the correct answer', 'د. اختر الإجابة الصحيحة', c.mcqs, '12-14'],
  ['ch3', 'tf', 'E. True / False', 'هـ. صح / غلط', c.tfs, '14-15'],
  ['ch3', 'match', 'F. Matching', 'و. التوصيل', c.matches, '15'],
  ['ch3', 'account', 'G. Give short account', 'ز. اكتب نبذة عن', c.accounts, '15-16'],
  ['ch3', 'differentiate', 'H. Differentiate between', 'ح. فرّق بين', c.differentiate, '16'],
];
fs.rmSync('data/lessons', { recursive: true, force: true });
fs.mkdirSync('data/lessons', { recursive: true });
const lessons = [];
S.forEach(([g, k, t, ar, items, pages], i) => {
  const id = g + '-' + k;
  const file = `lessons/${String(i + 1).padStart(2, '0')}-${id}.json`;
  fs.writeFileSync('data/' + file, JSON.stringify({ id, items }, null, 1).replace(/\n\s*/g, (m) => (m.includes('\n') ? '' : m)) + '\n');
  lessons.push({ id, group: g, title: (g === 'ch2' ? 'Ch2 · ' : 'Ch3 · ') + t, titleAr: (g === 'ch2' ? 'باب 2 · ' : 'باب 3 · ') + ar, pages, file });
});
abdo.forEach(([id, title, titleAr, descAr, items, sections], i) => {
  const file = `lessons/${String(S.length + i + 1).padStart(2, '0')}-${id}.json`;
  fs.writeFileSync('data/' + file, JSON.stringify({ id, sections, items }, null, 1).replace(/\n\s*/g, (m) => (m.includes('\n') ? '' : m)) + '\n');
  const ps = items.map((it) => it.p);
  lessons.push({ id, group: 'abdo', title, titleAr, descAr, pages: Math.min(...ps) === Math.max(...ps) ? String(ps[0]) : Math.min(...ps) + '-' + Math.max(...ps), file });
});
fs.writeFileSync('data/lessons.json', JSON.stringify({
  version: 1,
  bank: { title: 'Maternity & Gynecological Nursing Question Bank (Chapters 2 & 3)', titleAr: 'بنك أسئلة تمريض النساء والتوليد (الباب الثاني والثالث)' },
  groups: [
    { id: 'ch2', title: 'Chapter 2 - Normal & abnormal pregnancy', titleAr: 'الباب الثاني - الحمل الطبيعي وغير الطبيعي' },
    { id: 'ch3', title: 'Chapter 3 - Childbirth', titleAr: 'الباب الثالث - الولادة' },
    { id: 'abdo', title: 'Abdo elsos bank (Modules 2 & 3)', titleAr: 'بنك عبده السس' },
  ],
  lessons,
}, null, 2));
console.log(S.map((s) => s[4].length).reduce((x, y) => x + y), 'items +', abdo.reduce((x, s) => x + s[4].length, 0), 'abdo items');
