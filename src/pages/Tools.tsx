import { useState } from 'react';
import { glossary } from '../bank';
import { InlineBidi } from '../components/InlineBidi';
import { useNumber } from '../store/context';
import { searchKey } from '../engine/normalize';
import { useBank } from '../store/context';
import { migrate, newProgress, type Settings as Preferences } from '../store/progress';

export function Glossary() {
  const number = useNumber();
  const [query, setQuery] = useState('');
  const term = searchKey(query);
  const found = glossary.terms.filter(
    (t) => searchKey(t.en).includes(term) || searchKey(t.ar).includes(term),
  );
  return (
    <>
      <div className="page-head">
        <h1>المصطلحات</h1>
        <p>
          <bdi>{number(found.length)}</bdi> مصطلح
        </p>
      </div>
      <div className="search-panel">
        <label>
          ابحث بالعربي أو بالإنجليزي
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>
      {!found.length && <p>لا توجد نتائج.</p>}
      <div className="stack">
        {glossary.categories.map((c) => {
          const entries = found.filter((t) => t.cat === c.id);
          return (
            entries.length > 0 && (
              <section className="card" key={c.id}>
                <h2>{c.titleAr}</h2>
                <dl className="glossary">
                  {entries.map((t, i) => (
                    <div key={i}>
                      <dt dir="ltr" lang="en">
                        <bdi>{t.en}</bdi>
                      </dt>
                      <dd lang="ar" dir="rtl">
                        <InlineBidi text={t.ar} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )
          );
        })}
      </div>
    </>
  );
}
export function Settings() {
  const { state, set } = useBank();
  const [status, setStatus] = useState('');
  function change(patch: Partial<Preferences>) {
    set((s) => ({
      ...s,
      quiz: s.quiz
        ? {
            ...s.quiz,
            ...(patch.shuffle === undefined ? {} : { shuffle: patch.shuffle }),
            ...(patch.shuffleOptions === undefined ? {} : { shuffleOptions: patch.shuffleOptions }),
          }
        : undefined,
      settings: { ...s.settings, ...patch },
    }));
  }
  function exportFile() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = 'maternity-progress.json';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('تم تصدير التقدم.');
  }
  async function importFile(file: File) {
    try {
      const next = migrate(JSON.parse(await file.text()));
      set(next);
      setStatus('تم استيراد التقدم.');
    } catch {
      setStatus('تعذّر استيراد ملف التقدم.');
    }
  }
  return (
    <>
      <div className="page-head">
        <h1>الإعدادات</h1>
      </div>
      <div className="two-col">
        <section className="card">
          <h2>العرض</h2>
          <label>
            المظهر
            <select
              value={state.settings.theme}
              onChange={(e) => change({ theme: e.target.value as Preferences['theme'] })}
            >
              <option value="light">فاتح</option>
              <option value="dark">داكن</option>
              <option value="auto">تلقائي</option>
            </select>
          </label>
          <label>
            شكل الأرقام
            <select
              value={state.settings.digits}
              onChange={(e) => change({ digits: e.target.value as Preferences['digits'] })}
            >
              <option value="arabic">أرقام عربية</option>
              <option value="english">أرقام إنجليزية</option>
            </select>
          </label>
          <label>
            حجم الخط
            <select
              value={state.settings.size}
              onChange={(e) => change({ size: Number(e.target.value) })}
            >
              <option value="0">صغير</option>
              <option value="1">عادي</option>
              <option value="2">كبير</option>
              <option value="3">كبير جدًا</option>
            </select>
          </label>
          <label>
            لغة الأسئلة
            <select
              value={state.settings.language}
              onChange={(e) => change({ language: e.target.value as Preferences['language'] })}
            >
              <option value="en">الإنجليزية</option>
              <option value="both">الإنجليزية والعربية</option>
              <option value="ar">العربية</option>
            </select>
          </label>
        </section>
        <section className="card">
          <h2>المذاكرة والكويز</h2>
          <label className="choice">
            <input
              type="checkbox"
              checked={state.settings.answers}
              onChange={(e) => change({ answers: e.target.checked })}
            />
            إظهار الإجابات عند بدء المذاكرة
          </label>
          <label className="choice">
            <input
              type="checkbox"
              checked={state.settings.shuffle}
              onChange={(e) => change({ shuffle: e.target.checked })}
            />
            ترتيب الأسئلة عشوائيًا
          </label>
          <label className="choice">
            <input
              type="checkbox"
              checked={state.settings.shuffleOptions}
              onChange={(e) => change({ shuffleOptions: e.target.checked })}
            />
            ترتيب خيارات الإجابة عشوائيًا
          </label>
        </section>
        <section className="card">
          <h2>حفظ التقدم</h2>
          <div className="actions">
            <button onClick={exportFile}>تصدير التقدم</button>
            <button
              className="danger"
              onClick={() => {
                if (window.confirm('هل تريد حذف تقدمك وإعداداتك من هذا المتصفح؟')) {
                  set(newProgress());
                  setStatus('تم حذف التقدم.');
                }
              }}
            >
              حذف التقدم
            </button>
          </div>
          <label>
            استيراد التقدم
            <input
              type="file"
              accept=".json,application/json"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void importFile(file);
                e.target.value = '';
              }}
            />
          </label>
          <p role="status">{status}</p>
        </section>
      </div>
    </>
  );
}
