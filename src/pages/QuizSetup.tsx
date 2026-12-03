import { LessonName } from '../components/LessonName';
import { ModelExam } from '../components/ModelExam';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { abdoLessons, byConcept, byLesson, conceptItems, items, lessons, lessonsOf, mainLessons } from '../bank';
import { bankChoices, useBankChoice, type BankChoice } from '../store/bankChoice';
import { buildQuiz, lessonRange, shuffle } from '../engine/select';
import { createSession, defaults } from '../engine/session';
import { entityName, kind } from '../i18n';
import { useBank, useNumber } from '../store/context';
import { types, type Kind, type QuizOptions } from '../types';
import { notesLink } from './Notes';

const ids = lessons.map((lesson) => lesson.id);
const amounts = [10, 20, 50] as const;
const sources = {
  all: 'الكل',
  bad: 'أخطائي',
  star: 'المفضلة ⭐',
  new: 'لم أحلها بعد',
};
type Scope = 'all' | 'range' | 'pick';
const scopeNames: Record<Scope, string> = {
  all: 'الكل',
  range: 'من درس إلى درس',
  pick: 'اختيار بالاسم',
};

function boundedNumber(value: number, max: number) {
  return Number.isFinite(value) ? Math.floor(Math.max(0, Math.min(max, value))) : 0;
}

export function QuizSetup() {
  const [params] = useSearchParams();
  const lesson = params.get('lesson');
  const concept = params.get('concept');
  return (
    <Setup
      key={params.toString()}
      group={params.get('group')}
      lesson={lesson && byLesson.has(lesson) ? lesson : null}
      concept={concept && byConcept.has(concept) ? concept : null}
      typeParam={types.find((t) => t === params.get('type')) ?? null}
    />
  );
}

