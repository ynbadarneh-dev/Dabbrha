export type Lang = 'ar' | 'en';
export type SectorId = 'clinics' | 'trade' | 'realestate' | 'academies';
export type LeakagePillarId = 'manual' | 'leads' | 'scattered' | 'rigid';

export const CONTACT_INFO = {
  phoneDisplay: '+962 78 139 0959',
  phoneRaw: '00962781390959',
  whatsappNumber: '962781390959',
  telHref: 'tel:+962781390959',
  email: 'info@dabbrha.agency',
  mailtoHref: 'mailto:info@dabbrha.agency',
};

export interface HeroScenario {
  id: string;
  label: string;
  triggerLabel: string;
  triggerSource: string;
  triggerText: string;
  engineSteps: string[];
  outcomeTitle: string;
  outcomeMetrics: { label: string; value: string }[];
  briefNote: string;
}

export interface SectorBlueprint {
  id: SectorId;
  tabLabel: string;
  title: string;
  summary: string;
  capabilities: string[];
  artifactTitle: string;
  artifactSubtitle: string;
  beforeItems: string[];
  afterItems: string[];
  briefTime: string;
  briefMetrics: { label: string; value: string; delta: string }[];
  briefAlert: string;
}

export interface MethodStage {
  num: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  gateLabel: string;
}

export interface ContentBundle {
  brand: string;
  nav: { id: string; label: string }[];
  navCta: string;
  langToggle: string;
  themeDark: string;
  themeLight: string;
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    primaryReassurance: string;
    secondaryCta: string;
    notListTitle: string;
    notList: string[];
    simulatorHeader: string;
    simulatorStatus: string;
    runStepLabel: string;
    scenarios: HeroScenario[];
  };
  leakage: {
    kicker: string;
    title: string;
    subtitle: string;
    presetLabel: string;
    presets: { id: SectorId; label: string; weekly: number; mins: number; dealJod: number; leakPct: number; closePct: number }[];
    sliders: {
      weekly: string;
      mins: string;
      dealJod: string;
      leakPct: string;
      closePct: string;
    };
    metrics: {
      hoursLost: string;
      hoursUnit: string;
      monthlyLoss: string;
      jodUnit: string;
      effortTitle: string;
      effortValueSuffix: string;
      effortDesc: string;
      disclaimer: string;
      ctaWithCalc: string;
    };
    pillarsTitle: string;
    pillars: {
      id: LeakagePillarId;
      tab: string;
      problem: string;
      flowBefore: string[];
      flowAfter: string[];
      outcome: string;
    }[];
    modeBefore: string;
    modeAfter: string;
  };
  sectors: {
    kicker: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    afterLabel: string;
    briefLabel: string;
    ctaLabel: string;
    items: SectorBlueprint[];
  };
  methodology: {
    kicker: string;
    title: string;
    subtitle: string;
    architectureNote: string;
    deliverablesTitle: string;
    stages: MethodStage[];
    securityKicker: string;
    securityTitle: string;
    securityLaw: string;
    securityRules: { num: string; title: string; desc: string }[];
    pricingKicker: string;
    pricingTitle: string;
    pricingAnchor: string;
    pricingTiers: { name: string; cadence: string; figure: string; desc: string }[];
    founder: {
      kicker: string;
      title: string;
      body: string;
      badge: string;
      cta: string;
    };
  };
  initiative: {
    kicker: string;
    title: string;
    subtitle: string;
    workshopLabel: string;
    workshopTitle: string;
    workshopMeta: string;
    pillars: string[];
    cta: string;
  };
  finalCta: {
    kicker: string;
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  footer: {
    brandLine: string;
    tagline: string;
    contactLabel: string;
  };
  modal: {
    modeBusiness: string;
    modeWorkshop: string;
    titleBusiness: string;
    subtitleBusiness: string;
    titleWorkshop: string;
    subtitleWorkshop: string;
    sectorLabel: string;
    problemLabel: string;
    problemPlaceholderBusiness: string;
    problemPlaceholderWorkshop: string;
    phoneLabel: string;
    emailLabel: string;
    submitBusiness: string;
    submitWorkshop: string;
    submitting: string;
    validationError: string;
    submitError: string;
    successTitle: string;
    successBody: string;
    whatsappDirect: string;
    privacyNote: string;
    close: string;
  };
}

