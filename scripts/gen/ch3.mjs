import { fill, def, list, mcq, tf, match } from './h.mjs';
const o = (...x) => x;

export const terms = [
  fill('14', 11, 'labor-terms', 'It is the relationship of the fetal parts to each other.', 'Attitude', 'هي علاقة أجزاء الجنين ببعضها.', 'الوضع (Attitude)'),
  fill('15', 11, 'labor-terms', 'It is the shortening or taking up of the cervical canal.', 'Effacement', 'هو قِصَر (استدقاق) قناة عنق الرحم.', 'المحو (Effacement)'),
  fill('23', 11, 'labor-terms', 'It refers to the first part of the fetus which enters the pelvic brim or inlet and is felt by vaginal examination.', 'Presentation', 'يشير إلى أول جزء من الجنين يدخل حافة الحوض أو مدخله ويُحس بالفحص المهبلي.', 'التقدّم (Presentation)'),
  fill('24', 11, 'labor-terms', 'The woman who delivers for the first time.', 'Primipara', 'المرأة التي تلد للمرة الأولى.', 'بكرية الولادة (Primipara)'),
  fill('25', 11, 'labor-terms', 'It is the passage of the biparietal diameter of the fetal head through the pelvic brim.', 'Engagement', 'هو مرور القطر الجداري للرأس الجنيني من خلال حافة الحوض.', 'التعشيق/الانغراس (Engagement)'),
  fill('26', 11, 'stages-labor', 'It begins with full cervical dilatation and ends with complete delivery of the baby.', 'Second stage of labor', 'تبدأ باكتمال اتساع عنق الرحم وتنتهي بخروج الطفل بالكامل.', 'المرحلة الثانية من الولادة'),
];

export const define = [
  def('36', 11, 'labor-terms', 'Define: Primipara', 'The woman who delivers for the first time.', 'عرّف: بكرية الولادة (Primipara)', 'المرأة التي تلد للمرة الأولى.'),
  def('37', 11, 'labor-terms', 'Define: Normal labor', 'Expulsion of a mature viable fetus, presenting by vertex through the birth canal, spontaneously within a reasonable time (24 hours), without interference and without fetal or maternal complications.', 'عرّف: الولادة الطبيعية', 'طرد جنين ناضج حي، متقدم بالرأس، عبر قناة الولادة تلقائيًا خلال وقت معقول (24 ساعة)، بدون تدخل وبدون مضاعفات للأم أو الجنين.'),
  def('38', 11, 'true-false-labor', 'Define: Show', 'Blood-stained cervical mucus (the cervical mucus plug) noticed at the start of labor when the cervix starts to dilate.', 'عرّف: الإفراز المدمّم (Show)', 'مخاط عنق الرحم المختلط بالدم (سدادة مخاط العنق) الذي يُلاحظ عند بداية الولادة حين يبدأ العنق في الاتساع.'),
  def('39', 11, 'labor-terms', 'Define: Effacement', 'Shortening or taking up of the cervical canal.', 'عرّف: المحو (Effacement)', 'قِصَر (استدقاق) قناة عنق الرحم.'),
  def('40', 11, 'labor-terms', 'Define: Lie', 'Relationship of the long axis of the fetus to the long axis of the mother.', 'عرّف: الاستلقاء (Lie)', 'علاقة المحور الطولي للجنين بالمحور الطولي للأم.'),
  def('41', 11, 'labor-terms', 'Define: Immature labor', 'Termination of pregnancy between 20-28 weeks (fetal weight 500-1000 g), according to the supplied text.', 'عرّف: الولادة غير الناضجة', 'إنهاء الحمل بين 20 و28 أسبوعًا (وزن الجنين 500-1000 جم) حسب الكتاب المقرر.'),
  def('42', 11, 'labor-terms', 'Define: Premature labor', 'Termination of pregnancy between 28-38 weeks and fetal weight between 1000-2500 g, according to the supplied text.', 'عرّف: الولادة المبكرة (Premature)', 'إنهاء الحمل بين 28 و38 أسبوعًا ووزن الجنين بين 1000 و2500 جم حسب الكتاب المقرر.'),
  def('43', 11, 'labor-terms', 'Define: Post maturity', 'Prolongation of pregnancy two weeks or more over the EDD.', 'عرّف: زيادة النضج (Post maturity)', 'استمرار الحمل أسبوعين أو أكثر عن تاريخ الولادة المتوقع (EDD).'),
  def('44', 11, 'labor-terms', 'Define: Attitude', 'Relationship of the fetal parts to each other; normally general flexion.', 'عرّف: الوضع (Attitude)', 'علاقة أجزاء الجنين ببعضها؛ والطبيعي هو الانثناء العام.'),
  def('45', 11, 'labor-terms', 'Define: Presentation', 'The first part of the fetus that enters the pelvic brim/inlet and is felt by vaginal examination.', 'عرّف: التقدّم (Presentation)', 'أول جزء من الجنين يدخل حافة/مدخل الحوض ويُحس بالفحص المهبلي.'),
  def('46', 11, 'labor-terms', 'Define: Denominator', 'The landmark on the presenting part by which fetal position is known (e.g., occiput in vertex, chin in face, frontal bone in brow, sacrum in breech, scapula in shoulder).', 'عرّف: المؤشر (Denominator)', 'العلامة المميزة على الجزء المتقدم التي يُعرف بها وضع الجنين (مثل: القذال في الرأس، الذقن في الوجه، العظمة الجبهية في الجبهة، العجز في المقعدة، لوح الكتف في الكتف).'),
  def('47', 11, 'labor-terms', 'Define: Position', 'Relationship of a certain point on the presenting part of the fetus to the back of the mother.', 'عرّف: الوضعية (Position)', 'علاقة نقطة معينة على الجزء المتقدم من الجنين بظهر الأم.'),
  def('48', 11, 'stages-labor', 'Define: Crowning', 'Distention of the vulva by the largest diameter of the fetal skull (biparietal diameter) that does not recede after the contraction ends.', 'عرّف: التتويج (Crowning)', 'تمدد الفرج بأكبر قطر لجمجمة الجنين (القطر الجداري) ولا يتراجع بعد انتهاء الانقباض.'),
  def('49', 12, 'labor-terms', 'Define: Moulding', 'Decrease/change in fetal head size and shape by overlapping fetal skull bones to pass through the maternal pelvis.', 'عرّف: التشكّل (Moulding)', 'تغيّر/نقص في حجم وشكل رأس الجنين بتراكب عظام الجمجمة ليمر عبر حوض الأم.'),
  def('50', 12, 'labor-terms', 'Define: Engagement', 'Passage of the biparietal diameter of the fetal head through the pelvic brim.', 'عرّف: التعشيق (Engagement)', 'مرور القطر الجداري لرأس الجنين من حافة الحوض.'),
  def('51', 12, 'labor-care', 'Define: Partogram', 'A graphic analysis tool to follow the progress of labor and record events affecting mother and fetus.', 'عرّف: البارتوجرام (Partogram)', 'أداة تحليل بياني لمتابعة تقدم الولادة وتسجيل الأحداث المؤثرة على الأم والجنين.'),
  def('52', 12, 'stages-labor', 'Define: First stage of labor', 'Begins with true labor pain and ends with full cervical dilatation (10 cm).', 'عرّف: المرحلة الأولى من الولادة', 'تبدأ بألم الولادة الحقيقي وتنتهي باكتمال اتساع العنق (10 سم).'),
  def('53', 12, 'stages-labor', 'Define: Second stage of labor', 'Begins with full cervical dilatation and ends with complete delivery of the baby.', 'عرّف: المرحلة الثانية من الولادة', 'تبدأ باكتمال اتساع العنق وتنتهي بخروج الطفل بالكامل.'),
  def('54', 12, 'stages-labor', 'Define: Third stage of labor', 'Begins with complete delivery of the baby and ends with complete delivery of the placenta.', 'عرّف: المرحلة الثالثة من الولادة', 'تبدأ بخروج الطفل بالكامل وتنتهي بخروج المشيمة بالكامل.'),
  def('55', 12, 'stages-labor', 'Define: Fourth stage of labor', 'The immediate postpartum recovery period, the first 2-4 hours after delivery of the placenta.', 'عرّف: المرحلة الرابعة من الولادة', 'فترة التعافي مباشرة بعد الولادة، وهي أول 2-4 ساعات بعد خروج المشيمة.'),
];

