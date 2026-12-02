import { useState } from 'react';
import { gestation, isoDay, naegele, parseDay } from '../engine/edd';
import { useNumber } from '../store/context';

const tables: { id: string; title: string; head: string[]; rows: string[][] }[] = [
  {
    id: 'abortion', title: 'Types of abortion', head: ['Type', 'Bleeding', 'Pain', 'Cervical os', 'Notes'],
    rows: [
      ['Threatened', 'Mild, bright red', 'May or may not be present', 'Closed', 'Membranes intact; fetus alive'],
      ['Inevitable', 'Excessive, with clots', 'Severe colicky pain', 'Dilated', 'Membranes ruptured'],
      ['Incomplete', 'Severe', 'May be present', 'Partly closed', 'Uterus soft and smaller than expected'],
      ['Complete', 'Minimal', 'Stops', 'Closed', 'Uterus hard and much smaller'],
      ['Missed', 'None or brownish discharge', 'None', 'Closed', 'Fetus dead and retained; no FHR'],
      ['Septic', 'Offensive', 'Tender, painful uterus', 'Varies', 'Fever, rapid pulse, shock'],
    ],
  },
  {
    id: 'late', title: 'Placenta previa vs abruptio placenta', head: ['Feature', 'Placenta previa', 'Abruptio placenta'],
    rows: [
      ['Definition', 'Abnormally situated placenta in the lower uterine segment', 'Premature separation of a normally situated placenta'],
      ['Bleeding', 'Bright red, recurrent', 'Dark red'],
      ['Pain', 'Painless', 'Abdominal pain'],
      ['Uterus', 'Soft and painless', 'Tender'],
      ['Fetus', 'Parts easy to feel, FHR audible', 'Parts difficult to feel, FHR may be absent'],
      ['Vaginal examination', 'Contraindicated', '-'],
    ],
  },
  {
    id: 'moleEctopic', title: 'Hydatidiform mole vs ectopic pregnancy', head: ['Feature', 'Hydatidiform mole', 'Ectopic pregnancy'],
    rows: [
      ['Definition', 'Gross malformation of trophoblast; avascular villi', 'Pregnancy outside the uterine cavity'],
      ['Uterus', 'Larger than expected', 'Usually smaller than dates'],
      ['Key sign', 'Excessive vomiting, passage of vesicles', 'Sudden severe colicky pain in one iliac fossa'],
      ['Pregnancy test', 'Highly positive', 'Positive'],
      ['Main complication', 'Choriocarcinoma', 'Hemorrhage and shock'],
    ],
  },
  {
    id: 'labor', title: 'True vs false labor pain', head: ['Feature', 'True labor', 'False labor'],
    rows: [
      ['Regularity', 'Regular', 'Irregular'],
      ['Frequency / intensity', 'Progressively increase', 'No progressive increase'],
      ['Analgesia', 'Not relieved', 'Usually relieved'],
      ['Site of pain', 'Back, radiating to abdomen', 'Abdomen'],
      ['Cervix', 'Dilates', 'No change'],
      ['Walking', 'Increases pain', 'No effect'],
    ],
  },
  {
    id: 'placenta', title: 'Schultze vs Duncan method', head: ['Feature', 'Schultze', 'Duncan'],
    rows: [
      ['Frequency', 'About 97%', 'About 3%'],
      ['Separation starts', 'At the center', 'At the edges'],
      ['Bleeding', 'Less', 'More'],
      ['Retained membranes', 'Less', 'More'],
    ],
  },
  {
    id: 'eclampsia', title: 'Pre-eclampsia vs eclampsia', head: ['Feature', 'Pre-eclampsia', 'Eclampsia'],
    rows: [
      ['Blood pressure', 'High', 'High'],
      ['Proteinuria', 'Present', 'Present'],
      ['Seizures', 'No', 'Yes (clonic stage)'],
      ['Coma', 'No', 'May occur'],
      ['Seizure prevention', '-', 'Magnesium sulfate'],
    ],
  },
];

