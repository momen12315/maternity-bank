import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { byLesson } from '../bank';
import { LessonName } from '../components/LessonName';
import { Text } from '../components/Question';
import { shuffle } from '../engine/select';
import { useBank, useNumber } from '../store/context';
import type { BankItem } from '../types';

const answerOf = (item: BankItem, ar: boolean): string => {
  const a = ar ? item.ar : item;
  const value = 'a' in a ? (a as { a?: unknown }).a : undefined;
  if (Array.isArray(value)) return value.join(' • ');
  if (typeof value === 'string') return value;
  return '';
};

export function Flash() {
  const { lessonId = '' } = useParams();
  const lesson = byLesson.get(lessonId);
  const { state } = useBank();
  const number = useNumber();
  const [order, setOrder] = useState(0);
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [known, setKnown] = useState<Record<string, boolean>>({});
  const deck = useMemo(() => {
    const base = (lesson?.items ?? []).filter((it) => it.t === 'define' || it.t === 'fill');
    return order ? shuffle(base) : base;
  }, [lesson, order]);
  if (!lesson) return <div className="card"><h1>الدرس غير موجود</h1><Link to="/">الرئيسية</Link></div>;
  if (!deck.length) return <div className="card"><h1>مفيش بطاقات في الدرس ده</h1><Link to="/">الرئيسية</Link></div>;
  const card = deck[Math.min(i, deck.length - 1)];
  const language = state.settings.language;
  const go = (step: number) => { setI((i + step + deck.length) % deck.length); setOpen(false); };
  const mark = (value: boolean) => { setKnown({ ...known, [card.uid]: value }); go(1); };
  const knownCount = deck.filter((d) => known[d.uid]).length;
  return (
    <>
      <div className="page-head">
        <h1>بطاقات المصطلحات</h1>
        <p><LessonName of={lesson} /></p>
      </div>
      <section className="flash-wrap card">
        <div className="flash-top">
          <span className="chip"><bdi>{number(i + 1)}</bdi> / <bdi>{number(deck.length)}</bdi></span>
          <span className="chip ok-chip">عارفها <bdi>{number(knownCount)}</bdi></span>
          <button type="button" onClick={() => { setOrder(order + 1); setI(0); setOpen(false); }}>خلط</button>
        </div>
        <button type="button" className="flash-card" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="flash-side">{open ? 'الإجابة' : 'السؤال'}</span>
          <span className="flash-body">
            {open
              ? <Text en={answerOf(card, false)} ar={answerOf(card, true)} language={language} />
              : <Text en={card.q} ar={card.ar.q} language={language} />}
          </span>
          <small>{open ? 'اضغط للرجوع للسؤال' : 'اضغط لإظهار الإجابة'}</small>
        </button>
        <div className="flash-actions">
          <button type="button" onClick={() => go(-1)}>السابق</button>
          <button type="button" onClick={() => mark(false)}>أعيدها</button>
          <button type="button" className="primary" onClick={() => mark(true)}>عارفها</button>
          <button type="button" onClick={() => go(1)}>التالي</button>
        </div>
      </section>
    </>
  );
}