export const complete = [
  list('26', 12, 'labor-factors', 'Complete: Factors affecting labor include', ['Passage', 'Passenger', 'Power', 'Psychological aspect', 'Prejudice (place and personnel)'], 'أكمل: العوامل المؤثرة على الولادة تشمل', ['الممر (Passage)', 'الراكب - الجنين (Passenger)', 'القوة (Power)', 'الجانب النفسي (Psychological)', 'المكان والفريق (Prejudice)']),
  list('27', 12, 'labor-care', 'Complete: Disadvantages of bearing down during the first stage of labor', ['Weakness of pelvic muscles', 'Genital or cord prolapse', 'Edema of the cervix', 'Placental insufficiency', 'Exhausted mother'], 'أكمل: عيوب الشدّ للأسفل (Bearing down) أثناء المرحلة الأولى', ['ضعف عضلات الحوض', 'تدلي الأعضاء التناسلية أو الحبل السري', 'تورم عنق الرحم', 'قصور المشيمة', 'إرهاق الأم']),
  list('28', 12, 'labor-care', 'Complete: Contraindications of vaginal examination include', ['Antepartum hemorrhage', 'Premature rupture of membranes', 'Cord prolapse', 'Urinary tract infection', 'Previous history of abortion', 'Obstructed labor'], 'أكمل: موانع الفحص المهبلي تشمل', ['النزيف قبل الولادة', 'التمزق المبكر للأغشية', 'تدلي الحبل السري', 'عدوى المسالك البولية', 'تاريخ سابق للإجهاض', 'الولادة المعسّرة (Obstructed labor)'], { flag: 'check', note: "This list follows the solved key as printed. For vaginal examination, antepartum hemorrhage (placenta previa) is the classic contraindication.", arnote: 'القائمة حسب المفتاح المحلول. أشهر مانع للفحص المهبلي هو النزيف قبل الولادة (المشيمة المنزاحة).' }),
  list('30', 12, 'labor-care', 'Complete: Signs of maternal distress during the first stage of labor', ['Flushing of face', 'Elevated pulse rate', 'Epigastric pain', 'Excessive respiration', 'Temperature elevation to 38 °C', 'Dark vomiting', 'Headache', 'Ketone bodies in urine'], 'أكمل: علامات الضيق (Distress) عند الأم أثناء المرحلة الأولى', ['احمرار الوجه', 'ارتفاع النبض', 'ألم أعلى البطن', 'تنفس زائد', 'ارتفاع الحرارة إلى 38°م', 'قيء داكن', 'صداع', 'أجسام كيتونية في البول']),
  list('33', 12, 'labor-care', 'Complete: Factors affecting bearing down are', ['Maternal condition (fatigue/severe pain)', 'Fear and anxiety', 'Childbirth education / labor preparation', 'Motivation for childbearing'], 'أكمل: العوامل المؤثرة على الشدّ للأسفل (Bearing down)', ['حالة الأم (إرهاق/ألم شديد)', 'الخوف والقلق', 'التثقيف والتحضير للولادة', 'الرغبة في الإنجاب']),
  list('35', 12, 'labor-care', 'Complete: Signs of fetal distress during labor are', ['Bradycardia (FHR below 100/min)', 'Tachycardia (above 160/min)', 'Meconium-stained amniotic fluid in cephalic presentation', 'Excessive formation of caput succedaneum'], 'أكمل: علامات ضيق الجنين أثناء الولادة', ['بطء القلب (أقل من 100/دقيقة)', 'تسارع القلب (أكثر من 160/دقيقة)', 'سائل أمنيوسي ملوّن بالعقي (Meconium) في التقدم الرأسي', 'تكوّن زائد للورم الرأسي (Caput succedaneum)']),
  list('57', 12, 'true-false-labor', 'Complete: Premonitory signs and symptoms of labor are', ['Lightening', 'Great pressure below', 'Frequency of micturition', 'False labor pain'], 'أكمل: العلامات التمهيدية (الإنذارية) للولادة', ['نزول الجنين (Lightening)', 'ضغط شديد بالأسفل', 'كثرة التبول', 'ألم الولادة الكاذب']),
  list('58', 12, 'labor-factors', 'Complete: The true pelvis is divided into', ['Pelvic inlet (brim)', 'Pelvic cavity (midpelvis)', 'Pelvic outlet'], 'أكمل: الحوض الحقيقي ينقسم إلى', ['مدخل الحوض (الحافة)', 'تجويف الحوض (الحوض الأوسط)', 'مخرج الحوض']),
  list('59', 12, 'labor-terms', 'Complete: Types of fetal disposition are', ['Presentation', 'Attitude', 'Lie', 'Position'], 'أكمل: أنواع ترتيب (Disposition) الجنين', ['التقدّم (Presentation)', 'الوضع (Attitude)', 'الاستلقاء (Lie)', 'الوضعية (Position)']),
  list('65', 12, 'labor-care', 'Complete: Nursing role in receiving the baby includes', ['Warmth', 'Care of respiration', 'Care of umbilical cord stump', 'Care of eyes', 'Newborn identification'], 'أكمل: دور التمريض في استقبال المولود', ['التدفئة', 'العناية بالتنفس', 'العناية بجذع الحبل السري', 'العناية بالعينين', 'تحديد هوية المولود (الإسوارة)']),
];