const stages: { title: string; when: string; steps: string[] }[] = [
  {
    title: 'First stage', when: 'True labor pain until full cervical dilatation (10 cm)',
    steps: [
      'Regular true contractions begin and the show appears.',
      'Latent phase: 0-3 cm, contractions every 10-15 minutes, each lasting more than 20 seconds.',
      'Active phase: 4-10 cm, contractions every 3-5 minutes, each lasting more than 40 seconds.',
      'Nursing: ambulation and position changes, empty the bladder every 2 hours, soft diet and fluids, non-pharmacological pain relief, follow the partograph.',
      'No bearing down in this stage: it exhausts the mother and causes cervical edema.',
    ],
  },
  {
    title: 'Second stage', when: 'Full dilatation until delivery of the baby',
    steps: [
      'Full dilatation and complete effacement; the urge to bear down appears.',
      'The mother bears down with each contraction and the presenting part appears at the vulva.',
      'Crowning: the vulva is distended by the fetal head and does not recede after the contraction.',
      'Mechanism: descent, engagement, flexion, internal rotation, extension, restitution, external rotation, delivery of shoulder.',
      'Nursing: maintain flexion of the head to prevent perineal tear, then receive and warm the baby.',
    ],
  },
  {
    title: 'Third stage', when: 'Delivery of the baby until delivery of the placenta',
    steps: [
      'The uterus contracts and the placenta separates: Schultze (center first) or Duncan (edges first).',
      'Signs of separation: uterus smaller, harder, higher and globular; gush of blood; cord lengthens; loss of cord pulsation.',
      'Nursing: inspect placenta (missing lobe?) and cord (two arteries, one vein), give oxytocic if ordered, estimate blood loss.',
    ],
  },
  {
    title: 'Fourth stage', when: 'First 2-4 hours after delivery of the placenta',
    steps: [
      'Observe mother and newborn to detect bleeding or problems early.',
      'Mother: vital signs every 15 minutes in the first hour; fundal firmness, height and position; lochia; perineum (REEDA).',
      'Massage the uterus only if it is boggy; watch for a distended bladder.',
      'Watch for severe perineal pain, rapid pulse, hypotension and severe headache.',
      'Early breastfeeding, warmth, rest and family attachment.',
    ],
  },
];

function Edd() {
  const number = useNumber();
  const [value, setValue] = useState('');
  const lmp = parseDay(value);
  const edd = lmp ? naegele(lmp) : null;
  const now = new Date();
  const ga = lmp ? gestation(lmp, new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))) : null;
  return (
    <section className="card tool-card" aria-labelledby="edd-h">
      <h2 id="edd-h">حاسبة موعد الولادة وأسبوع الحمل</h2>
      <label className="edd-field">
        <span>أول يوم في آخر دورة شهرية (LMP)</span>
        <input type="date" value={value} onChange={(e) => setValue(e.target.value)} />
      </label>
      {edd && (
        <dl className="edd-out">
          <div><dt>الموعد المتوقع (EDD)</dt><dd><bdi dir="ltr">{isoDay(edd)}</bdi></dd></div>
          {ga && <div><dt>عمر الحمل الآن</dt><dd><bdi>{number(ga.weeks)}</bdi> أسبوع و <bdi>{number(ga.days)}</bdi> يوم</dd></div>}
          {ga && <div><dt>الثلث</dt><dd>{['الأول', 'الثاني', 'الثالث'][ga.trimester - 1]}</dd></div>}
          {ga && <div><dt>المتبقي حتى الموعد</dt><dd><bdi>{number(Math.max(0, ga.daysLeft))}</bdi> يوم</dd></div>}
          {!ga && <div><dt>ملاحظة</dt><dd>التاريخ ده مش في مدة حمل حالية، والموعد المتوقع بس اتحسب.</dd></div>}
        </dl>
      )}
      <p className="muted">القاعدة (Naegele): أول يوم آخر دورة + 7 أيام − 3 شهور + سنة. المدة الطبيعية 280 يوم (40 أسبوع)، والموعد تقريبي ± 15 يوم.</p>
    </section>
  );
}

export function MaternityTools() {
  return (
    <>
      <div className="page-head">
        <h1>أدوات المذاكرة</h1>
        <p>حاسبة الموعد، جداول مقارنة جاهزة، وشرح مراحل الولادة خطوة بخطوة.</p>
      </div>
      <div className="stack">
        <Edd />
        <section className="card tool-card" aria-labelledby="cmp-h">
          <h2 id="cmp-h">Comparison tables <small className="muted">جداول مقارنة</small></h2>
          {tables.map((t) => (
            <details key={t.id} className="cmp">
              <summary>{t.title}</summary>
              <div className="cmp-scroll">
                <table>
                  <thead><tr>{t.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>{t.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i ? <td key={i}>{c}</td> : <th scope="row" key={i}>{c}</th>))}</tr>)}</tbody>
                </table>
              </div>
            </details>
          ))}
        </section>
        <section className="card tool-card" aria-labelledby="stg-h">
          <h2 id="stg-h">Stages of labor step by step <small className="muted">مراحل الولادة</small></h2>
          <ol className="stage-list">
            {stages.map((s) => (
              <li key={s.title}>
                <details>
                  <summary><strong>{s.title}</strong><small>{s.when}</small></summary>
                  <ol>{s.steps.map((x) => <li key={x}>{x}</li>)}</ol>
                </details>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
