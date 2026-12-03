import { LessonName } from '../components/LessonName';
import { Link, useSearchParams } from 'react-router-dom';
import { abdoLessons, byId, byLesson, items, lessons, mainLessons, searchIndex } from '../bank';
import { kind } from '../i18n';
import { types } from '../types';
import { BankTopBar } from '../components/BankChrome';
import { Distribution } from '../components/Distribution';
import { Ring } from '../components/Ring';
import { Icon } from '../components/Icon';
import { studyLink, Text } from '../components/Question';
import { searchKey } from '../engine/normalize';

import { useBank, useNumber } from '../store/context';
import { ConceptSearchResults } from './Notes';

function BankHero() {
  const number = useNumber();
  return (
    <section className="hero">
      <div className="hero-main">
        <h1>بنك أسئلة تمريض النساء والتوليد</h1>
        <dl className="hero-stats">
          <div><Icon name="book"/><dt>درسًا</dt><dd data-total="lessons"><bdi>{number(lessons.length)}</bdi></dd></div>
          <div><Icon name="quiz"/><dt>سؤالًا</dt><dd data-total="items"><bdi>{number(items.length)}</bdi></dd></div>
        </dl>
        <div className="hero-actions">
          <Link className="button hero-study" to="/study"><Icon name="book"/>مذاكرة</Link>
          <Link className="button hero-quiz" to="/quiz"><Icon name="play"/>ابدأ كويز</Link>
        </div>
      </div>
      <Distribution />
    </section>
  );
}

function ContinueCard() {
  const { state } = useBank();
  const number = useNumber();
  const latest = Object.entries(state.items).filter(([, p]) => p.seen || p.ok || p.bad).sort((a,b) => b[1].last - a[1].last)[0];
  const recent = byId.get(state.last?.uid ?? latest?.[0] ?? '');
  if (!recent && !state.session) return null;
  const lesson = (recent && byLesson.get(recent.lessonId)) || lessons[0];
  const completed = items.filter((item) => state.items[item.uid]?.seen).length;
  return (
    <section className="card resume-card">
      <div className="resume-heading">
        <span className="tile-icon"><Icon name="clock"/></span>
        <div>
          <h2>أكمل من حيث توقفت</h2>
          <p>الدرس {number(lesson.index)} · {lesson.titleAr} / <bdi dir="ltr">{lesson.title}</bdi></p>
        </div>
      </div>
      <div className="resume-progress">
        <label htmlFor="bank-progress"><bdi>{number(completed)}</bdi> مكتمل</label>
        <progress id="bank-progress" max={items.length} value={completed}/>
      </div>
      <div className="resume-actions">
        <Link className="button primary" to={recent ? studyLink(recent) : '/study/' + lesson.id}>
          <Icon name="play"/>{recent ? 'متابعة' : 'ابدأ الدرس'}
        </Link>
        {state.session && <Link className="button" to="/quiz/run">استكمل الكويز</Link>}
      </div>
    </section>
  );
}

function LessonList({ list, id, title, intro, group }: { list: typeof lessons; id: string; title: string; intro?: string; group?: string }) {
  const { state } = useBank();
  const number = useNumber();
  const seen = (uid: string) => {
    const entry = state.items[uid];
    return !!(entry?.seen || entry?.ok || entry?.bad);
  };
  return (
    <section className={'card catalog' + (group ? ' catalog-' + group : '')} aria-labelledby={id}>
      <h2 id={id} className="catalog-heading"><span className="tile-icon"><Icon name="book"/></span>{title}</h2>
      {intro && (
        <div className="catalog-intro">
          <p>{intro}</p>
          {group && <Link className="button primary" to={'/quiz?group=' + group}><Icon name="play"/>كويز على البنك كله</Link>}
        </div>
      )}
      <div className="topic-list">
        {list.map((lesson) => {
          const done = lesson.items.filter((item) => seen(item.uid)).length;
          return (
            <article className="topic-card" key={lesson.id}>
              <div className="topic-main">
                <Ring value={(done / lesson.items.length) * 100} label={'تقدم الدرس ' + number(Math.round((done / lesson.items.length) * 100)) + '٪'} />
                <span className="topic-text">
                  <strong><LessonName of={lesson} /></strong>
                  <small lang="ar">{lesson.descAr}</small>
                  <span className="chips">
                    {types.filter((t) => lesson.counts[t]).map((t) => (
                      <span className="chip" key={t}>{kind[t]} <bdi>{number(lesson.counts[t] ?? 0)}</bdi></span>
                    ))}
                  </span>
                </span>
              </div>
              <div className="topic-actions">
                <Link className="button primary" to={'/study/' + lesson.id}><Icon name="book"/>مذاكرة</Link>
                <Link className="button" to={'/quiz?lesson=' + lesson.id}><Icon name="quiz"/>كويز</Link>
                {lesson.counts.define || lesson.counts.fill ? <Link className="button" to={'/flash/' + lesson.id}><Icon name="copy"/>بطاقات</Link> : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function SearchResults({ term }: { term: string }) {
  const number = useNumber();
  const matches = searchIndex.filter((entry) => entry.text.includes(term));
  return (
    <>
      <section className="card bank-results">
        <h1>نتائج الأسئلة <bdi>({number(matches.length)})</bdi></h1>
        {!matches.length && <p>لا توجد أسئلة مطابقة.</p>}
        {lessons.map((lesson) => {
          const found = matches.filter(({ item }) => item.lessonId === lesson.id);
          return found.length > 0 && (
            <section key={lesson.id} className="result-group">
              <h2><LessonName of={lesson} /></h2>
              <ul className="search-results">
                {found.map(({ item }) => (
                  <li key={item.uid}>
                    <Link to={studyLink(item)}>
                      <span className="chip"><bdi>#{item.n}</bdi> · ص <bdi>{item.p}</bdi></span>
                      <Text en={item.q} ar={item.ar.q} language="both" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </section>
      <ConceptSearchResults query={term} />
    </>
  );
}

export function Catalog({ home = false }: { home?: boolean }) {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const term = searchKey(query);
  const number = useNumber();
  return (
    <>
      <BankTopBar query={query} onQuery={(value) => setParams(value ? { q: value } : {}, { replace: true })} />
      {term ? (
        <SearchResults term={term}/>
      ) : (
        <>
          {home ? <BankHero/> : <div className="page-head"><h1>مذاكرة</h1></div>}
          <ContinueCard/>
          <LessonList list={mainLessons} id="catalog-heading" title="الدروس" />
          <LessonList
            list={abdoLessons}
            id="abdo-heading"
            title="بنك عبده السس"
            group="abdo"
            intro={'بنك منفصل (موديول 2 و3) متفرغ سؤال سؤال من ورق عبده السس: ' + number(abdoLessons.reduce((n, l) => n + l.items.length, 0)) + ' سؤال بالإنجليزي مع الترجمة.'}
          />
        </>
      )}
    </>
  );
}