export const mcqs = [
  mcq('6', 12, 'labor-factors', 'Several factors affect labor. Which of the following refers to the Passenger?', o('Placenta', 'Membranes', 'Fetus', 'All the above'), 3, 'عدة عوامل تؤثر على الولادة، أيها يخص الراكب (Passenger)؟', o('المشيمة', 'الأغشية', 'الجنين', 'كل ما سبق'), { note: 'The placenta, membranes and fetus are all included in the passenger.', arnote: 'المشيمة والأغشية والجنين كلهم داخلين في الـ Passenger.' }),
  mcq('23', 12, 'labor-care', 'Pelvic examination is done to determine:', o('Fetal position & presentation', 'Disproportion between head & pelvis', 'Engagement of fetal head', 'All the above'), 3, 'يُجرى فحص الحوض لتحديد:', o('وضعية الجنين وتقدمه', 'عدم التناسب بين الرأس والحوض', 'تعشيق رأس الجنين', 'كل ما سبق')),
  mcq('24', 13, 'placental-sep', 'Schultze method of placental separation includes:', o('Less liability for bleeding', 'Retention of membranes', 'Separation started at the center', 'A & C'), 3, 'طريقة شولتز لانفصال المشيمة تشمل:', o('احتمال نزيف أقل', 'احتباس الأغشية', 'يبدأ الانفصال من المركز', 'A و C'), { note: 'Less liability for bleeding; separation starts at the center.', arnote: 'احتمال نزيف أقل؛ والانفصال يبدأ من المركز.' }),
  mcq('25', 13, 'true-false-labor', 'True labor pain is characterized by all the following except:', o('Increase in frequency, duration & intensity', 'Spasmodic colicky pain in back and abdomen', 'Not productive'), 2, 'ألم الولادة الحقيقي يتميز بكل التالي ما عدا:', o('زيادة في التكرار والمدة والشدة', 'ألم مغصي تقلصي في الظهر والبطن', 'غير مثمر (لا يُحدث تقدمًا)')),
  mcq('35', 13, 'labor-care', 'Bearing down should be encouraged during:', o('First stage', 'Second stage', 'Third stage', 'Fourth stage'), 1, 'يجب تشجيع الشدّ للأسفل (Bearing down) أثناء:', o('المرحلة الأولى', 'المرحلة الثانية', 'المرحلة الثالثة', 'المرحلة الرابعة')),
  mcq('37', 13, 'true-false-labor', 'The duration of uterine contractions should be timed from the:', o('End of a contraction to beginning of next', 'Beginning of one to beginning of next', 'End of one to end of next', 'Beginning to end of the same contraction'), 3, 'تُقاس مدة انقباضات الرحم من:', o('نهاية انقباض إلى بداية التالي', 'بداية انقباض إلى بداية التالي', 'نهاية انقباض إلى نهاية التالي', 'بداية الانقباض إلى نهايته نفسه')),
  mcq('43', 13, 'labor-terms', 'Effacement is the process by which the cervix is:', o('Opened to the widest diameters', 'Shortening & taking up of the cervical canal', 'Forced to move into the upper vagina'), 1, 'المحو (Effacement) هو العملية التي يكون فيها عنق الرحم:', o('يُفتح لأوسع الأقطار', 'يقصر وتُستدق قناته', 'يُدفع إلى أعلى المهبل')),
  mcq('44', 13, 'true-false-labor', 'Signs and symptoms of the onset of labor are:', o('True uterine contraction, show and cervical dilatation', 'False labor pain, show and quickening', 'Descent of the head, heart burn and broken waters'), 0, 'علامات وأعراض بداية الولادة هي:', o('انقباضات رحمية حقيقية والإفراز المدمّم واتساع العنق', 'ألم ولادة كاذب والإفراز المدمّم والإحساس بحركة الجنين', 'نزول الرأس وحرقان المعدة وانفجار المياه')),
  mcq('46', 13, 'true-false-labor', 'True labor pain is characterized by:', o('Not relieved by analgesic', 'Regular', 'Dilatation of cervix', 'All of the above'), 3, 'ألم الولادة الحقيقي يتميز بـ:', o('لا يزول بالمسكن', 'منتظم', 'اتساع العنق', 'كل ما سبق')),
  mcq('50', 13, 'labor-care', 'Bearing down should be encouraged during:', o('First stage', 'Second stage', 'Third stage', 'Fourth stage'), 1, 'يجب تشجيع الشدّ للأسفل أثناء:', o('المرحلة الأولى', 'المرحلة الثانية', 'المرحلة الثالثة', 'المرحلة الرابعة'), { note: 'This question is repeated in the bank (Q35 and Q50).', arnote: 'السؤال ده مكرر في البنك (35 و50).' }),
  mcq('51', 13, 'stages-labor', 'Active phase of labor is characterized by:', o('Contraction lasting >40 seconds', 'Contraction comes every 3-5 minutes', 'Cervical dilatation 4-10 cm', 'All of the above'), 3, 'تتميز المرحلة النشطة من الولادة بـ:', o('انقباضات تستمر أكثر من 40 ثانية', 'انقباضات كل 3-5 دقائق', 'اتساع العنق 4-10 سم', 'كل ما سبق')),
  mcq('52', 13, 'placental-sep', 'The umbilical cord contains:', o('Two arteries and one vein', 'Two veins and one artery', 'One artery and one vein', 'Two arteries and two veins'), 0, 'الحبل السري يحتوي على:', o('شريانين ووريد واحد', 'وريدين وشريان واحد', 'شريان ووريد', 'شريانين ووريدين')),
  mcq('53', 13, 'labor-factors', 'The normal site for the placenta is:', o('Lower uterine segment', 'Upper uterine segment', 'Cavity of the uterus'), 1, 'الموضع الطبيعي للمشيمة هو:', o('الجزء السفلي من الرحم', 'الجزء العلوي من الرحم', 'تجويف الرحم')),
  mcq('54', 13, 'labor-terms', 'The relationship of the fetal parts to each other is called:', o('Position', 'Attitude', 'Station', 'Effacement'), 1, 'علاقة أجزاء الجنين ببعضها تسمى:', o('الوضعية (Position)', 'الوضع (Attitude)', 'المستوى (Station)', 'المحو (Effacement)')),
  mcq('56', 13, 'labor-care', 'Over-distention of the bladder of a woman during the 1st stage of labor can lead to:', o('Ruptured uterus', 'Cord prolapse', 'Inhibit uterine contractions', 'Rupture of the membrane'), 2, 'امتلاء المثانة الزائد أثناء المرحلة الأولى قد يؤدي إلى:', o('تمزق الرحم', 'تدلي الحبل السري', 'تثبيط انقباضات الرحم', 'تمزق الأغشية')),
  mcq('57', 13, 'labor-terms', 'Descent of the fetal head into the true pelvis is called:', o('Effacement', 'Engagement', 'Station', 'Presentation'), 1, 'نزول رأس الجنين إلى الحوض الحقيقي يسمى:', o('المحو', 'التعشيق (Engagement)', 'المستوى (Station)', 'التقدّم')),
  mcq('62', 13, 'labor-terms', 'The fetal disposition that can affect the process of labor includes the following except:', o('Power', 'Lie', 'Presentation', 'Position'), 0, 'ترتيب الجنين الذي قد يؤثر على الولادة يشمل التالي ما عدا:', o('القوة (Power)', 'الاستلقاء (Lie)', 'التقدّم (Presentation)', 'الوضعية (Position)'), { note: 'Power is a labor factor, not a fetal disposition.', arnote: 'القوة (Power) عامل من عوامل الولادة مش من ترتيب الجنين.' }),
  mcq('63', 14, 'labor-factors', 'The true pelvis is composed of all of the following except:', o('Inlet (pelvic brim)', 'Outlet', 'False pelvis', 'Cavity (midpelvis)'), 2, 'يتكوّن الحوض الحقيقي من كل التالي ما عدا:', o('المدخل (حافة الحوض)', 'المخرج', 'الحوض الكاذب', 'التجويف (الحوض الأوسط)')),
  mcq('79', 14, 'true-false-labor', 'Lightening means:', o('Decrease of fetal head in size and shape by overlapping bones', 'Passage of biparietal diameter through pelvic brim', 'Graphic analysis tool to follow labor', 'Descent of fundal level at 32 weeks'), 3, 'نزول الجنين (Lightening) يعني:', o('نقص حجم وشكل رأس الجنين بتراكب العظام', 'مرور القطر الجداري من حافة الحوض', 'أداة تحليل بياني لمتابعة الولادة', 'انخفاض مستوى قاع الرحم عند الأسبوع 32')),
  mcq('86', 14, 'labor-care', 'Advantages of bearing down during the 2nd stage of labor are all of the following except:', o('Pushing down of fetus', 'Facilitate descent of head', 'Facilitate labor', 'Placental insufficiency'), 3, 'مزايا الشدّ للأسفل أثناء المرحلة الثانية هي كل التالي ما عدا:', o('دفع الجنين للأسفل', 'تسهيل نزول الرأس', 'تسهيل الولادة', 'قصور المشيمة')),
  mcq('87', 14, 'stages-labor', 'Full dilatation and complete effacement of the cervix is:', o('Criteria of 1st stage', 'Criteria of 2nd stage', 'Criteria of 3rd stage', 'Criteria of 4th stage'), 1, 'اكتمال الاتساع والمحو الكامل للعنق هو:', o('معيار المرحلة الأولى', 'معيار المرحلة الثانية', 'معيار المرحلة الثالثة', 'معيار المرحلة الرابعة')),
  mcq('88', 14, 'true-false-labor', 'Criteria of true labor contraction:', o('Irregular', 'Relieved by analgesic', 'Not productive', 'Increase in frequency, duration and intensity'), 3, 'معايير الانقباض الحقيقي في الولادة:', o('غير منتظم', 'يزول بالمسكن', 'غير مثمر', 'زيادة في التكرار والمدة والشدة'), { flag: 'check', note: 'In the bank this item has five lettered options with option (d) omitted; the correct option was originally (e). Here the options are re-lettered A-D.', arnote: 'في البنك السؤال فيه 5 اختيارات والاختيار (d) محذوف، والإجابة الصحيحة كانت (e). هنا أعدت ترقيمها A-D.' }),
];

