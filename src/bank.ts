import index from '../data/lessons.json';
import glossary from '../data/glossary.json';
import notes from '../data/notes.json';
import type { BankItem, Concept, Kind, LessonFile } from './types';
import { searchKey } from './engine/normalize';
import { indexConcepts } from './engine/notes';

const files = import.meta.glob<LessonFile>('../data/lessons/*.json', { eager: true, import: 'default' });
let seq = 0;

/** The bank exactly as printed: 16 source sections in bank order (kept for references and tests). */
export const printedLessons = index.lessons.map((entry, i) => {
  const file = files['../data/' + entry.file];
  const counts: Partial<Record<Kind, number>> = {};
  const items = file.items.map((item): BankItem => {
    counts[item.t] = (counts[item.t] ?? 0) + 1;
    return { ...item, uid: entry.id + ':' + item.n, seq: ++seq, lessonId: entry.id };
  });
  return { ...entry, descAr: 'descAr' in entry ? entry.descAr : '', index: i + 1, counts, items, sections: file.sections ?? [] };
});
export const printedGroups = index.groups;
export const ABDO = 'abdo';
const printedItems = printedLessons.filter((lesson) => lesson.group !== ABDO).flatMap((lesson) => lesson.items);

export const concepts: Concept[] = notes.concepts;
export const conceptGroups = notes.groups;
export const byConcept = new Map(concepts.map((concept) => [concept.id, concept]));

/** Topic views use the same question IDs as the printed lessons. */
const topicOfConcept = new Map(concepts.map((concept) => [concept.id, concept.group]));
const topics = conceptGroups.map((g) => ({ id: g.id, title: g.title, titleAr: g.titleAr, descAr: g.descAr }));

type Section = { id: string; title: string; ar: string };
/** Groups questions into the concept topics; «بنك عبده السس» gets its own copy of the same topics. */
function topicView(source: BankItem[], prefix: string, group: string | null, sections: Section[]) {
  return topics
    .map((topic) => {
      const id = prefix + topic.id;
      const own = source
        .filter((item) => (topicOfConcept.get(item.c[0]) ?? '') === topic.id)
        .map((item): BankItem => ({ ...item, lessonId: id }));
      const counts: Partial<Record<Kind, number>> = {};
      for (const item of own) counts[item.t] = (counts[item.t] ?? 0) + 1;
      const pages = own.length ? Math.min(...own.map((item) => item.p)) + '-' + Math.max(...own.map((item) => item.p)) : '';
      return {
        id,
        group: group ?? topic.id,
        title: topic.title,
        titleAr: topic.titleAr,
        descAr: topic.descAr,
        pages,
        file: '',
        counts,
        items: own,
        sections,
      };
    })
    .filter((lesson) => lesson.items.length > 0);
}

export const topicLessons = topicView(printedItems, '', null, []).map((lesson, i) => ({ ...lesson, index: i + 1 }));

/** «بنك عبده السس»: a separate bank, split into the same topics as the main bank. */
const abdoPrinted = printedLessons.filter((lesson) => lesson.group === ABDO);
const abdoSections = [...new Map(abdoPrinted.flatMap((lesson) => lesson.sections).map((section) => [section.id, section])).values()];
export const abdoLessons = topicView(abdoPrinted.flatMap((lesson) => lesson.items), ABDO + '-', ABDO, abdoSections).map(
  (lesson, i) => ({ ...lesson, index: topicLessons.length + i + 1 }),
);
export const mainLessons = topicLessons;
export const lessons = [...topicLessons, ...abdoLessons];
/** Lessons of the bank the student picked (main / «بنك عبده السس» / both). */
export const lessonsOf = (choice: 'main' | 'abdo' | 'all') =>
  choice === 'main' ? mainLessons : choice === 'abdo' ? abdoLessons : lessons;
export const items = lessons.flatMap((lesson) => lesson.items);
export const byId = new Map(items.map((item) => [item.uid, item]));
export const byLesson = new Map(lessons.map((lesson) => [lesson.id, lesson]));
export const groups = printedGroups;
export const conceptItems = indexConcepts(items);
export { glossary };
function searchable(value: unknown): string {
  if (value === undefined || value === null) return '';
  if (typeof value === 'object') return Object.values(value).map(searchable).join(' ');
  return String(value);
}
export const searchIndex = items.map((item) => ({
  item,
  text: searchKey(
    searchable([
      item.q,
      item.x,
      item.note,
      item.ar,
      'a' in item ? item.a : undefined,
      item.t === 'tf' ? (item.a ? 'صح' : 'غلط') : undefined,
      item.t === 'mcq' ? item.o : undefined,
      item.t === 'match' ? item.pairs : undefined,
    ]),
  ),
}));