function Setup({
  lesson,
  group,
  concept,
  typeParam,
}: {
  lesson: string | null;
  group: string | null;
  concept: string | null;
  typeParam: Kind | null;
}) {
  const { state, set } = useBank();
  const fromParams: BankChoice | null =
    group === 'main' || group === 'abdo' ? group : lesson ? (byLesson.get(lesson)?.group === 'abdo' ? 'abdo' : 'main') : concept ? 'all' : null;
  const [choice, choose] = useBankChoice(fromParams);
  const pool = lessonsOf(choice);
  const poolIds = pool.map((l) => l.id);
  const number = useNumber();
  const navigate = useNavigate();
  const [opts, setOpts] = useState<QuizOptions>(() => {
    if (concept) {
      const linked = conceptItems.get(concept) ?? [];
      return {
        ...defaults(state, [...new Set(linked.map((item) => item.lessonId))]),
        concept,
        shuffle: false,
      };
    }
    const saved = state.quiz
      ? { ...state.quiz, lessons: state.quiz.lessons.filter((id) => poolIds.includes(id)) }
      : null;
    const selectedGroup = group === 'main' ? mainLessons : lessons.filter(l => l.group === group);
    let base = lesson ? defaults(state, [lesson]) : selectedGroup.length
      ? defaults(state, selectedGroup.map(l => l.id)) : saved?.lessons.length ? saved : defaults(state, poolIds);
    if (base.lessons.some(id => !ids.includes(id))) {
      const topicItems = [...new Set(base.lessons.flatMap(id => byLesson.get(id)?.items.map(q => q.uid) ?? []))];
      const selected = new Set(topicItems);
      base = { ...base, lessons: lessons.filter(l => l.items.some(q => selected.has(q.uid))).map(l => l.id), topicItems };
    }
    return typeParam ? { ...base, types: [typeParam] } : base;
  });
  const [scope, setScope] = useState<Scope>(() =>
    lesson || concept || opts.lessons.length !== poolIds.length ? 'pick' : 'all',
  );
  const [first, setFirst] = useState(poolIds[0]);
  const [last, setLast] = useState(poolIds[poolIds.length - 1]);
  useEffect(() => {
    set((state) => ({ ...state, quiz: opts }));
  }, [opts, set]);
  const activeConcept = opts.concept ? byConcept.get(opts.concept) : undefined;
  const preview = useMemo(
    () => buildQuiz(items, { ...opts, shuffle: false }, state.items),
    [opts, state.items],
  );
  const pages = preview.map((item) => item.p);
  const amount = opts.count === 'all' ? 'all' : opts.limit;
  const changed = [
    opts.types.length !== types.length,
    opts.source !== 'all',
    !!opts.from || !!opts.to,
    opts.mode !== 'practice',
    !!opts.minutes,
    !!activeConcept || !!opts.topicItems,
    opts.shuffleOptions,
  ].filter(Boolean).length;

  function patch(update: Partial<QuizOptions>) {
    setOpts((previous) => ({ ...previous, ...update }));
  }
  function chooseScope(next: Scope) {
    setScope(next);
    if (next === 'all') patch({ lessons: poolIds, topicItems: undefined, concept: undefined });
    if (next === 'range') patch({ topicItems: undefined, concept: undefined, lessons: lessonRange(poolIds, first, last) });
  }
  function pickRange(a: string, b: string) {
    setFirst(a);
    setLast(b);
    patch({ topicItems: undefined, concept: undefined, lessons: lessonRange(poolIds, a, b) });
  }
  function chooseBank(next: BankChoice) {
    const nextIds = lessonsOf(next).map((l) => l.id);
    choose(next);
    setScope('all');
    setFirst(nextIds[0]);
    setLast(nextIds[nextIds.length - 1]);
    patch({ lessons: nextIds, topicItems: undefined, concept: undefined });
  }
  /** In «الاتنين» the two banks are listed apart; numbers count inside the chosen bank. */
  const parts = choice === 'all'
    ? [{ label: 'البنك الأساسي', list: mainLessons }, { label: 'بنك عبده السس', list: abdoLessons }]
    : [{ label: '', list: pool }];
  const options = parts.map(({ label, list }) => {
    const rows = list.map((l, i) => (
      <option key={l.id} value={l.id}>
        {number(i + 1)} · {entityName(l, state.settings.language)}
      </option>
    ));
    return label ? <optgroup key={label} label={label}>{rows}</optgroup> : rows;
  });
  function preset(
    selected: string[],
    kinds: QuizOptions['types'] = [...types],
    source: QuizOptions['source'] = 'all',
  ) {
    setScope('pick');
    patch({ topicItems: undefined, concept: undefined, lessons: selected, types: kinds, source, from: undefined, to: undefined, count: 'all' });
  }
  function toggleGroup(group: typeof lessons, checked: boolean) {
    const chosen = new Set(opts.lessons);
    for (const l of group) {
      if (checked) chosen.add(l.id);
      else chosen.delete(l.id);
    }
    patch({ topicItems: undefined, concept: undefined, lessons: poolIds.filter((id) => chosen.has(id)) });
  }
  function setAmount(n: 'all' | number) {
    if (n === 'all') patch({ count: 'all' });
    else patch({ count: opts.shuffle ? 'random' : 'first', limit: n });
  }
  function setOrder(random: boolean) {
    patch({
      shuffle: random,
      count: opts.count === 'all' ? 'all' : random ? 'random' : 'first',
    });
  }
  function start() {
    const selected = opts.shuffle ? shuffle(preview) : preview;
    if (!selected.length) return;
    set((s) => ({ ...s, session: createSession(selected, opts), quiz: opts }));
    navigate('/quiz/run');
  }

  return (
    <div className="setup-simple">
      <div className="page-head">
        <h1>كويز</h1>
      </div>
      <ModelExam />

      <section className="block">
        <h2>البنك</h2>
        <div className="seg" role="group" aria-label="اختيار البنك">
          {bankChoices.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={choice === id} onClick={() => chooseBank(id)}>
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="block">
        <h2>{choice === 'abdo' ? 'الموديول' : 'الدروس'}</h2>
        {choice === 'abdo' ? (
          <div className="seg" role="group" aria-label="اختيار الموديول">
            {[
              { label: 'الاتنين', ids: poolIds },
              ...pool.map((l) => ({ label: l.titleAr.split(' - ')[0], ids: [l.id] })),
            ].map(({ label, ids: chosen }) => (
              <button
                key={label}
                type="button"
                aria-pressed={opts.lessons.length === chosen.length && chosen.every((id) => opts.lessons.includes(id))}
                onClick={() => patch({ lessons: chosen, topicItems: undefined, concept: undefined })}
              >
                {label}
              </button>
            ))}
          </div>
        ) : (<>
        <div className="seg" role="group" aria-label="اختيار الدروس">
          {(Object.keys(scopeNames) as Scope[]).map((s) => (
            <button key={s} type="button" aria-pressed={scope === s} onClick={() => chooseScope(s)}>
              {scopeNames[s]}
            </button>
          ))}
        </div>
        {scope === 'range' && (
          <div className="fields">
            <label>
              من درس
              <select value={first} onChange={(e) => pickRange(e.target.value, last)}>
                {options}
              </select>
            </label>
            <label>
              إلى درس
              <select value={last} onChange={(e) => pickRange(first, e.target.value)}>
                {options}
              </select>
            </label>
            <small>{number(opts.lessons.length)} دروس محددة</small>
          </div>
        )}
        {scope === 'pick' && (
          <>
            <div className="chip-row" role="group" aria-label="اختيارات سريعة">
              <button type="button" onClick={() => preset(poolIds, ['mcq'])}>
                كل MCQ
              </button>
              <button type="button" onClick={() => preset(poolIds, ['tf'])}>
                كل صح/غلط
              </button>
              <button type="button" onClick={() => preset(poolIds, [...types], 'bad')}>
                أخطائي
              </button>
            </div>
            {parts.map(({ label, list }) => (
              <div className="topic-checks" key={label || 'pool'}>
                {label && <h3 className="topic-checks-head">{label}</h3>}
                {list.map((l, i) => (
                  <label className="choice" key={l.id}>
                    <input
                      type="checkbox"
                      checked={opts.lessons.includes(l.id)}
                      onChange={(e) => toggleGroup([l], e.target.checked)}
                    />
                    <span>
                      <bdi>{number(i + 1)}</bdi> · <LessonName of={l} />
                    </span>
                    <bdi className="chip">{number(l.items.length)}</bdi>
                  </label>
                ))}
              </div>
            ))}
          </>
        )}
        </>)}
      </section>

      <section className="block">
        <h2>عدد الأسئلة</h2>
        <div className="chip-row" role="group" aria-label="عدد الأسئلة">
          {amounts.map((n) => (
            <button key={n} type="button" aria-pressed={amount === n} onClick={() => setAmount(n)}>
              <bdi>{number(n)}</bdi>
            </button>
          ))}
          <button type="button" aria-pressed={amount === 'all'} onClick={() => setAmount('all')}>
            الكل
          </button>
        </div>
        <div className="seg two" role="group" aria-label="ترتيب الأسئلة">
          <button type="button" aria-pressed={!opts.shuffle} onClick={() => setOrder(false)}>
            بترتيب البنك
          </button>
          <button type="button" aria-pressed={opts.shuffle} onClick={() => setOrder(true)}>
            عشوائي
          </button>
        </div>
      </section>

      <details className="advanced">
        <summary>
          خيارات متقدمة
          {changed > 0 && <bdi className="chip">{number(changed)} مفعّلة</bdi>}
        </summary>
        <div className="advanced-body">
      {state.session && (
        <div className="block actions">
          <Link className="button" to="/quiz/run">
            استكمل الكويز
          </Link>
        </div>
      )}
      {activeConcept && (
        <section className="block">
          <h2>{activeConcept.titleAr}</h2>
          <div className="actions">
            <Link className="button" to={notesLink(activeConcept.id)}>
              الأسئلة المرتبطة
            </Link>
            <button onClick={() => patch({ concept: undefined })}>أزل فلتر المفهوم</button>
          </div>
        </section>
      )}

          {opts.topicItems && <button onClick={() => patch({ topicItems: undefined })}>إزالة تحديد الموضوع</button>}
          <div className="chip-row" role="group" aria-label="أنواع الأسئلة">
            {types.map((t) => (
              <label key={t}>
                <input
                  type="checkbox"
                  checked={opts.types.includes(t)}
                  onChange={(e) =>
                    patch({
                      types: e.target.checked
                        ? [...opts.types, t]
                        : opts.types.filter((type) => type !== t),
                    })
                  }
                />
                {kind[t]}
              </label>
            ))}
          </div>
          <div className="fields">
            <label>
              المصدر
              <select
                value={opts.source}
                onChange={(e) => patch({ source: e.target.value as QuizOptions['source'] })}
              >
                {Object.entries(sources).map(([k, v]) => (
                  <option value={k} key={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label>
              الوضع
              <select
                value={opts.mode}
                onChange={(e) => patch({ mode: e.target.value as QuizOptions['mode'] })}
              >
                <option value="practice">تدريب</option>
                <option value="exam">امتحان</option>
              </select>
            </label>
          </div>
          <div className="fields">
            <label>
              من سؤال #
              <input
                type="number"
                min="1"
                max={items.length}
                value={opts.from ?? ''}
                onChange={(e) =>
                  patch({ from: boundedNumber(e.target.valueAsNumber, items.length) || undefined })
                }
              />
            </label>
            <label>
              إلى سؤال #
              <input
                type="number"
                min="1"
                max={items.length}
                value={opts.to ?? ''}
                onChange={(e) =>
                  patch({ to: boundedNumber(e.target.valueAsNumber, items.length) || undefined })
                }
              />
            </label>
          </div>
          <div className="fields">
            <label>
              مؤقّت بالدقائق (اختياري)
              <input
                type="number"
                min="1"
                value={opts.minutes || ''}
                onChange={(e) =>
                  patch({ minutes: boundedNumber(e.target.valueAsNumber, Number.MAX_SAFE_INTEGER / 60) })
                }
              />
            </label>
            <label>
              ترتيب خيارات الاختيار من متعدد
              <select
                value={Number(opts.shuffleOptions)}
                onChange={(e) => patch({ shuffleOptions: e.target.value === '1' })}
              >
                <option value="0">بترتيب البنك</option>
                <option value="1">عشوائي</option>
              </select>
            </label>
          </div>
        </div>
      </details>

      <div className="action-bar">
        <output aria-live="polite">
          {preview.length ? (
            <>
              <bdi>{number(preview.length)}</bdi> سؤال · <bdi>{number(new Set(preview.map((q) => q.lessonId)).size)}</bdi>{' '}
              درسًا
              {pages.length > 0 && (
                <>
                  {' '}
                  · ص{' '}
                  <bdi dir="ltr">
                    {Math.min(...pages)}–{Math.max(...pages)}
                  </bdi>
                </>
              )}
            </>
          ) : opts.lessons.length === 0 ? (
            'اختار درس واحد على الأقل'
          ) : (
            'مفيش أسئلة مطابقة للاختيار'
          )}
        </output>
        <button className="primary" disabled={!preview.length} onClick={start}>
          ابدأ الكويز
        </button>
      </div>
    </div>
  );
}