const chk = (note, arnote) => ({ flag: 'check', note, arnote });
export const tfs = [
  tf('1', 14, 'true-false-labor', 'Show is considered a sure sign of normal labor.', true, 'الإفراز المدمّم (Show) يعتبر علامة مؤكدة للولادة الطبيعية.'),
  tf('2', 14, 'labor-terms', "Labor is defined as a serious event by which the fetus and placenta are expelled from the woman's uterus.", false, 'تُعرّف الولادة بأنها حدث خطير يتم فيه طرد الجنين والمشيمة من رحم المرأة.', "False as written; labor is the process of expulsion of the fetus and then placenta, but the wording is not the textbook's definition.", 'غلط كما هو مكتوب؛ الولادة هي عملية طرد الجنين ثم المشيمة، لكن الصياغة دي مش تعريف الكتاب.'),
  tf('8', 14, 'stages-labor', 'Full dilatation and effacement of the cervix is the criterion of the 3rd stage of labor.', false, 'اكتمال الاتساع والمحو في العنق هو معيار المرحلة الثالثة من الولادة.', 'It is the criterion marking the beginning of the second stage.', 'هو المعيار اللي بيحدد بداية المرحلة الثانية.'),
  tf('9', 14, 'labor-care', 'During the 2nd stage of labor, push on the uterus to assist the woman to deliver.', false, 'أثناء المرحلة الثانية من الولادة يتم الضغط على الرحم لمساعدة المرأة على الولادة.', 'The mother bears down with contractions; fundal pressure is not the described routine nursing action.', 'الأم بتشد للأسفل مع الانقباضات؛ الضغط على قاع الرحم مش من إجراءات التمريض الروتينية في الكتاب.'),
  tf('11', 14, 'placental-sep', "In Duncan's method of placental separation the edges of the placenta separate first.", true, 'في طريقة دنكان لانفصال المشيمة تنفصل حواف المشيمة أولًا.'),
  tf('12', 14, 'placental-sep', 'Schultze method of placental separation has less liability for bleeding.', true, 'طريقة شولتز لانفصال المشيمة احتمال النزيف فيها أقل.'),
  tf('13', 14, 'labor-terms', 'Lie is the relationship of the long axis of the fetus to the long axis of the mother.', true, 'الاستلقاء (Lie) هو علاقة المحور الطولي للجنين بالمحور الطولي للأم.'),
  tf('39', 14, 'labor-terms', 'Position is the first part of the baby that can be felt during vaginal examination.', false, 'الوضعية (Position) هي أول جزء من الطفل يمكن جسه أثناء الفحص المهبلي.', 'Presentation is the first fetal part entering the pelvic brim and felt vaginally.', 'التقدّم (Presentation) هو أول جزء من الجنين يدخل حافة الحوض ويُحس بالفحص المهبلي.'),
  tf('40', 14, 'stages-labor', 'Normal vaginal delivery includes 4 stages.', true, 'الولادة المهبلية الطبيعية تشمل 4 مراحل.'),
  tf('44', 14, 'placental-sep', 'Absence of pulsation in the cord is a sign of placental separation.', true, 'غياب النبض في الحبل السري من علامات انفصال المشيمة.'),
  tf('116', 14, 'true-false-labor', 'True labor pain is not affected by sedation.', true, 'ألم الولادة الحقيقي لا يتأثر بالمهدئات.', "True according to the bank's statement.", 'صح حسب عبارة البنك.'),
  tf('118', 14, 'labor-care', 'Bearing down should be encouraged during the first stage of labor.', false, 'يجب تشجيع الشدّ للأسفل أثناء المرحلة الأولى من الولادة.', 'Bearing down is encouraged during the second stage.', 'الشدّ للأسفل بيتشجع في المرحلة الثانية.'),
  tf('119', 14, 'labor-care', 'Evacuation of the bladder during labor is essential to increase uterine contractions.', true, 'تفريغ المثانة أثناء الولادة ضروري لزيادة انقباضات الرحم.', 'True in the sense that emptying a distended bladder removes inhibition of contractions and aids descent.', 'صح بمعنى أن تفريغ المثانة الممتلئة بيزيل تثبيط الانقباضات وبيساعد على النزول.'),
  tf('121', 14, 'stages-labor', 'The 2nd stage of labor begins with true labor pain and ends with delivery of the fetus.', false, 'المرحلة الثانية من الولادة تبدأ بألم الولادة الحقيقي وتنتهي بخروج الجنين.', 'It begins with full cervical dilatation and ends with delivery of the fetus.', 'بتبدأ باكتمال اتساع العنق وتنتهي بخروج الجنين.'),
  tf('122', 14, 'true-false-labor', 'Lightening is a sign of the onset of true labor.', false, 'نزول الجنين (Lightening) علامة من علامات بداية الولادة الحقيقية.', 'It is a premonitory sign, not a sure sign.', 'هو علامة تمهيدية مش علامة مؤكدة.'),
  tf('123', 15, 'stages-labor', 'The 3rd stage of labor begins with complete delivery of the baby and ends with complete delivery of the placenta.', true, 'المرحلة الثالثة من الولادة تبدأ بخروج الطفل بالكامل وتنتهي بخروج المشيمة بالكامل.'),
  tf('124', 15, 'labor-care', 'Maintaining flexion of the head during delivery is a must in preventing perineal tear.', true, 'الحفاظ على انثناء الرأس أثناء الولادة ضروري لمنع تمزق العجان.', 'True according to the course statement.', 'صح حسب عبارة المقرر.'),
  tf('125', 15, 'stages-labor', 'During the 2nd stage of labor, the patient should be assessed carefully for cervical dilatation.', false, 'أثناء المرحلة الثانية يجب تقييم المريضة بدقة بالنسبة لاتساع العنق.', 'False as a specific second-stage focus; full dilatation has already occurred.', 'غلط كتركيز خاص بالمرحلة الثانية؛ لأن الاتساع الكامل حصل بالفعل.'),
  tf('131', 15, 'preg-signs', 'Quickening is the first time at which the health care provider feels fetal movements.', false, 'الإحساس الأول بحركة الجنين (Quickening) هو أول مرة يشعر فيها مقدم الرعاية الصحية بحركة الجنين.', 'It is the first time the mother feels fetal movements.', 'هو أول مرة تشعر فيها الأم بحركة الجنين.'),
  tf('133', 15, 'true-false-labor', 'Cervical dilatation is not a sign that labor has begun.', false, 'اتساع عنق الرحم ليس علامة على أن الولادة بدأت.', 'Cervical dilatation with true contractions is a sure sign of labor.', 'اتساع العنق مع الانقباضات الحقيقية علامة مؤكدة على الولادة.'),
  tf('170', 15, 'true-false-labor', 'True labor contractions increase in intensity with walking.', true, 'انقباضات الولادة الحقيقية تزداد شدتها مع المشي.'),
  tf('172', 15, 'stages-labor', 'In the latent phase of the first stage of labor the cervix dilates between 0-3 cm.', true, 'في المرحلة الكامنة من المرحلة الأولى يتسع العنق من 0-3 سم.'),
  tf('173', 15, 'placental-sep', 'The most common placental separation, with less bleeding, is the Schultze method.', true, 'أكثر أنواع انفصال المشيمة شيوعًا والأقل نزيفًا هي طريقة شولتز.'),
  tf('174', 15, 'stages-labor', 'Crowning is distention of the vulva by the fetal skull bone and it does not return again.', true, 'التتويج هو تمدد الفرج بعظمة جمجمة الجنين ولا يعود مرة أخرى.'),
  tf('175', 15, 'labor-care', 'A form of non-pharmacological pain relief is hydrotherapy.', true, 'من أشكال تسكين الألم غير الدوائي العلاج المائي (Hydrotherapy).'),
  tf('192', 15, 'true-false-labor', 'Duration refers to the strength of uterine contractions.', false, 'المدة (Duration) تشير إلى قوة انقباضات الرحم.', 'Duration is the length of time a contraction lasts; intensity refers to strength.', 'المدة هي طول الوقت الذي يستمر فيه الانقباض؛ أما الشدة (Intensity) فهي القوة.'),
];