export const CONTENT: Record<Lang, ContentBundle> = {
  ar: {
    brand: 'دبّرها',
    nav: [
      { id: 'leakage', label: 'كم بتخسر؟' },
      { id: 'sectors', label: 'القطاعات' },
      { id: 'methodology', label: 'كيف نشتغل؟' },
      { id: 'initiative', label: 'الورشات' },
    ],
    navCta: 'احجز فحص مجاني',
    langToggle: 'EN',
    themeDark: 'ليلي',
    themeLight: 'نهاري',
    hero: {
      kicker: 'أنظمة تشغيلية مخصصة، وكلاء ذكاء اصطناعي وأتمتة للشركات والعيادات في عمّان، الأردن',
      headline: 'كم زبون طلع من عندك هالأسبوع لأنه ما لقى رد سريع؟',
      subheadline:
        'ما بنبيعك برامج جاهزة أو أنظمة ERP معقدة تعقّد شغلك. نبني لك في عمّان نظاماً تشغيلياً مخصصاً 100% يجمع الأتمتة ووكلاء الذكاء الاصطناعي وتحليلات البيانات اللحظية—يرد على زبائنك فوراً، ينظّم مواعيدك وبضاعتك، ويعطيك صافي أرباحك كل صباح.',
      primaryCta: 'احجز جلسة فحص مجانية لعملك',
      secondaryCta: 'احسب خسارتك الشهرية الآن',
      primaryReassurance: 'جلسة 20 دقيقة · بدون أي التزام مادي · تكتشف فيها وين بتضيع فلوسك',
      notListTitle: 'ليش أصحاب الأعمال بيثقوا فينا؟',
      notList: [
        'نظام مفصّل على طريقتك، ما بتضطر تغير شغلك عشان برنامج جاهز',
        'مش مجرد دردشة آلية — ربط كامل بين المبيعات والمواعيد والمستودع',
        'ما بتنتقل للاشتراك الشهري إلا بعد ما تشوف العائد الفعلي بأرقامك',
      ],
      simulatorHeader: 'شاهد كيف بيشتغل النظام لحاله',
      simulatorStatus: 'عرض تجريبي ببيانات افتراضية',
      runStepLabel: 'أعد التشغيل',
      scenarios: [
        {
          id: 'clinic',
          label: 'عيادة وتجميل',
          triggerLabel: 'رسالة مريض',
          triggerSource: 'واتساب · 11:42 ليلاً',
          triggerText: 'مرحباً، كم سعر الجلسة وهل في موعد مع الدكتور يوم الخميس؟',
          engineSteps: [
            'فهم سؤال المريض والرد فوراً بالأسعار المعتمدة',
            'تثبيت الموعد مباشرة بجدول العيادة وإرسال تذكير تلقائي',
            'حفظ ملف المريض ومتابعته عشان ما يروح لعيادة ثانية',
          ],
          outcomeTitle: 'تم الحجز والمريض ارتاح',
          outcomeMetrics: [
            { label: 'سرعة الرد', value: '14 ثانية' },
            { label: 'الموعد', value: 'مؤكد · الخميس 5:30' },
          ],
          briefNote: 'رسالة 8:00 صباحاً على موبايلك: 7 حجوزات جديدة مؤكدة خلال الليل بدون أي تدخل من الموظفين.',
        },
        {
          id: 'trade',
          label: 'تاجر استيراد',
          triggerLabel: 'وصول شحنة',
          triggerSource: 'فاتورة شحن وتخليص',
          triggerText: 'وصلت الشحنة #408 — 14 صنف بقيمة 42,600$ مع فواتير الشحن والجمارك.',
          engineSteps: [
            'قراءة الفاتورة وترتيب كل الأصناف تلقائياً بدون إكسل',
            'حساب التكلفة الحقيقية للقطعة بعد الشحن والجمارك والعملة',
            'كشف البضاعة الراكدة اللي مجمّدة الكاش والتنبيه قبل نفاد البضاعة المطلوبة',
          ],
          outcomeTitle: 'حسبتك جاهزة والسيولة مكشوفة',
          outcomeMetrics: [
            { label: 'دقة التكلفة', value: '100% تلقائي' },
            { label: 'بضاعة راكدة', value: '9,400 د.أ مجمّدة' },
          ],
          briefNote: 'رسالة 8:00 صباحاً على موبايلك: صافي ربح الشحنة 24.8% وتنبيه لطلب صنفين قبل ما يخلصوا.',
        },
        {
          id: 'realestate',
          label: 'مكتب عقاري',
          triggerLabel: 'مشتري جاهز',
          triggerSource: 'إعلان · 9:15 صباحاً',
          triggerText: 'بدور على شقة طابق أرضي مساحة فوق 220م، وميزانيتي جاهزة.',
          engineSteps: [
            'مطابقة طلب المشتري مع العقارات المتوفرة عندك فوراً',
            'إرسال الصور والمواصفات وتحديد موعد معاينة مناسب',
            'تحويل المشتري للمسؤول مع تنبيه إذا تأخر عن التواصل',
          ],
          outcomeTitle: 'عميل جاهز وموعد معاينة مؤكد',
          outcomeMetrics: [
            { label: 'الفرز والمتابعة', value: '24 ساعة / 7 أيام' },
            { label: 'فرص ضائعة', value: 'صفر' },
          ],
          briefNote: 'رسالة 8:00 صباحاً على موبايلك: 4 معاينات مؤكدة لصفقات كبيرة خلال هالأسبوع.',
        },
      ],
    },
    leakage: {
      kicker: 'النزيف الصامت',
      title: 'خسارتك الحقيقية مش بالمبيعات… الخسارة باللي بيتسرّب كل يوم بصمت',
      subtitle:
        'ساعات موظفين بتروح بالنسخ واللصق، وزبائن بيبردوا لأن الرد تأخر. حرّك المؤشرات وشوف كم دينار وساعة بتخسر شهرياً.',
      presetLabel: 'اختار طبيعة عملك:',
      presets: [
        { id: 'clinics', label: 'عيادة / تجميل', weekly: 120, mins: 6, dealJod: 180, leakPct: 20, closePct: 30 },
        { id: 'trade', label: 'تجارة / استيراد', weekly: 80, mins: 12, dealJod: 650, leakPct: 15, closePct: 25 },
        { id: 'realestate', label: 'عقارات', weekly: 60, mins: 10, dealJod: 1200, leakPct: 18, closePct: 15 },
        { id: 'academies', label: 'تدريب / سياحة', weekly: 200, mins: 5, dealJod: 140, leakPct: 22, closePct: 30 },
      ],
      sliders: {
        weekly: 'كم استفسار أو معاملة بتوصلك بالأسبوع؟',
        mins: 'كم دقيقة بياخذ الموظف بالرد والتسجيل يدوياً؟',
        dealJod: 'كم متوسط قيمة الزبون أو الطلب (دينار)؟',
        leakPct: 'نسبة الاستفسارات المتأخر عليها أو المنسية',
        closePct: 'معدل التحويل المتوقع من استفسار إلى عميل فعلي',
      },
      metrics: {
        hoursLost: 'وقت ضايع بالشغل المتكرر',
        hoursUnit: 'ساعة / شهر',
        monthlyLoss: 'إيرادات محتملة مُعرّضة للتسرب (تقديرية)',
        jodUnit: 'دينار / شهر',
        effortTitle: 'الجهد البشري المهدر',
        effortValueSuffix: 'موظف كامل',
        effortDesc: 'هذا الوقت بتدفع راتبه على النقل والرد المكرر بدل ما يركز موظفك على البيع وخدمة الزبائن.',
        disclaimer: 'تقدير حسابي مبني على مدخلاتك لإجمالي الإيرادات المحتملة (وليس صافي الربح) قبل احتساب هامش ربحك الفعلي.',
        ctaWithCalc: 'أوقف هذه الخسارة الآن — احجز فحص مجاني',
      },
      pillarsTitle: 'شو اللي بيفرق لما نرتّب لك الشغل؟',
      pillars: [
        {
          id: 'manual',
          tab: 'وداعاً للشغل اليدوي',
          problem: 'بدل ما يقضي الموظف ساعات ينقل من الواتساب للجداول ويغلط بالأسعار، النظام بينظّم كل شيء لحاله.',
          flowBefore: ['رسائل متراكمة', 'نسخ ولصق يدوي', 'أخطاء حساب وتأخير'],
          flowAfter: ['تجميع كل الرسائل', 'حساب وتسجيل آلي', 'فواتير ومخزون محدث'],
          outcome: 'توفير عشرات الساعات أسبوعياً وبدون أخطاء بشرية.',
        },
        {
          id: 'leads',
          tab: 'ما في زبون بيضيع',
          problem: 'الزبون اللي بيسأل بالليل أو وقت الضغط ما رح يستنى للصبح؛ إذا ما رديت عليه فوراً رح يروح لغيرك.',
          flowBefore: ['سؤال الزبون بالليل', 'انتظار للصبح', 'الزبون حجز عند منافسك'],
          flowAfter: ['رد فوري ولطيف 24/7', 'حجز موعد أو عرض سعر', 'متابعة تلقائية'],
          outcome: 'رد خلال ثوانٍ على مدار الساعة وزيادة واضحة بالحجوزات الفعلية.',
        },
        {
          id: 'scattered',
          tab: 'أرقامك قدام عينك',
          problem: 'ما عاد تكتشف الخسارة أو البضاعة الواقفة آخر السنة. كل صباح بتشوف وضعك الحقيقي بوضوح.',
          flowBefore: ['ملفات مبعثرة', 'جرد متأخر', 'قرارات بالتخمين'],
          flowAfter: ['كل أرقامك بمكان واحد', 'تنبيه فوري لأي خلل', 'ملخص صباحي 8:00 ص'],
          outcome: 'بتقرر بأرقام حقيقية ومضمونة كل يوم الصبح.',
        },
        {
          id: 'rigid',
          tab: 'بديل أنظمة ERP المعقدة',
          problem: 'أنظمة ERP التقليدية والأدوات الجاهزة بتجبرك تغير طريقتك بالشغل؛ نظامنا بيتفصل 100% على أسلوب شركتك ويندمج مع أدواتك.',
          flowBefore: ['برنامج ERP معقّد وجامد', 'التفاف يدوي حوله', 'دفع لميزات ما بتستخدمها'],
          flowAfter: ['تفصيل خاص لشغلك', 'ربط مع أدواتك الحالية', 'يكبر مع توسع شركتك'],
          outcome: 'سهولة تامة لفريقك وتسليم خلال أيام بدون تغيير طبيعة شغلك.',
        },
      ],
      modeBefore: 'الوضع الحالي',
      modeAfter: 'مع دبّرها',
    },
    sectors: {
      kicker: 'حلول مصممة لمجالك',
      title: 'اختر قطاعك وشوف كيف رح يتغير يومك',
      subtitle: 'بنينا حلول عملية مجرّبة بتوقف النزيف وبترفع أرباحك في القطاعات اليومية.',
      beforeLabel: 'قبل دبّرها',
      afterLabel: 'مع دبّرها',
      briefLabel: 'نموذج تقرير 8:00 ص (محاكاة)',
      ctaLabel: 'احجز فحص لقطاعك',
      items: [
        {
          id: 'clinics',
          tabLabel: 'العيادات والتجميل',
          title: 'عيادات الأسنان ومراكز التجميل والليزر',
          summary: 'حوّل استفسارات الواتساب وإنستغرام إلى مواعيد مؤكدة، مع تذكير ومتابعة تلقائية بتمنع غياب المرضى.',
          capabilities: [
            'رد فوري على استفسارات الأسعار والمواعيد 24 ساعة',
            'تثبيت الحجز وإرسال تذكير قبل الموعد لتقليل الغياب',
            'متابعة ذكية مع المرضى اللي سألوا وما حجزوا',
            'تقرير صباحي يومي بعدد المواعيد ومصدر كل مريض',
          ],
          artifactTitle: 'ملخص العيادة على موبايلك',
          artifactSubtitle: 'عرض تجريبي ببيانات افتراضية · يوصلك يومياً 8:00 ص',
          beforeItems: [
            'رسائل الليل بتضيع أو تتأخر للظهر',
            'ضغط وتكرار نفس الأسئلة على موظفة الاستقبال',
            'نسيان متابعة المرضى المترددين',
          ],
          afterItems: [
            'رد فوري ومحترم باللهجة المناسبة خلال ثوانٍ',
            'حجز وتذكير تلقائي يرفع التزام المرضى',
            'استرجاع الحالات المعلقة تلقائياً ورفع المبيعات',
          ],
          briefTime: '08:00 صباحاً',
          briefMetrics: [
            { label: 'مواعيد مؤكدة', value: '19 موعد', delta: '+34% زيادة' },
            { label: 'سرعة الرد', value: '18 ثانية', delta: 'طوال اليوم' },
            { label: 'نسبة الغياب', value: '4.2%', delta: 'انخفاض كبير' },
          ],
          briefAlert: 'تنبيه: في 6 استفسارات تجميل من أمس جاهزة للمتابعة التلقائية اليوم الساعة 11:00 ص.',
        },
        {
          id: 'trade',
          tabLabel: 'الاستيراد والتجارة',
          title: 'تجار الاستيراد (خصوصاً من الصين) والتجارة العامة',
          summary: 'راقب شحناتك وطلبياتك تلقائياً، واعرف التكلفة الفعلية لكل قطعة بعد الشحن والجمارك مع كشف البضاعة الراكدة.',
          capabilities: [
            'تتبع تلقائي لحالة الشحنات والطلبيات من لحظة الشراء',
            'حساب التكلفة الحقيقية للقطعة شاملة الشحن والجمارك وفروق العملة',
            'تنبيه ذكي لإعادة الطلب قبل ما تنفد البضاعة المطلوبة',
            'كشف الأصناف البطيئة اللي مجمّدة السيولة النقدية',
          ],
          artifactTitle: 'تقرير التكلفة والسيولة الصباحي',
          artifactSubtitle: 'عرض تجريبي ببيانات افتراضية · بدون تعب الإكسل',
          beforeItems: [
            'تقدير التكلفة باليد واحتمال خسارة بالهامش بدون ما تحس',
            'بضاعة نايمة بالمستودع شهور بتاكل من الكاش',
            'ضياع الفواتير وبوالص الشحن بين الإيميلات والواتساب',
          ],
          afterItems: [
            'حساب دقيق لتكلفة كل قطعة لحظياً بعد كل المصاريف',
            'تنبيه مبكر قبل ما يخلص أي صنف سريع البيع',
            'تقرير أسبوعي يكشف البضاعة اللي لازم تصرفها لتفك السيولة',
          ],
          briefTime: '08:00 صباحاً',
          briefMetrics: [
            { label: 'شحنات بالطريق', value: '4 حاويات', delta: 'تتبع حي' },
            { label: 'صافي الربح الفعلي', value: '26.4%', delta: 'بعد كل المصاريف' },
            { label: 'كاش مجمّد مكتشف', value: '14,200 د.أ', delta: '7 أصناف راكدة' },
          ],
          briefAlert: 'تنبيه مخزون: الصنف #92 رح يخلص خلال 11 يوم — مسودة طلب التوريد الجديد جاهزة لموافقتك.',
        },
        {
          id: 'realestate',
          tabLabel: 'العقارات',
          title: 'المكاتب وشركات التطوير العقاري',
          summary: 'رتّب عروض العقارات، افرز المشتري الجاد فوراً، وتأكد إن ما في ولا صفقة كبيرة بتبرد أو بتتنسى.',
          capabilities: [
            'ترتيب كل العقارات المتوفرة حسب المنطقة والمساحة والسعر',
            'فرز المشتري الجاد وإرسال تفاصيل العقار فوراً',
            'توزيع العملاء على فريق المبيعات مع تنبيه لو صار أي تأخير',
            'معرفة أي إعلان بيجيب مشترين حقيقيين ومش مجرد أسئلة',
          ],
          artifactTitle: 'متابعة الصفقات والمعاينات',
          artifactSubtitle: 'عرض تجريبي ببيانات افتراضية · تغطية آلية 24/7',
          beforeItems: [
            'أرقام مشترين جادين بتضيع بين عشرات المكالمات',
            'تأخير إرسال المواصفات بيبرد حماس المشتري',
            'عدم متابعة الفريق للعملاء بعد أول اتصال',
          ],
          afterItems: [
            'تحديد ميزانية المشتري ومطلبه تلقائياً قبل تحويله للموظف',
            'إرسال فوري لملف العقار وتنسيق موعد المعاينة',
            'تنبيه للإدارة فوراً إذا تأخر الموظف عن العميل',
          ],
          briefTime: '08:00 صباحاً',
          briefMetrics: [
            { label: 'مشترون جادون', value: '28 عميل', delta: 'تغطية كاملة' },
            { label: 'معاينات مؤكدة', value: '11 معاينة', delta: '+45% تحويل' },
            { label: 'عملاء منسيين', value: '0 صفقات', delta: 'متابعة صارمة' },
          ],
          briefAlert: 'فرصة مهمة: مستثمر جاد بيبحث عن أرض تجارية — تم تأكيد موعد المعاينة غداً 11:00 ص.',
        },
        {
          id: 'academies',
          tabLabel: 'الأكاديميات والسياحة',
          title: 'مراكز التدريب والأكاديميات ومكاتب السياحة',
          summary: 'استوعب مئات الرسائل وقت العروض والمواسم، ورتّب أوراق الطلاب والمسافرين ومواعيد الدفعات تلقائياً.',
          capabilities: [
            'رد فوري على تفاصيل الدورات والرحلات والمتطلبات',
            'تجميع أوراق ووثائق الطلاب والمسافرين بمكان واحد مرتب',
            'تذكير تلقائي بمواعيد الأقساط أو الرحلات والتأشيرات',
            'متابعة الخريجين والمسافرين لزيادة التوصيات وتكرار الحجز',
          ],
          artifactTitle: 'مؤشر التسجيل واستيعاب الضغط',
          artifactSubtitle: 'عرض تجريبي ببيانات افتراضية · بدون توظيف إضافي',
          beforeItems: [
            'تأخر الرد وقت إطلاق حملة إعلانية أو موسم سفر',
            'ضياع جوازات أو شهادات بين محادثات الموظفين',
            'تعب يدوي في تذكير المسجلين بمواعيد الدفع',
          ],
          afterItems: [
            'الرد على مئات الاستفسارات بنفس اللحظة بدون ضغط',
            'حفظ وترتيب كل الملفات وربطها بحالة الدفع تلقائياً',
            'ملخص يومي بالمقاعد المحجوزة والتحصيل المتوقع',
          ],
          briefTime: '08:00 صباحاً',
          briefMetrics: [
            { label: 'استفسارات تم الرد عليها', value: '142 رسالة', delta: 'بدون انتظار' },
            { label: 'ملفات مكتملة', value: '94%', delta: 'فرز تلقائي' },
            { label: 'تسجيلات مؤكدة', value: '23 مقعد', delta: '+29% زيادة' },
          ],
          briefAlert: 'تنبيه امتلاء: الفوج التدريبي الجديد وصل 90% من السعة — التسجيل التلقائي لقائمة الانتظار جاهز.',
        },
      ],
    },
    methodology: {
      kicker: 'كيف نشتغل معك؟',
      title: '4 خطوات واضحة — بدون تعقيد وبدون مفاجآت',
      subtitle: 'بنمشي معك خطوة بخطوة، وما بتنتقل لمرحلة إلا لما تشوف النتيجة بعينك.',
      architectureNote: 'تفصيل خاص على مقاس عملك',
      deliverablesTitle: 'شو بتستلم بهذه الخطوة؟',
      stages: [
        {
          num: '01',
          title: 'نفحص شغلك من الداخل',
          duration: 'جلسة قصيرة (15 – 60 دقيقة)',
          summary:
            'بنسمع كيف بيمشي الشغل عندك يومياً، وبنحدد لك بالضبط وين بيضيع الوقت ووين بيتسرّب الزبائن قبل ما نبني أي شيء.',
          deliverables: [
            'كشف أول 3 نقاط نزيف بتخسّرك فلوس الآن',
            'رسم خطة الحل الواضحة بلغة بزنس بسيطة',
            'معرفة التكلفة والوقت المتوقع للتنفيذ بوضوح',
          ],
          gateLabel: 'النتيجة: خطة واضحة لإيقاف الهدر',
        },
        {
          num: '02',
          title: 'نرتّب ونربط الأدوات لحالها',
          duration: 'بناء وتشغيل متواصل 24/7',
          summary:
            'بنربط قنوات التواصل مع مواعيدك، مستودعك، وحساباتك عشان الشغل يمشي بسلاسة وبدقة طول اليوم بدون نسخ ولصق.',
          deliverables: [
            'ردود ومواعيد تلقائية مربوطة بسجل العملاء',
            'حساب التكاليف والفواتير بدقة بدون أخطاء بشرية',
            'حماية كاملة لصلاحيات كل موظف وبيانات شركتك',
          ],
          gateLabel: 'النتيجة: نظام يشتغل عنك 24 ساعة',
        },
        {
          num: '03',
          title: 'تشوف أرقامك الصافية كل صباح',
          duration: 'ملخص يومي الساعة 8:00 صباحاً',
          summary:
            'توصلك رسالة مختصرة كل صباح على موبايلك فيها: المبيعات، الأرباح الصافية، سرعة الفريق، وأي بضاعة واقفة أو تأخير.',
          deliverables: [
            'ملخص تنفيذي يومي على موبايلك بدون ما تطلب تقارير',
            'معرفة الهوامش الحقيقية والربح الفعلي لحظياً',
            'تنبيه مبكر قبل ما تصير أي مشكلة أو نقص مخزون',
          ],
          gateLabel: 'النتيجة: قراراتك مبنية على أرقام مضمونة',
        },
        {
          num: '04',
          title: 'تستلم وتقيس العائد المالي',
          duration: 'تدريب + دليل من صفحة واحدة',
          summary:
            'نختبر النظام تحت الضغط، ندرب فريقك بدليل بسيط من صفحة واحدة، ونتأكد إن النظام جاب لك عائد مالي ملموس قبل الاشتراك الشهري.',
          deliverables: [
            'فحص شامل للتأكد من ثبات النظام وسرعته',
            'تدريب عملي لموظفيك مع دليل استخدام من صفحة واحدة',
            'مراجعة الأرباح والوقت اللي توفر فعلياً قبل عقد الاستدامة',
          ],
          gateLabel: 'النتيجة: استلام مضمون وعائد بتشوفه بعينك',
        },
      ],
      securityKicker: 'أمان وخصوصية بيانات شركتك',
      securityTitle: 'بياناتك محمية بهندسة عزل الصلاحيات وتقليل المخاطر',
      securityLaw: 'مصمّم وفق مبادئ تقليل البيانات وضبط الصلاحيات المتوافقة مع معايير قانون حماية البيانات رقم (24) لسنة 2023',
      securityRules: [
        {
          num: '01',
          title: 'دخول آمن وموثوق',
          desc: 'نعتمد على مزودي مصادقة عالميين موثوقين لحسابات شركتك بدل الحلول البدائية المعرضة للاختراق.',
        },
        {
          num: '02',
          title: 'كل موظف يشوف شغله فقط',
          desc: 'فصل للصلاحيات (RBAC / RLS)؛ كل موظف يصل فقط إلى الأرقام والملفات ضمن نطاق دوره المحدد.',
        },
        {
          num: '03',
          title: 'حماية الأسعار والحسابات',
          desc: 'تُحسب الأسعار والتكاليف وتُتحقق في الطبقة الخلفية (Backend) مع فصل الصلاحيات لمنع التعديل غير المصرح به من الواجهة.',
        },
        {
          num: '04',
          title: 'تشفير ونسخ احتياطية',
          desc: 'تقليل تخزين البيانات الحساسة قدر الإمكان، مع تشفير الاتصال وتوفير نسخ احتياطية دورية حسب نطاق النظام.',
        },
        {
          num: '05',
          title: 'فحص شامل قبل الإطلاق',
          desc: 'مراجعة كل خطوة وربط تقني تحت الاختبار الفعلي قبل بدء فريقك باستخدام النظام.',
        },
      ],
      pricingKicker: 'الاستثمار والعائد',
      pricingTitle: 'تكلفة واضحة وأقل من راتب موظف واحد',
      pricingAnchor: 'إذا كان النظام يوفّر عليك ساعات عمل وفرصاً مفقودة تفوق قيمته، فالاشتراك الشهري يغطي تكلفته من الأسابيع الأولى.',
      pricingTiers: [
        {
          name: 'تأسيس وتفصيل النظام',
          cadence: 'تُدفع مرة واحدة',
          figure: 'حسب حجم العمل',
          desc: 'تشمل الفحص الميداني، بناء النظام على مقاسك، ربط أدواتك، الفحص، وتدريب فريقك.',
        },
        {
          name: 'الاستدامة والمتابعة الشهرية',
          cadence: 'اشتراك شهري ثابت',
          figure: '250 – 600 د.أ / شهر',
          desc: 'تشمل المراقبة الآلية للتشغيل 24/7، الصيانة الدورية، التحديثات، والدعم الشخصي خلال ساعات العمل (مع استجابة للأعطال الحرجة وفق الاتفاق).',
        },
        {
          name: 'توسعات وميزات جديدة',
          cadence: 'فقط عند توسعك',
          figure: 'عند الطلب',
          desc: 'إضافة فروع جديدة أو تقارير إضافية بسعر مستقل متى ما احتاج عملك يكبر.',
        },
      ],
      founder: {
        kicker: 'تواصل مباشر بدون وسطاء',
        title: 'بتشتغل مباشرة مع المؤسس ومهندس النظام',
        body: 'أنا مؤسس dabbrha ومهندس الأنظمة المسؤول شخصياً عن تحليل عملياتك، وبناء النظام، وتسليمه ومتابعته. بتتواصل معي مباشرة طوال المشروع—بدون مدراء حسابات أو نقل تفاصيل عبر وسطاء.',
        badge: 'هندسة نشر ميداني مباشر (FDE) · عمّان، الأردن',
        cta: 'تواصل معي مباشرة',
      },
    },
    initiative: {
      kicker: 'رسالتنا للمجتمع',
      title: 'ننقل شبابنا من مستهلكين للتقنية إلى صنّاع أنظمة حقيقية',
      subtitle:
        'إلى جانب عملنا التجاري، نقدم ورشات مجانية بالكامل لردم الفجوة بين الدراسة وسوق العمل وتخريج كفاءات تبني أنظمة تدر دخلاً حقيقياً.',
      workshopLabel: 'الورشة التطبيقية القادمة (مجانية 100%)',
      workshopTitle: '«كيف تصنع المال من الذكاء الاصطناعي: من الفكرة إلى نظام تشغيلي مدر للدخل»',
      workshopMeta: 'تطبيق عملي مباشر · بدون تنظير · للطلبة والشباب الطموح',
      pillars: [
        'التحول من مجرد استخدام الأدوات إلى بناء أنظمة تحل مشاكل الشركات',
        'ورشات عملية مجانية 100% للطلبة ورواد الأعمال الناشئين',
        'تطبيق على حالات واقعية من سوق العيادات والتجارة',
        'بناء جيل قادر على تقديم قيمة حقيقية ومصدر دخل مستدام',
      ],
      cta: 'سجّل اسمك للورشة المجانية',
    },
    finalCta: {
      kicker: 'لا تخلي النزيف يستمر ليوم إضافي',
      title: 'احجز جلسة فحص مجانية — واكتشف أول 3 فرص ربح ضائعة في عملك',
      subtitle:
        'تواصل مباشر معنا بدون أي التزام. بنسمع منك كيف شغال حالياً، وبنعطيك صورة واضحة كيف توقف الخسارة.',
      primary: 'احجز جلستك المجانية الآن',
      secondary: 'راسلنا على واتساب',
    },
    faq: {
      kicker: 'إجابات مباشرة',
      title: 'أسئلة شائعة حول وكالة dabbrha والأنظمة التشغيلية المخصصة',
      subtitle: 'إجابات واضحة ومباشرة حول نموذج عملنا في عمّان، الأردن (ASaaS | FDE) وكيف نوقف الاستنزاف الصامت.',
      items: [
        {
          q: 'ما هي وكالة dabbrha؟',
          a: 'dabbrha هي وكالة تقنية متخصصة في قطاع الأعمال (B2B) مقرها عمّان، الأردن، تعمل بنموذج الأتمتة كخدمة وهندسة النشر الميداني المتخصص (ASaaS | FDE) لبناء أنظمة تشغيلية مخصصة بالكامل تجمع بين أتمتة العمليات، ووكلاء الذكاء الاصطناعي، وتحليلات البيانات الفورية.',
        },
        {
          q: 'ما المشكلة التي تحلها dabbrha للشركات والعيادات؟',
          a: 'تعالج dabbrha ما يُعرف بـ «الاستنزاف الصامت» (Silent Revenue Leakage): ضياع الساعات والفرص والمبيعات بسبب تأخر الردود، وتشتت البيانات بين تطبيقات المحادثة والملفات اليدوية، والأخطاء البشرية المتكررة، وغياب الرؤية اللحظية للأرقام وقت اتخاذ القرار.',
        },
        {
          q: 'كيف تختلف dabbrha عن شركات أنظمة ERP التقليدية أو الأدوات الجاهزة؟',
          a: 'تعتمد الشركات التقليدية على بيع أنظمة ثقيلة ومكلفة بقالب واحد يجبر الشركة على التأقلم معها، بينما تفرض الأدوات الجاهزة الرخيصة حلولاً سطحية لا تراعي الخصوصية المحلية. تبني dabbrha حلاً مخصصاً 100% يندمج مع أدوات العميل الحالية (واتساب، جداول البيانات، التقويم، المتاجر الإلكترونية) باستخدام معمارية معيارية خلف الكواليس لضمان سرعة التسليم خلال أيام وليس شهوراً.',
        },
        {
          q: 'كيف تضمن dabbrha أمان البيانات والخصوصية؟',
          a: 'تطبق dabbrha معايير صارمة لعزل صلاحيات الوصول على مستوى البيانات (Role-Based Access Control / RLS)، والتحقق من المنطق والأرقام في الطبقة الخلفية (Backend) وليس في الواجهة، وتقليل تخزين البيانات الحساسة، بما ينسجم مع مبادئ حماية البيانات الشخصية في الأردن (قانون رقم 24 لسنة 2023).',
        },
        {
          q: 'كيف تعمل هيكلة التسعير في dabbrha؟',
          a: 'تعتمد dabbrha نموذجاً هجيناً شفافاً يتكون من رسوم تأسيس وهندسة مخصصة (Setup & Architecture Fee) تُحتسب حسب حجم التخصيص، يليها اشتراك شهري متكرر (Monthly Retainer) يتراوح بين 250 و600 دينار أردني شهرياً للمراقبة والاستقرار والصيانة الدورية ولا يبدأ إلا بعد قياس العائد الفعلي، مع تسعير مستقل لأي توسعات جديدة. كما يمكنك التواصل فوراً عبر واتساب على +962 78 139 0959 أو info@dabbrha.agency.',
        },
        {
          q: 'هل تقدم dabbrha مبادرات تعليمية أو مجتمعية؟',
          a: 'نعم، تدير dabbrha مساراً مجتمعياً غير ربحي لتأهيل الشباب والطلبة ورواد الأعمال عبر ورش عمل تطبيقية مجانية حول بناء الأنظمة وحلول الأتمتة العملية للشركات.',
        },
      ],
    },
    footer: {
      brandLine: 'دبّرها · dabbrha',
      tagline: 'عمّان، الأردن · هندسة الأنظمة التشغيلية المخصصة والأتمتة ووكلاء الذكاء الاصطناعي (ASaaS | FDE)',
      contactLabel: 'تواصل معي مباشرة',
    },
    modal: {
      modeBusiness: 'فحص مجاني لعملي',
      modeWorkshop: 'الورشة المجانية للشباب',
      titleBusiness: 'احجز جلسة الفحص المجانية',
      subtitleBusiness: 'اختر مجالك واكتب أكبر تحدي بتواجهه يومياً، وسأتواصل معك مباشرة لتحديد موعد مناسب.',
      titleWorkshop: 'سجّل اهتمامك بالورشة المجانية',
      subtitleWorkshop: 'ورشات تطبيقية مجانية لبناء أنظمة عملية بالذكاء الاصطناعي. اترك بياناتك لتصلك الدعوة فور فتح التسجيل.',
      sectorLabel: 'مجال عملك',
      problemLabel: 'شو أكثر شيء بياخذ وقتك أو بيضيّع زبائنك؟',
      problemPlaceholderBusiness: 'مثال: بنتأخر بالرد على رسائل المرضى، أو تعبنا من حساب تكلفة البضاعة بالإكسل...',
      problemPlaceholderWorkshop: 'مثال: طالب جامعي / مهتم أبني أنظمة عملية للشركات...',
      phoneLabel: 'رقم الموبايل (واتساب)',
      emailLabel: 'البريد الإلكتروني',
      submitBusiness: 'تأكيد طلب الفحص المجاني',
      submitWorkshop: 'سجّلني بالورشة القادمة',
      submitting: 'جاري الإرسال...',
      validationError: 'يرجى كتابة التفاصيل وإدخال رقم موبايل وبريد إلكتروني صحيحين.',
      submitError: 'تعذر حفظ الطلب تلقائياً الآن. يمكنك المحاولة مجدداً أو الإرسال مباشرة عبر واتساب.',
      successTitle: 'وصلنا طلبك بنجاح!',
      successBody: 'تم تسجيل بياناتك بنجاح، وسأتواصل معك شخصياً خلال ساعات العمل القادمة (بحد أقصى 6 ساعات عمل). يمكنك أيضاً متابعة المحادثة على واتساب.',
      whatsappDirect: 'إرسال الملخص عبر واتساب',
      privacyNote: 'خصوصيتك محفوظة: تُستخدم بياناتك فقط للتواصل معك حول جلسة الفحص أو الورشة ولا تُشارك مع أي طرف ثالث.',
      close: 'إغلاق',
    },
  },
  en: {
    brand: 'dabbrha',
    nav: [
      { id: 'leakage', label: 'Hidden Loss' },
      { id: 'sectors', label: 'Industries' },
      { id: 'methodology', label: 'How It Works' },
      { id: 'initiative', label: 'Workshops' },
    ],
    navCta: 'Book Free Audit',
    langToggle: 'عربي',
    themeDark: 'Dark',
    themeLight: 'Light',
    hero: {
      kicker: 'Custom Operational Systems, AI Agents & Automation in Amman, Jordan · ASaaS | FDE',
      headline: 'How many ready customers walked away this week because nobody replied fast enough?',
      subheadline:
        'We don’t sell rigid off-the-shelf software or bloated ERPs that force you to change how you work. From Amman, Jordan, we engineer 100% custom operational systems combining workflow automation, AI agents, and real-time executive analytics to stop silent revenue leakage 24/7.',
      primaryCta: 'Book a Free 20-Min Business Audit',
      secondaryCta: 'Calculate Your Monthly Loss',
      primaryReassurance: '20-minute call · Zero obligation · See exactly where time and sales are leaking',
      notListTitle: 'Why business owners choose dabbrha:',
      notList: [
        'Built around your workflow—no rigid templates forcing your team to adapt',
        'More than simple chat replies—connects inquiries, schedules, and inventory end-to-end',
        'You only move to a monthly plan after seeing measurable results in your own numbers',
      ],
      simulatorHeader: 'See How Your System Works Automatically',
      simulatorStatus: 'Simulated Demo · Sample Data',
      runStepLabel: 'Replay',
      scenarios: [
        {
          id: 'clinic',
          label: 'Clinic & Aesthetics',
          triggerLabel: 'Patient Inquiry',
          triggerSource: 'WhatsApp · 11:42 PM',
          triggerText: 'Hi, how much is a consultation and is there an open slot with the doctor on Thursday?',
          engineSteps: [
            'Understand the question and reply immediately with your approved pricing',
            'Book the actual calendar slot and send automatic reminders',
            'Save the patient record and follow up so they never book a competitor',
          ],
          outcomeTitle: 'Booked Automatically & Confirmed',
          outcomeMetrics: [
            { label: 'Reply Speed', value: '14 seconds' },
            { label: 'Appointment', value: 'Confirmed · Thu 5:30 PM' },
          ],
          briefNote: '8:00 AM phone summary: 7 new consultations booked overnight with zero staff effort.',
        },
        {
          id: 'trade',
          label: 'Import & Trading',
          triggerLabel: 'Shipment Arrival',
          triggerSource: 'Shipping & Customs Bills',
          triggerText: 'Shipment #408 arrived — 14 products worth $42,600 plus freight and customs invoices.',
          engineSteps: [
            'Read invoice items and organize stock automatically without Excel copy-pasting',
            'Calculate true cost per piece including shipping, customs, and exchange rates',
            'Spot slow-moving stock tying up cash and alert before fast sellers run out',
          ],
          outcomeTitle: 'True Cost & Cashflow Ready',
          outcomeMetrics: [
            { label: 'Cost Accuracy', value: '100% Auto' },
            { label: 'Slow Stock Found', value: '9,400 JOD tied up' },
          ],
          briefNote: '8:00 AM phone summary: Shipment net profit is 24.8% and 2 top sellers need reorder.',
        },
        {
          id: 'realestate',
          label: 'Real Estate',
          triggerLabel: 'Ready Buyer',
          triggerSource: 'Ad Lead · 9:15 AM',
          triggerText: 'Looking for a ground-floor apartment over 220 sqm, budget ready.',
          engineSteps: [
            'Match buyer request instantly against your available properties',
            'Send photos, floor plans, and schedule a viewing slot',
            'Assign to an agent with an alert if follow-up is delayed',
          ],
          outcomeTitle: 'Qualified Buyer & Viewing Set',
          outcomeMetrics: [
            { label: 'Coverage', value: '24/7 Instant' },
            { label: 'Lost Leads', value: 'Zero' },
          ],
          briefNote: '8:00 AM phone summary: 4 confirmed viewings for high-value deals this week.',
        },
      ],
    },
    leakage: {
      kicker: 'The Silent Loss',
      title: 'Your biggest loss isn’t low demand—it’s the profit leaking quietly every day',
      subtitle:
        'Hours wasted copying messages into spreadsheets, and warm buyers slipping away while waiting for a reply. Adjust the sliders to see your monthly cost.',
      presetLabel: 'Pick your business type:',
      presets: [
        { id: 'clinics', label: 'Clinic / Aesthetics', weekly: 120, mins: 6, dealJod: 180, leakPct: 20, closePct: 30 },
        { id: 'trade', label: 'Import / Trade', weekly: 80, mins: 12, dealJod: 650, leakPct: 15, closePct: 25 },
        { id: 'realestate', label: 'Real Estate', weekly: 60, mins: 10, dealJod: 1200, leakPct: 18, closePct: 15 },
        { id: 'academies', label: 'Training / Travel', weekly: 200, mins: 5, dealJod: 140, leakPct: 22, closePct: 30 },
      ],
      sliders: {
        weekly: 'How many customer inquiries or orders arrive per week?',
        mins: 'Manual minutes spent replying and logging each one?',
        dealJod: 'Average value of one customer or order (JOD)?',
        leakPct: 'Share of inquiries delayed or missed',
        closePct: 'Expected inquiry-to-sale conversion rate',
      },
      metrics: {
        hoursLost: 'Time wasted on repetitive manual tasks',
        hoursUnit: 'hrs / month',
        monthlyLoss: 'Estimated monthly revenue at risk',
        jodUnit: 'JOD / month',
        effortTitle: 'Absorbed Staff Capacity',
        effortValueSuffix: 'Full-Time Staff',
        effortDesc: 'Salary hours spent on copy-pasting and repetitive answers instead of growing sales.',
        disclaimer: 'Estimate based on your inputs showing potential gross revenue at risk (not net profit) before applying your margin.',
        ctaWithCalc: 'Stop This Loss — Book Your Free Audit',
      },
      pillarsTitle: 'What actually changes when your work runs smoothly?',
      pillars: [
        {
          id: 'manual',
          tab: 'End Manual Copy-Paste',
          problem: 'Instead of staff spending hours moving numbers from WhatsApp to spreadsheets with mistakes, everything updates itself.',
          flowBefore: ['Piled-up chats', 'Manual copy-pasting', 'Pricing & entry errors'],
          flowAfter: ['Unified inbox', 'Automatic logging', 'Up-to-date stock & bills'],
          outcome: 'Save dozens of hours weekly with zero manual mistakes.',
        },
        {
          id: 'leads',
          tab: 'Zero Lost Customers',
          problem: 'A customer messaging at night or during peak hours won’t wait until morning—they simply message your competitor.',
          flowBefore: ['Evening inquiry', 'Waits until morning', 'Books competitor'],
          flowAfter: ['Instant friendly reply 24/7', 'Direct booking or quote', 'Automatic follow-up'],
          outcome: 'Reply in seconds round the clock and turn more inquiries into paid sales.',
        },
        {
          id: 'scattered',
          tab: 'Clear Numbers Every Morning',
          problem: 'Stop discovering dead inventory or shrinking margins months too late. See your real numbers every morning.',
          flowBefore: ['Scattered files', 'Late month-end count', 'Guesswork decisions'],
          flowAfter: ['All numbers in one place', 'Early warning alerts', '8:00 AM daily brief'],
          outcome: 'Make confident daily decisions backed by clear, real-time figures.',
        },
        {
          id: 'rigid',
          tab: 'Alternative to Bloated ERPs',
          problem: 'Traditional ERPs and generic tools force you to bend your workflow. Your system is tailored 100% around how you operate and integrates with your stack.',
          flowBefore: ['Rigid generic ERP', 'Manual workarounds', 'Paying for unused bloat'],
          flowAfter: ['Custom-built for your rules', 'Connects to your tools', 'Delivered in days, not months'],
          outcome: 'Effortless adoption for your team without disrupting how you work.',
        },
      ],
      modeBefore: 'Current Way',
      modeAfter: 'With dabbrha',
    },
    sectors: {
      kicker: 'Built for Your Industry',
      title: 'Choose your sector to see how your daily operations transform',
      subtitle: 'Practical, proven systems tailored to eliminate daily friction and protect profit margins.',
      beforeLabel: 'Before dabbrha',
      afterLabel: 'With dabbrha',
      briefLabel: '8:00 AM Brief (Sample)',
      ctaLabel: 'Book Audit for Your Sector',
      items: [
        {
          id: 'clinics',
          tabLabel: 'Clinics & Aesthetics',
          title: 'Dental Clinics, Laser & Aesthetic Centers',
          summary: 'Turn WhatsApp and social messages into confirmed appointments with automatic reminders and follow-ups.',
          capabilities: [
            'Instant 24/7 answers on treatments, prices, and open times',
            'Direct booking with automated reminders that slash no-shows',
            'Smart follow-up with inquiring patients who haven’t booked yet',
            'Daily 8:00 AM owner summary of bookings and ad sources',
          ],
          artifactTitle: 'Clinic Summary on Your Phone',
          artifactSubtitle: 'Simulated demo with sample data · Delivered daily 8:00 AM',
          beforeItems: [
            'Nighttime messages wait until noon and bookings slip away',
            'Receptionists exhausted answering the same questions daily',
            'Undecided patients forgotten after first inquiry',
          ],
          afterItems: [
            'Warm, instant responses within seconds day and night',
            'Automated calendar booking and 24-hour visit reminders',
            'Automatic follow-up recovering missed appointments',
          ],
          briefTime: '08:00 AM',
          briefMetrics: [
            { label: 'Confirmed Bookings', value: '19 visits', delta: '+34% lift' },
            { label: 'Reply Speed', value: '18 sec', delta: '24/7 active' },
            { label: 'No-Show Rate', value: '4.2%', delta: 'Sharp drop' },
          ],
          briefAlert: 'Alert: 6 aesthetic inquiries from yesterday queued for automatic 11:00 AM follow-up.',
        },
        {
          id: 'trade',
          tabLabel: 'Import & Trade',
          title: 'Importers (Especially China) & Wholesale Traders',
          summary: 'Track shipments automatically, calculate true per-unit cost after freight and customs, and expose slow stock locking up cash.',
          capabilities: [
            'Automatic tracking of shipments and supplier orders',
            'Exact per-piece cost calculation including shipping, customs, and FX',
            'Early reorder warnings before fast-selling goods run out',
            'Spot slow-moving products freezing your working capital',
          ],
          artifactTitle: 'Morning Cost & Cashflow Report',
          artifactSubtitle: 'Simulated demo with sample data · Zero messy spreadsheets',
          beforeItems: [
            'Manual cost guesses risking hidden margin losses',
            'Dead stock sitting in warehouses tying up cash unnoticed',
            'Invoices and shipping bills lost across emails and chats',
          ],
          afterItems: [
            'Automatic allocation of freight and customs across every item',
            'Early alerts before top sellers hit zero stock',
            'Weekly liquidity report highlighting items to discount or clear',
          ],
          briefTime: '08:00 AM',
          briefMetrics: [
            { label: 'Active Shipments', value: '4 containers', delta: 'Live status' },
            { label: 'True Net Margin', value: '26.4%', delta: 'After all costs' },
            { label: 'Cash Tied in Stock', value: '14,200 JOD', delta: '7 slow items' },
          ],
          briefAlert: 'Stock Alert: Item #92 will run out in 11 days — draft supplier reorder ready for approval.',
        },
        {
          id: 'realestate',
          tabLabel: 'Real Estate',
          title: 'Real Estate Agencies & Property Developers',
          summary: 'Organize property listings, qualify serious buyers immediately, and ensure high-commission deals are never neglected.',
          capabilities: [
            'Clean property catalog organized by neighborhood, size, and budget',
            'Instant buyer qualification with automatic brochures and details',
            'Fair agent assignment with alerts if a lead isn’t contacted fast',
            'Clear tracking of which ads bring real buyers vs. casual clicks',
          ],
          artifactTitle: 'Active Deals & Viewings Tracker',
          artifactSubtitle: 'Simulated demo with sample data · 24/7 automated response',
          beforeItems: [
            'Serious buyer numbers buried in busy daily phone calls',
            'Slow brochure replies cooling down eager buyers',
            'No tracking of agent follow-up speed after first contact',
          ],
          afterItems: [
            'Automatic budget & area qualification prior to agent handoff',
            'Instant listing details and viewing appointment scheduling',
            'Immediate manager alert if an agent misses follow-up window',
          ],
          briefTime: '08:00 AM',
          briefMetrics: [
            { label: 'Qualified Buyers', value: '28 leads', delta: '100% handled' },
            { label: 'Booked Viewings', value: '11 visits', delta: '+45% lift' },
            { label: 'Forgotten Leads', value: '0 deals', delta: 'Zero drop-off' },
          ],
          briefAlert: 'Priority Lead: Serious investor seeking commercial land — viewing set for tomorrow 11:00 AM.',
        },
        {
          id: 'academies',
          tabLabel: 'Training & Travel',
          title: 'Training Academies & Travel Agencies',
          summary: 'Handle hundreds of peak-season inquiries effortlessly and organize student or traveler documents and payment reminders.',
          capabilities: [
            'Instant answers on courses, trip packages, and requirements',
            'Organized collection of passports, IDs, and student files',
            'Automated reminders for installments, visas, and travel dates',
            'Post-trip or graduation follow-up to boost referrals and repeat sales',
          ],
          artifactTitle: 'Enrollment & Peak Load Monitor',
          artifactSubtitle: 'Simulated demo with sample data · Scale campaigns smoothly',
          beforeItems: [
            'Reply speed crashes during ad campaigns or holiday seasons',
            'Documents and receipts misplaced across staff WhatsApp chats',
            'Hours wasted manually reminding clients of due installments',
          ],
          afterItems: [
            'Answer hundreds of parallel chats immediately with zero stress',
            'Every file archived cleanly and linked to payment status',
            'Daily owner summary of filled seats and expected collections',
          ],
          briefTime: '08:00 AM',
          briefMetrics: [
            { label: 'Inquiries Answered', value: '142 chats', delta: 'Zero wait' },
            { label: 'Complete Files', value: '94%', delta: 'Auto-checked' },
            { label: 'Confirmed Seats', value: '23 enrolled', delta: '+29% lift' },
          ],
          briefAlert: 'Capacity Alert: Next cohort reached 90% capacity — automated waitlist is ready.',
        },
      ],
    },
    methodology: {
      kicker: 'How We Work',
      title: '4 Simple Steps — Clear Timeline, Zero Confusion',
      subtitle: 'We walk with you step by step, and you never move forward until you see real results.',
      architectureNote: 'Tailored Around Your Business',
      deliverablesTitle: 'What you get at this stage:',
      stages: [
        {
          num: '01',
          title: 'We Audit Your Daily Workflow',
          duration: 'Short 15 – 60 min session',
          summary:
            'We look at how your work runs day to day and pinpoint exactly where time and customers are slipping away before building anything.',
          deliverables: [
            'Identify your top 3 profit-leaking bottlenecks today',
            'A plain-language action plan tailored to your business',
            'Clear scope, timeline, and investment upfront',
          ],
          gateLabel: 'Outcome: Clear roadmap to stop the leaks',
        },
        {
          num: '02',
          title: 'We Connect & Automate Everything',
          duration: 'Runs smoothly 24/7',
          summary:
            'We connect your messaging channels, bookings, stock, and billing so daily tasks flow accurately without manual copying.',
          deliverables: [
            'Instant replies and bookings tied to your customer records',
            'Accurate cost and invoice tracking without human error',
            'Strict access controls so every staff member sees only their work',
          ],
          gateLabel: 'Outcome: A system working for you round the clock',
        },
        {
          num: '03',
          title: 'Your Morning Profit Brief',
          duration: 'Daily summary at 8:00 AM',
          summary:
            'Every morning on your phone: yesterday’s sales, real profit margins, team response speed, and any slow stock or delays.',
          deliverables: [
            'Automated morning brief without chasing staff for reports',
            'Real-time visibility into true costs and margins',
            'Early warnings before stockouts or missed follow-ups happen',
          ],
          gateLabel: 'Outcome: Confident decisions backed by real numbers',
        },
        {
          num: '04',
          title: 'Verified Handover & Training',
          duration: 'Team training + 1-page guide',
          summary:
            'We stress-test everything, train your team with a simple One-Page Guide, and verify real financial return before starting the monthly plan.',
          deliverables: [
            'Full reliability test under real daily workload',
            'Hands-on staff training with a concise One-Page User Guide',
            'Measured savings and revenue review before monthly retainer begins',
          ],
          gateLabel: 'Outcome: Proven return you can measure yourself',
        },
      ],
      securityKicker: 'Data Privacy & Protection',
      securityTitle: 'Your business data stays isolated, encrypted, and governed by strict access controls',
      securityLaw: 'Engineered around data minimization and RBAC principles aligned with Jordan PDPL No. 24 of 2023',
      securityRules: [
        {
          num: '01',
          title: 'Trusted Sign-In Protection',
          desc: 'We rely on proven authentication providers instead of fragile custom password setups.',
        },
        {
          num: '02',
          title: 'Strict Staff Permissions',
          desc: 'Role-Based Access Control (RBAC / RLS) ensures each staff member only accesses records required for their role.',
        },
        {
          num: '03',
          title: 'Backend-Verified Calculations',
          desc: 'Prices, costs, and totals are calculated and verified on the backend rather than trusting client-side inputs.',
        },
        {
          num: '04',
          title: 'Encrypted & Backed Up',
          desc: 'Minimal storage of sensitive records, encrypted transport, and scheduled backups scoped to your system.',
        },
        {
          num: '05',
          title: 'Pre-Launch Quality Audit',
          desc: 'Every workflow and integration is tested under realistic scenarios before your team goes live.',
        },
      ],
      pricingKicker: 'Investment & Return',
      pricingTitle: 'Clear pricing—less than the cost of one full-time hire',
      pricingAnchor: 'When your system recovers missed leads and hours exceeding its cost, the monthly plan pays for itself quickly.',
      pricingTiers: [
        {
          name: 'Custom Setup & Build',
          cadence: 'One-time fee',
          figure: 'Scoped to your business',
          desc: 'Covers the workflow audit, custom build, tool connections, testing, and staff training.',
        },
        {
          name: 'Monthly Care & Stability',
          cadence: 'Fixed monthly fee',
          figure: '250 – 600 JOD / mo',
          desc: 'Covers automated 24/7 health monitoring, routine maintenance, updates, and direct founder support during business hours (with critical issue response per SLA).',
        },
        {
          name: 'Future Expansions',
          cadence: 'Only when you grow',
          figure: 'Priced on request',
          desc: 'Add new branches, departments, or custom reports independently as you scale.',
        },
      ],
      founder: {
        kicker: 'Direct Builder Access',
        title: 'Work directly with the founder & systems engineer',
        body: 'I’m the founder of dabbrha and the engineer personally responsible for auditing your workflows, building your system, and supporting it post-launch. You communicate directly with the builder from day one—no middlemen or account managers.',
        badge: 'Forward Deployed Engineering (FDE) · Amman, Jordan',
        cta: 'Message Me Directly',
      },
    },
    initiative: {
      kicker: 'Our Community Mission',
      title: 'Turning youth from passive AI users into real system builders',
      subtitle:
        'Alongside our business services, we run 100% free hands-on workshops bridging university theory and real market execution.',
      workshopLabel: 'Upcoming Free Hands-On Workshop',
      workshopTitle: '“How to Make Money with AI: From Idea to Income-Generating Business System”',
      workshopMeta: 'Practical & hands-on · Zero theory fluff · For students & young founders',
      pillars: [
        'Moving beyond casual prompting to building systems companies gladly pay for',
        '100% free practical sessions for university students and emerging founders',
        'Built around real local clinic, retail, and trading bottlenecks',
        'Empowering young talent to create sustainable value and income',
      ],
      cta: 'Reserve Your Free Workshop Spot',
    },
    finalCta: {
      kicker: 'Don’t let another week of profit leak away',
      title: 'Book a Free Audit — Discover Your Top 3 Hidden Revenue Leaks',
      subtitle:
        'A direct, zero-obligation conversation. Tell us how your work runs today, and we’ll show you plainly how to stop the waste.',
      primary: 'Book Your Free Audit Now',
      secondary: 'Message Us on WhatsApp',
    },
    faq: {
      kicker: 'Direct Answers',
      title: 'Frequently Asked Questions About dabbrha (ASaaS | FDE)',
      subtitle: 'Clear, direct answers on how dabbrha engineers custom operational systems, AI agents, and analytics in Amman, Jordan.',
      items: [
        {
          q: 'What is dabbrha?',
          a: 'dabbrha is a B2B technology agency based in Amman, Jordan operating on an Automation-as-a-Service & Forward Deployed Engineering (ASaaS | FDE) model to build 100% custom operational systems combining workflow automation, AI agents, and real-time data analytics.',
        },
        {
          q: 'What problem does dabbrha solve for SMEs and clinics?',
          a: 'dabbrha eliminates "Silent Revenue Leakage": lost hours, missed leads, and dropped sales caused by slow inquiry replies, fragmented data across WhatsApp and manual spreadsheets, repetitive human errors, and lack of real-time visibility into profit margins.',
        },
        {
          q: 'How is dabbrha different from traditional ERP vendors or off-the-shelf tools?',
          a: 'Traditional vendors sell heavy, rigid one-size-fits-all ERPs that force teams to adapt, while cheap generic tools ignore local workflows. dabbrha builds a 100% custom solution that integrates directly with your existing tools (WhatsApp, spreadsheets, calendars, e-commerce) using modular backend architecture for rapid delivery in days—not months.',
        },
        {
          q: 'How does dabbrha guarantee data security and privacy?',
          a: 'dabbrha enforces strict Role-Based Access Control (RBAC / RLS), backend-verified calculations and business logic rather than client-side checks, minimal sensitive data storage, and encrypted backups aligned with Jordan Personal Data Protection Law No. (24) of 2023 principles.',
        },
        {
          q: 'How does dabbrha pricing work?',
          a: 'dabbrha uses a transparent hybrid model: a one-time Setup & Architecture Fee scoped to your workflow customization, followed by a fixed Monthly Retainer (250–600 JOD/month) for 24/7 monitoring, stability, and ongoing maintenance—activated only after measurable ROI is verified. Contact us at +962 78 139 0959 or info@dabbrha.agency.',
        },
        {
          q: 'Does dabbrha offer community or educational initiatives?',
          a: 'Yes. dabbrha runs a non-profit community track empowering youth, university students, and emerging founders through 100% free hands-on workshops on building real, income-generating business automation systems.',
        },
      ],
    },
    footer: {
      brandLine: 'dabbrha · دبّرها',
      tagline: 'Amman, Jordan · Custom Operational Systems, AI Automation & Analytics (ASaaS | FDE)',
      contactLabel: 'Message Me Directly',
    },
    modal: {
      modeBusiness: 'Free Business Audit',
      modeWorkshop: 'Free Youth Workshop',
      titleBusiness: 'Book Your Free Business Audit',
      subtitleBusiness: 'Pick your industry and share your biggest daily bottleneck. I’ll reach out directly within hours to schedule a short call.',
      titleWorkshop: 'Register for the Free Workshop',
      subtitleWorkshop: '100% free practical workshops on building real AI systems. Leave your details to receive the next cohort invite.',
      sectorLabel: 'Your Industry',
      problemLabel: 'What wastes the most time or loses customers today?',
      problemPlaceholderBusiness: 'e.g., Slow replies to clinic inquiries, or calculating import costs manually in Excel...',
      problemPlaceholderWorkshop: 'e.g., University student / eager to build real business automation systems...',
      phoneLabel: 'Phone Number (WhatsApp)',
      emailLabel: 'Email Address',
      submitBusiness: 'Request Free Audit',
      submitWorkshop: 'Reserve My Spot',
      submitting: 'Sending...',
      validationError: 'Please add details, a valid phone number, and a valid email address.',
      submitError: 'Could not save automatically right now. Please retry or send directly via WhatsApp.',
      successTitle: 'Request Received!',
      successBody: 'Your request has been logged—I’ll reach out personally within 6 business hours, or you can continue immediately on WhatsApp.',
      whatsappDirect: 'Send Summary on WhatsApp',
      privacyNote: 'Privacy notice: Your contact details are used solely to coordinate your audit or workshop invite and are never shared with third parties.',
      close: 'Close',
    },
  },
};