export const matches = [
  match('S1', 15, 'true-false-labor', 'Match (Set 1): match each item with the suitable statement.', [
    ['False labor pain', 'Relieved by analgesic'],
    ['Contraction frequency', 'Number of uterine contractions per 10 minutes'],
  ], 'وصّل (المجموعة 1): وصّل كل عنصر بالعبارة المناسبة.', [
    ['ألم الولادة الكاذب', 'يزول بالمسكن'],
    ['تكرار الانقباضات', 'عدد انقباضات الرحم كل 10 دقائق'],
  ], { note: 'The remaining pairs of this set belong to Chapter 2.', arnote: 'باقي موصّلات المجموعة في الباب الثاني.' }),
  match('S2', 15, 'stages-labor', 'Match (Set 2): match each item with the suitable statement.', [
    ['Fully dilated', 'Cervix becomes 10 cm'],
    ['Lightening', 'Descent of fundal level of uterus at 32 weeks'],
    ['Fourth stage of labor', 'Two hours after expulsion of placenta and membranes'],
  ], 'وصّل (المجموعة 2): وصّل كل عنصر بالعبارة المناسبة.', [
    ['اتساع كامل', 'العنق يصبح 10 سم'],
    ['نزول الجنين (Lightening)', 'انخفاض مستوى قاع الرحم عند الأسبوع 32'],
    ['المرحلة الرابعة من الولادة', 'ساعتان بعد طرد المشيمة والأغشية'],
  ], { flag: 'check', note: "5-A is only the closest bank match: the textbook defines the fourth stage as the first 2-4 hours after delivery of the placenta (the bank option says two hours).", arnote: 'الموصّلة الأخيرة هي أقرب مطابقة من البنك فقط: الكتاب بيعرّف المرحلة الرابعة بأنها أول 2-4 ساعات بعد خروج المشيمة (واختيار البنك بيقول ساعتين).' }),
  match('S3', 15, 'labor-care', 'Match (Set 3): match each item with the suitable statement.', [
    ['Presentation', 'The first part of fetus which enters pelvic brim'],
    ['Component of partograph includes', 'Maternal condition, progress of labor & fetal condition'],
  ], 'وصّل (المجموعة 3): وصّل كل عنصر بالعبارة المناسبة.', [
    ['التقدّم (Presentation)', 'أول جزء من الجنين يدخل حافة الحوض'],
    ['مكونات البارتوجرام تشمل', 'حالة الأم وتقدم الولادة وحالة الجنين'],
  ], { note: 'Cord prolapse, postpartum hemorrhage and vasectomy are outside the requested pre-emergency scope.', arnote: 'تدلي الحبل السري ونزيف ما بعد الولادة وقطع القناة الدافقة خارج نطاق ما قبل الطوارئ.' }),
  match('S5-8', 15, 'labor-terms', 'Match (Sets 5, 6 and 8 combined): match each item with the suitable statement.', [
    ['Engagement', 'Passage of biparietal diameter of fetal head through pelvic brim'],
    ['Moulding', 'Overlapping bones of fetal skull to pass through maternal pelvis'],
    ['Second stage of labor', 'Begins with full cervical dilatation and ends with delivery of fetus'],
    ['Passenger of labor', 'Refers to placenta, membranes and fetus'],
  ], 'وصّل (المجموعات 5 و6 و8 معًا): وصّل كل عنصر بالعبارة المناسبة.', [
    ['التعشيق (Engagement)', 'مرور القطر الجداري لرأس الجنين من حافة الحوض'],
    ['التشكّل (Moulding)', 'تراكب عظام جمجمة الجنين ليمر عبر حوض الأم'],
    ['المرحلة الثانية من الولادة', 'تبدأ باكتمال اتساع العنق وتنتهي بخروج الجنين'],
    ['الراكب في الولادة (Passenger)', 'يشير إلى المشيمة والأغشية والجنين'],
  ], { note: 'The childbirth pairs of Sets 5, 6 and 8 are combined into one item because each set has only one or two of them.', arnote: 'جمعت موصّلات الولادة من المجموعات 5 و6 و8 في سؤال واحد لأن كل مجموعة فيها واحدة أو اتنين بس.' }),
];

export const accounts = [
  list('24', 15, 'labor-terms', 'Give a short account: Criteria of normal labor.', ['Mature viable fetus', 'Vertex presentation', 'Passage through the birth canal', 'Spontaneous expulsion', 'Within a reasonable time (24 hours)', 'Without interference except episiotomy', 'Without maternal or fetal complications'], 'اكتب نبذة عن: معايير الولادة الطبيعية.', ['جنين ناضج حي', 'تقدّم بالرأس (Vertex)', 'مرور عبر قناة الولادة', 'طرد تلقائي', 'خلال وقت معقول (24 ساعة)', 'بدون تدخل ما عدا القطع العجاني', 'بدون مضاعفات للأم أو الجنين']),
  list('25', 15, 'stages-labor', 'Give a short account: Criteria of the second stage of labor.', ['Full dilatation and complete effacement of the cervix', 'Strong uterine contractions', 'Spontaneous rupture of membranes', 'Urge to bear down', 'Presenting part appears at the vulva', 'Perineal bulging/plugging', 'Flushing of face', "Change in the woman's voice/crying"], 'اكتب نبذة عن: معايير المرحلة الثانية من الولادة.', ['اكتمال الاتساع والمحو الكامل للعنق', 'انقباضات رحمية قوية', 'تمزق تلقائي للأغشية', 'الرغبة في الشدّ للأسفل', 'ظهور الجزء المتقدم عند الفرج', 'انتفاخ العجان', 'احمرار الوجه', 'تغير صوت المرأة/صراخ']),
  list('26', 16, 'true-false-labor', 'Give a short account: Differentiation between true and false labor pain.', [
    'True labor: regular; frequency, duration and intensity increase; interval shortens',
    'True labor: not relieved by analgesic; spasmodic colicky pain starts in lower back and radiates to abdomen',
    'True labor: productive with cervical stretching/dilatation; intensity increases with walking',
    'False labor (Braxton Hicks): irregular; no progressive increase in frequency, duration or intensity',
    'False labor: usually relieved by analgesic; pain usually in abdomen; not productive; not increased with walking',
  ], 'اكتب نبذة عن: التفريق بين ألم الولادة الحقيقي والكاذب.', [
    'الحقيقي: منتظم؛ يزيد في التكرار والمدة والشدة؛ تقصر الفترة بين الانقباضات',
    'الحقيقي: لا يزول بالمسكن؛ ألم مغصي يبدأ في أسفل الظهر ويمتد للبطن',
    'الحقيقي: مثمر ويُحدث اتساعًا للعنق؛ تزداد شدته مع المشي',
    'الكاذب (براكستون هيكس): غير منتظم؛ لا زيادة تدريجية في التكرار أو المدة أو الشدة',
    'الكاذب: غالبًا يزول بالمسكن؛ الألم في البطن غالبًا؛ غير مثمر؛ لا يزيد بالمشي',
  ]),
  list('27', 16, 'labor-care', 'Give a short account: The components of the partograph.', [
    'Part I - fetal condition: fetal heart rate, membranes and liquor, moulding of fetal skull bones',
    'Part II - progress of labor: cervical dilatation, descent of fetal head, uterine contractions',
    'Part III - maternal condition: drugs/IV fluids/oxytocin, pulse, BP, temperature, urine volume and urine tests for protein/acetone',
  ], 'اكتب نبذة عن: مكونات البارتوجرام.', [
    'الجزء 1 - حالة الجنين: معدل قلب الجنين، الأغشية والسائل، تشكّل عظام الجمجمة',
    'الجزء 2 - تقدم الولادة: اتساع العنق، نزول رأس الجنين، انقباضات الرحم',
    'الجزء 3 - حالة الأم: الأدوية/السوائل الوريدية/الأوكسيتوسين، النبض، الضغط، الحرارة، كمية البول وفحص البول للبروتين/الأسيتون',
  ]),
  list('28', 16, 'placental-sep', 'Give a short account: Signs of placental separation.', ['Uterus becomes smaller, harder, higher and more globular', 'Suprapubic bulge appears', 'Gush of blood per vagina', 'Umbilical cord lengthens', 'Loss of pulsation in the cord'], 'اكتب نبذة عن: علامات انفصال المشيمة.', ['يصبح الرحم أصغر وأصلب وأعلى وأكثر كروية', 'ظهور انتفاخ فوق العانة', 'اندفاع دم من المهبل', 'استطالة الحبل السري', 'اختفاء نبض الحبل السري']),
  list('29', 16, 'placental-sep', 'Give a short account: Nursing management during the 3rd stage of labor.', ['Assist with placental delivery', 'Inspect the placenta for missing lobe and the membranes for completeness', 'Examine the cord for two arteries and one vein', 'Administer oxytocic if ordered/indicated', 'Assist with episiotomy repair; prepare blood/IV fluids if needed', 'Assess uterine contractility and fundal height/firmness', 'Observe and estimate blood loss', 'Provide perineal care and sterile pad; teach home perineal care'], 'اكتب نبذة عن: التمريض أثناء المرحلة الثالثة من الولادة.', ['المساعدة في ولادة المشيمة', 'فحص المشيمة بحثًا عن فص ناقص والأغشية للتأكد من اكتمالها', 'فحص الحبل السري (شريانان ووريد)', 'إعطاء الأوكسيتوسيك إذا طُلب/لزم', 'المساعدة في خياطة القطع العجاني وتجهيز الدم/السوائل عند الحاجة', 'تقييم انقباض الرحم وارتفاع قاع الرحم وصلابته', 'ملاحظة وتقدير كمية الدم المفقود', 'العناية بالعجان ووضع فوطة معقمة وتعليم العناية المنزلية بالعجان']),
  list('30', 16, 'labor-care', 'Give a short account: Nursing role during the fourth stage of labor.', [
    'Observe mother and newborn',
    'Mother: assess vital signs every 15 minutes in the first hour; assess fundal firmness, height and position; massage only if the uterus is boggy',
    'Mother: assess lochia amount/color/odor; inspect perineum/labia for hematoma using REEDA',
    'Newborn: observe vital signs, reflexes, cord, urination/defecation and skin color',
    'Watch for severe perineal pain, rapid pulse/hypotension, severe headache/hyperreflexia and distended bladder',
  ], 'اكتب نبذة عن: دور التمريض أثناء المرحلة الرابعة من الولادة.', [
    'مراقبة الأم والمولود',
    'الأم: قياس العلامات الحيوية كل 15 دقيقة في أول ساعة؛ تقييم صلابة وارتفاع ووضع قاع الرحم؛ تدليك الرحم فقط إذا كان رخوًا',
    'الأم: تقييم كمية ولون ورائحة الدم النفاسي (Lochia)؛ فحص العجان/الشفرين بحثًا عن ورم دموي باستخدام REEDA',
    'المولود: مراقبة العلامات الحيوية والمنعكسات والحبل السري والتبول/التبرز ولون الجلد',
    'الانتباه إلى ألم العجان الشديد وسرعة النبض/هبوط الضغط والصداع الشديد وفرط المنعكسات وامتلاء المثانة',
  ]),
  list('31', 16, 'labor-care', 'Give a short account: Relief measures during the fourth stage of labor.', ['Allow comfortable position; encourage prone or lateral positions to aid involution and lochia drainage', 'Perineal and vulval hygiene; episiotomy care', 'Breast care and breastfeeding', 'Cold/ice packs for perineal swelling', 'Prescribed analgesia; massage/breathing exercises', 'Warmth and warm fluids; encourage voiding', 'Provide psychological support and promote early family attachment'], 'اكتب نبذة عن: وسائل الراحة أثناء المرحلة الرابعة من الولادة.', ['السماح بوضع مريح؛ تشجيع وضع الانبطاح أو الجانب لمساعدة ارتداد الرحم وخروج الدم النفاسي', 'نظافة العجان والفرج؛ العناية بالقطع العجاني', 'العناية بالثدي والرضاعة', 'كمادات باردة/ثلج لتورم العجان', 'مسكنات موصوفة؛ تدليك/تمارين تنفس', 'التدفئة والسوائل الدافئة؛ تشجيع التبول', 'الدعم النفسي وتشجيع ارتباط الأسرة بالمولود مبكرًا']),
  list('32', 16, 'stages-labor', 'Give a short account: Mechanism of normal labor.', ['Descent', 'Engagement', 'Flexion', 'Internal rotation', 'Extension', 'Restitution', 'External rotation', 'Delivery of shoulder'], 'اكتب نبذة عن: ميكانيكية الولادة الطبيعية.', ['النزول (Descent)', 'التعشيق (Engagement)', 'الانثناء (Flexion)', 'الدوران الداخلي', 'الانبساط (Extension)', 'الرجوع (Restitution)', 'الدوران الخارجي', 'ولادة الكتف'], { note: 'Listed in the order given by the bank key.', arnote: 'مرتبة زي ما هي في مفتاح البنك.' }),
  list('33', 16, 'labor-care', 'Give a short account: The comfort measures during the first stage of labor.', ['Ambulation and frequent position changes; avoid supine position', 'Encourage voiding every two hours', 'Hygiene/shower or warm water bath when appropriate; mouth care and clean/dry clothes', 'Soft diet and fluids in early first stage', 'Non-pharmacological pain relief: labor support, hydrotherapy, ambulation, position changes, acupressure, attention focusing/imagery, massage, breathing techniques and effleurage'], 'اكتب نبذة عن: وسائل الراحة أثناء المرحلة الأولى من الولادة.', ['المشي وتغيير الأوضاع باستمرار وتجنب الاستلقاء على الظهر', 'تشجيع التبول كل ساعتين', 'النظافة/الاستحمام أو حمام ماء دافئ عند المناسبة؛ العناية بالفم وملابس نظيفة وجافة', 'غذاء لين وسوائل في بداية المرحلة الأولى', 'تسكين الألم غير الدوائي: الدعم أثناء الولادة، العلاج المائي، المشي، تغيير الأوضاع، الضغط بالإبر الصينية (Acupressure)، التركيز/التخيل، التدليك، تقنيات التنفس والتدليك الخفيف (Effleurage)']),
];

export const differentiate = [
  list('1', 16, 'true-false-labor', 'Differentiate between true and false labor pain.', [
    'True labor: regular contractions; progressively increase in frequency, duration and intensity; interval shortens',
    'True labor: not relieved by analgesics; pain starts in lower back and radiates around to abdomen',
    'True labor: causes cervical dilatation; intensity increases with walking',
    'False labor (Braxton Hicks): irregular; no progressive increase; usually relieved by analgesics',
    'False labor: pain usually in abdomen; no cervical progress; not increased by walking',
  ], 'فرّق بين ألم الولادة الحقيقي والكاذب.', [
    'الحقيقي: انقباضات منتظمة؛ تزداد تدريجيًا في التكرار والمدة والشدة؛ تقصر الفترة بين الانقباضات',
    'الحقيقي: لا يزول بالمسكنات؛ يبدأ في أسفل الظهر ويلتف للبطن',
    'الحقيقي: يُحدث اتساعًا في العنق؛ تزداد شدته مع المشي',
    'الكاذب (براكستون هيكس): غير منتظم؛ لا زيادة تدريجية؛ غالبًا يزول بالمسكنات',
    'الكاذب: الألم غالبًا في البطن؛ لا تقدم في العنق؛ لا يزيد بالمشي',
  ]),
  list('5', 16, 'stages-labor', 'Differentiate between uterine contractions during the latent and active phases of the first stage of labor.', [
    'Latent phase (0-3 cm): contractions about every 10-15 minutes, at least 2 in 10 minutes',
    'Latent phase: each contraction lasts more than 20 seconds; moderately strong and well tolerated without analgesia',
    'Active phase (4-10 cm): contractions every 3-5 minutes, at least 3 in 10 minutes, each lasting more than 40 seconds',
    'Normal cervical dilatation rate in active phase: 1.2 cm/hour in primigravida and 1.5 cm/hour in multipara',
  ], 'فرّق بين انقباضات الرحم في المرحلة الكامنة والنشطة من المرحلة الأولى للولادة.', [
    'المرحلة الكامنة (0-3 سم): انقباضات كل 10-15 دقيقة تقريبًا، انقباضان على الأقل كل 10 دقائق',
    'الكامنة: كل انقباض يستمر أكثر من 20 ثانية؛ متوسط القوة ومحتمل بدون مسكنات',
    'النشطة (4-10 سم): انقباضات كل 3-5 دقائق، 3 على الأقل كل 10 دقائق، كل منها أكثر من 40 ثانية',
    'المعدل الطبيعي لاتساع العنق في المرحلة النشطة: 1.2 سم/ساعة في البكرية و1.5 سم/ساعة في متعددة الولادة',
  ]),
  list('4', 16, 'placental-sep', 'Differentiate between the methods of placental separation.', [
    'Schultze method: about 97% of cases; separation starts at the center then the edges (like an inverted umbrella)',
    'Schultze method: less liability for bleeding; less retention of membranes',
    'Duncan method: about 3% of cases; edges separate first',
    'Duncan method: more liability for bleeding; more retention of membranes',
  ], 'فرّق بين طرق انفصال المشيمة.', [
    'طريقة شولتز: حوالي 97% من الحالات؛ يبدأ الانفصال من المركز ثم الحواف (كمظلة مقلوبة)',
    'شولتز: احتمال نزيف أقل؛ احتباس أغشية أقل',
    'طريقة دنكان: حوالي 3% من الحالات؛ تنفصل الحواف أولًا',
    'دنكان: احتمال نزيف أكبر؛ احتباس أغشية أكثر',
  ]),
];
