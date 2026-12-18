import { Lang } from './content';

export type ProjectCategoryId = 'all' | 'commerce' | 'ai' | 'operations' | 'edtech_research';

export type DiagramId =
  | 'auctions'
  | 'clinic-triage'
  | 'fmcg-import'
  | 'sme-bi'
  | 'edtech-tabuk'
  | 'ai-audit';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface DiagramNodeInfo {
  id: string;
  title: string;
  detail: string;
}

export interface ProjectCase {
  id: string;
  num: string;
  category: Exclude<ProjectCategoryId, 'all'>;
  diagramId: DiagramId;
  title: string;
  sectorLabel: string;
  regionLabel: string;
  ndaLabel: string;
  isMvp?: boolean;
  challenge: string;
  solution: string;
  impact: string;
  stack: string[];
  metrics: ProjectMetric[];
  nodes: DiagramNodeInfo[];
  externalUrl?: string;
  externalLabel?: string;
}

export interface ProjectsPageBundle {
  kicker: string;
  title: string;
  subtitle: string;
  ndaBannerTitle: string;
  ndaBannerBody: string;
  backHomeLabel: string;
  replayDiagramLabel: string;
  diagramHint: string;
  challengeLabel: string;
  solutionLabel: string;
  impactLabel: string;
  stackLabel: string;
  ctaKicker: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaPrimary: string;
  categories: { id: ProjectCategoryId; label: string }[];
  items: ProjectCase[];
}

export const PROJECTS_CONTENT: Record<Lang, ProjectsPageBundle> = {
  ar: {
    kicker: 'مشاريعنا والأنظمة الهندسية · dabbrha',
    title: 'أنظمة تشغيلية وأتمتة مبنية فعلياً للقطاع التجاري والإقليمي',
    subtitle:
      'نماذج حقيقية من الأنظمة والبنى التحتية التي هندسناها في الأردن والسعودية، معروضة عبر مخططاتها المعمارية وأثرها التشغيلي.',
    ndaBannerTitle: 'التزام صارم باتفاقيات عدم الإفصاح (NDA)',
    ndaBannerBody:
      'حفاظاً على سرية عملائنا والتزاماً بعقود عدم إفشاء الأسرار (NDA)، لا نعرض أسماء الشركات أو لقطات شاشات من الأنظمة الحية، ونكتفي بعرض القطاع، المنطقة، البنية المعمارية المجرّدة، والنتائج التشغيلية.',
    backHomeLabel: 'العودة للرئيسية',
    replayDiagramLabel: 'أعد تشغيل المسار',
    diagramHint: 'انقر على أي عقدة في المخطط لاستعراض دورها المعماري',
    challengeLabel: 'التحدي التشغيلي',
    solutionLabel: 'البنية الهندسية والحل',
    impactLabel: 'النتيجة والأثر',
    stackLabel: 'التقنيات المستخدمة',
    ctaKicker: 'هندسة مخصصة لعملك',
    ctaTitle: 'تحتاج بنية تشغيلية مشابهة مفصّلة على شركتك؟',
    ctaSubtitle:
      'احجز جلسة تشخيص مجانية لنحدد نقاط التسرب في عملياتك ونرسم المخطط المعماري الأنسب لأدواتك الحالية.',
    ctaPrimary: 'احجز جلسة فحص مجانية',
    categories: [
      { id: 'all', label: 'جميع المشاريع (6)' },
      { id: 'commerce', label: 'التجارة والاستيراد' },
      { id: 'ai', label: 'الذكاء الاصطناعي والعيادات' },
      { id: 'operations', label: 'التشغيل ولوحات القيادة' },
      { id: 'edtech_research', label: 'التعليم والبحث العلمي' },
    ],
    items: [
      {
        id: 'online-auctions-platform',
        num: '01',
        category: 'commerce',
        diagramId: 'auctions',
        title: 'منصة مزادات إلكترونية متكاملة متعددة التجار',
        sectorLabel: 'التجارة الإلكترونية والوساطة التجارية',
        regionLabel: 'الأردن · NDA',
        ndaLabel: 'عميل محمي بـ NDA',
        challenge:
          'إدارة مئات المنتجات والمزادات يدوياً، بطء تحديث حالات المزايدة والطلبات بين التجار والإدارة، وغياب ربط آلي سريع بين المدفوعات وشركات التوصيل.',
        solution:
          'نظام تشغيل وإدارة مزادات مخصص بقواعد مزايدة ديناميكية، إشعارات فورية، وربط برمجي مع بوابات الدفع وشركات التوصيل باستخدام قواعد بيانات علائقية وواجهات ويب مخصصة.',
        impact:
          'أتمتة دورة المزاد والطلبات، رفع استيعاب المنصة لأكثر من 500 منتج معتمد عبر عدة تجار، وتقليص زمن معالجة الطلبات والأخطاء اليدوية بشكل ملحوظ.',
        stack: ['Supabase / PostgreSQL', 'n8n / Make.com', 'Dynamic Bidding Engine', 'Payment & Delivery APIs'],
        metrics: [
          { label: 'الاستيعاب التشغيلي', value: '+500 منتج' },
          { label: 'تعدد التجار', value: 'Multi-Vendor' },
          { label: 'دورة الطلب', value: 'مؤتمتة بالكامل' },
        ],
        nodes: [
          { id: 'vendors', title: 'بوابة التجار والمزايدين', detail: 'استقبال عروض التجار وحركات المزايدة اللحظية عبر واجهات ويب مخصصة.' },
          { id: 'engine', title: 'محرك المزادات وقاعدة البيانات', detail: 'تطبيق قواعد المزايدة الديناميكية وضمان تكامل الحالة عبر PostgreSQL / Supabase.' },
          { id: 'bus', title: 'ناقل الأتمتة والإشعارات', detail: 'تنفيذ مسارات n8n / Make.com لتحديث الحالات وإرسال التنبيهات الفورية عند انتهاء المزاد.' },
          { id: 'fulfill', title: 'ربط الدفع وشركات التوصيل', detail: 'توليد بوليصة الشحن وتأكيد السداد آلياً دون تدخل يدوي.' },
        ],
      },
      {
        id: 'clinic-ai-reception',
        num: '02',
        category: 'ai',
        diagramId: 'clinic-triage',
        title: 'مساعد استقبال ذكي وإدارة حالات لعيادة تخصصية',
        sectorLabel: 'القطاع الطبي والعيادات',
        regionLabel: 'عمّان، الأردن · NDA (MVP)',
        ndaLabel: 'نموذج أولي (MVP) · NDA',
        isMvp: true,
        challenge:
          'تكدّس رسائل المراجعين وتأخر الردود، ضياع فرص الحجز بسبب الفرز اليدوي، وغياب مسار واضح للتصعيد في الشكاوى أو الحالات الطارئة.',
        solution:
          'نموذج أولي تجريبي (MVP) عبر Telegram قابل للربط مع WhatsApp Business Cloud يوجّه الرسائل لثلاثة مسارات ذكية: إجابة من قاعدة معرفة العيادة، فحص وحجز المواعيد بالتقويم، والتصعيد الفوري للموظفين مع عزل الصلاحيات.',
        impact:
          'استجابة فورية على مدار الساعة 24/7، تخفيف الضغط الروتيني عن الاستقبال، وضمان توثيق وتتبع الحالات العاجلة دون ضياع.',
        stack: ['AI Triage Router', 'Telegram / WhatsApp API', 'Clinic Knowledge Base', 'Calendar Sync & RBAC'],
        metrics: [
          { label: 'التغطية الآلية', value: '24/7 فوري' },
          { label: 'مسارات التوجيه', value: '3 مسارات ذكية' },
          { label: 'الحالات العاجلة', value: 'تصعيد موثّق' },
        ],
        nodes: [
          { id: 'intake', title: 'قناة رسائل المراجعين', detail: 'استقبال استفسارات المرضى عبر Telegram / WhatsApp على مدار الساعة.' },
          { id: 'router', title: 'موجّه النية بالذكاء الاصطناعي', detail: 'تصنيف الرسالة تلقائياً وتوجيهها للمسار المناسب خلال ثوانٍ.' },
          { id: 'rag', title: 'مسار المعرفة والمواعيد', detail: 'الرد من قاعدة معلومات العيادة وفحص الخانات المتاحة وتثبيت الحجز.' },
          { id: 'escalate', title: 'مسار التصعيد والعزل الأمني', detail: 'إحالة الشكاوى والحالات الحساسة للموظف المختص مع صلاحيات RBAC معزولة.' },
        ],
      },
      {
        id: 'fmcg-import-distribution',
        num: '03',
        category: 'commerce',
        diagramId: 'fmcg-import',
        title: 'نظام أتمتة وتنسيق لاستيراد وتوزيع المواد الغذائية',
        sectorLabel: 'الاستيراد والتوزيع / FMCG',
        regionLabel: 'الأردن · NDA',
        ndaLabel: 'عميل محمي بـ NDA',
        challenge:
          'تشتت متابعة الشحنات والطلبات والمخزون بين القنوات اليدوية، تأخر التنسيق بين فرق التوزيع والمبيعات، وصعوبة رصد النواقص والانحرافات مبكراً.',
        solution:
          'بنية أتمتة مخصصة تربط مسارات الطلبات والتوزيع والتنبيهات مع توحيد البيانات في APIs ومسارات n8n / Make.com وتقارير متابعة دورية، مع التحقق من المنطق والأرقام في الطبقة الخلفية.',
        impact:
          'تقليل زمن التنسيق والمتابعة اليومية، خفض أخطاء الطلبات والتوزيع، ورفع وضوح حركة المخزون والعمليات التشغيلية.',
        stack: ['Unified APIs', 'n8n / Make.com', 'Backend Validation', 'Inventory Alerts'],
        metrics: [
          { label: 'حركة المخزون', value: 'رصد مبكر' },
          { label: 'التحقق الحسابي', value: 'Backend-Verified' },
          { label: 'التنسيق اليومي', value: 'موحد ومؤتمت' },
        ],
        nodes: [
          { id: 'orders', title: 'قنوات الطلبات والشحنات', detail: 'تجميع بيانات الشحنات الواردة وطلبات المبيعات من المصادر الميدانية.' },
          { id: 'api', title: 'طبقة APIs والتحقق الخلفي', detail: 'توحيد التنسيقات والتحقق من الكميات والأرقام على الخادم لمنع التضارب.' },
          { id: 'sync', title: 'محرك المزامنة والتوزيع', detail: 'توجيه أوامر التجهيز والتنسيق الآلي بين المستودع وفريق التوزيع.' },
          { id: 'radar', title: 'رادار النواقص والتقارير', detail: 'تنبيهات مبكرة للانحرافات ونقص الأصناف وتقارير دورية للإدارة.' },
        ],
      },
      {
        id: 'sme-orders-bi-infrastructure',
        num: '04',
        category: 'operations',
        diagramId: 'sme-bi',
        title: 'بنية تحتية لأتمتة دورة الطلبات ولوحة قيادة تنفيذية',
        sectorLabel: 'الشركات الصغيرة والمتوسطة / التشغيل',
        regionLabel: 'الأردن · NDA',
        ndaLabel: 'عميل محمي بـ NDA',
        challenge:
          'تشتت البيانات بين ملفات إكسل والمحادثات، تأخر التقارير المالية والتشغيلية، وصعوبة ضبط صلاحيات الوصول بدقة.',
        solution:
          'نظام أتمتة يحوّل البيانات من قنوات الإدخال إلى المستودع والحسابات آلياً، مربوط بلوحة قيادة تنفيذية (Power BI / Custom Dashboards) مع موجز يومي للإدارة وتطبيق RBAC / RLS ومواءمة متطلبات حماية البيانات.',
        impact:
          'اجتياز اختبار ضغط لأكثر من 500 معاملة متزامنة، تقليص زمن معالجة المعاملة بنسبة 85%، وخفض الأخطاء البشرية إلى قرابة 0%.',
        stack: ['Power BI / Dashboards', 'RBAC / RLS Security', 'Automated Ledger', 'Executive Morning Brief'],
        metrics: [
          { label: 'تقليص زمن المعالجة', value: '85%' },
          { label: 'اختبار الضغط', value: '+500 معاملة متزامنة' },
          { label: 'الأخطاء البشرية', value: 'قرابة 0%' },
        ],
        nodes: [
          { id: 'capture', title: 'قنوات الإدخال والتشغيل', detail: 'استلام الطلبات والبيانات التشغيلية بدلاً من النسخ اليدوي في الإكسل.' },
          { id: 'vault', title: 'نواة الحسابات و RBAC / RLS', detail: 'عزل صلاحيات الوصول على مستوى السجل والتحقق المالي في الطبقة الخلفية.' },
          { id: 'bi', title: 'لوحة القيادة التنفيذية (BI)', detail: 'تحديث لحظي لمؤشرات المبيعات والمستودع والتكاليف الفعلية.' },
          { id: 'brief', title: 'الموجز التنفيذي اليومي', detail: 'إرسال خلاصة الأداء والتنبيهات مباشرة للإدارة العليا.' },
        ],
      },
      {
        id: 'edtech-tabuk-agents',
        num: '05',
        category: 'edtech_research',
        diagramId: 'edtech-tabuk',
        title: 'نظام أتمتة تعليمي ووكلاء متابعة للطلاب والمعلمين',
        sectorLabel: 'القطاع التعليمي (EdTech)',
        regionLabel: 'تبوك، المملكة العربية السعودية · NDA',
        ndaLabel: 'عميل إقليمي · تبوك (NDA)',
        challenge:
          'فجوة الربط بين الموقع التعريفي ومنصة التعليم الإلكتروني، وصعوبة متابعة كل طالب بشكل فردي أو إدارة الرسائل والتكليفات يدوياً من قِبل المعلمين.',
        solution:
          'نظام أتمتة يربط الموقع بمنصة التعليم الإلكتروني السعودية، يوفّر شات بوت مخصص لكل طالب ووكيل ذكاء اصطناعي لكل أستاذ يستقبل المسودة أو التوجيه من المعلم ليتولى متابعة الطلاب وإرسال التحديثات واستقبال الردود ضمن مسارات منظمة.',
        impact:
          'تسريع حلقة المتابعة بين المعلم والطالب، تقليل العبء الإداري المتكرر عن الكادر التعليمي، وتوحيد سجل التفاعل والمتابعة.',
        stack: ['Saudi LMS Integration', 'Teacher AI Agents', 'Student Support Bots', 'Structured Workflow'],
        metrics: [
          { label: 'النطاق الجغرافي', value: 'تبوك، السعودية' },
          { label: 'هندسة الوكلاء', value: 'وكيل لكل معلم وطالب' },
          { label: 'سجل المتابعة', value: 'مؤتمت وموحّد' },
        ],
        nodes: [
          { id: 'lms', title: 'الموقع ومنصة التعليم السعودية', detail: 'جسر ربط آلي يوحّد البيانات بين الموقع التعريفي ومنصة التعليم الإلكتروني.' },
          { id: 'teacher-agent', title: 'وكيل المعلم الذكي', detail: 'يستقبل توجيه أو مسودة الأستاذ ليصيغ ويدير رسائل المتابعة والتكليفات.' },
          { id: 'student-bot', title: 'مساعد الطالب المخصص', detail: 'يستقبل ردود الطلاب واستفساراتهم ويوفر متابعة فردية منظمة.' },
          { id: 'audit-log', title: 'سجل التفاعل الموحّد', detail: 'توثيق كامل للتكليفات والردود لتخفيف العبء الإداري عن الكادر التعليمي.' },
        ],
      },
      {
        id: 'ai-reliability-audit-framework',
        num: '06',
        category: 'edtech_research',
        diagramId: 'ai-audit',
        title: 'إطار تدقيق واختبار موثوقية نماذج الذكاء الاصطناعي',
        sectorLabel: 'البحث التطبيقي وهندسة موثوقية AI',
        regionLabel: 'بحث تقني مستقل منشور · الأردن',
        ndaLabel: 'بحث علمي منشور (Zenodo)',
        challenge:
          'الاعتماد على نماذج اللغة الكبيرة في المحاكاة والقرارات الاقتصادية دون قياس كمي للانحياز أو التنعيم أو عدم الاستقرار.',
        solution:
          'إطار تدقيق آلي بلغة Python لتقييم 6,980 تجربة محاكاة عبر نماذج Qwen2.5-3B-Instruct و Qwen2.5-7B-Instruct على بيانات البطالة الربعية في الأردن (2020–2021) لقياس المعايرة، التنعيم، وحساسية السرد.',
        impact:
          'منهجية تدقيق موثقة ومنشورة علمياً (Zenodo، SSRN، GitHub) تثبت قدرة الفريق الهندسية على اختبار وضبط وكلاء الذكاء الاصطناعي بالأرقام.',
        stack: ['Python Audit Pipeline', 'Qwen2.5-3B / 7B', 'Statistical Calibration', 'Zenodo / SSRN'],
        metrics: [
          { label: 'حجم التجارب', value: '6,980 محاكاة' },
          { label: 'النماذج المختبرة', value: 'Qwen2.5 3B & 7B' },
          { label: 'النشر العلمي', value: 'Zenodo موثّق' },
        ],
        externalUrl: 'https://zenodo.org/records/24899686',
        externalLabel: 'استعراض البحث المنشور على Zenodo',
        nodes: [
          { id: 'dataset', title: 'بيانات البطالة الأردنية (2020–2021)', detail: 'تجهيز السلاسل الربعية الحقيقية كخط أساس كمي للقياس.' },
          { id: 'runner', title: 'محرك 6,980 تجربة (Python)', detail: 'تشغيل اختبارات منظمة لقياس حساسية الصياغة والسرد والانحراف.' },
          { id: 'models', title: 'نماذج Qwen2.5 (3B & 7B)', detail: 'مقارنة أداء واستقرار الأحجام المختلفة تحت نفس ظروف الاختبار.' },
          { id: 'paper', title: 'تقرير المعايرة والنشر العلمي', detail: 'توثيق مقاييس Calibration & Smoothing في ورقة منشورة على Zenodo.' },
        ],
      },
    ],
  },
  en: {
    kicker: 'Our Projects & Systems Engineering · dabbrha',
    title: 'Production Operational Systems & Automation Across Jordan & the Region',
    subtitle:
      'Real-world architectures engineered across Jordan and Saudi Arabia—presented through clean system blueprints and measurable operational impact.',
    ndaBannerTitle: 'Protected Under Non-Disclosure Agreements (NDA)',
    ndaBannerBody:
      'To honor client confidentiality and signed NDAs, company identities and live screenshots are omitted. Each case highlights the sector, region, abstracted architecture, tech stack, and verified operational outcome.',
    backHomeLabel: 'Back to Home',
    replayDiagramLabel: 'Replay Signal Flow',
    diagramHint: 'Click any node in the blueprint to inspect its architectural role',
    challengeLabel: 'Operational Challenge',
    solutionLabel: 'Engineered Architecture',
    impactLabel: 'Measured Impact',
    stackLabel: 'Technology Stack',
    ctaKicker: 'Custom-Engineered for Your Operations',
    ctaTitle: 'Need a tailored operational system built around your workflows?',
    ctaSubtitle:
      'Book a free diagnostic session to pinpoint hidden bottlenecks and map the right architecture for your existing tools.',
    ctaPrimary: 'Book Your Free Audit',
    categories: [
      { id: 'all', label: 'All Projects (6)' },
      { id: 'commerce', label: 'Commerce & Imports' },
      { id: 'ai', label: 'AI Agents & Clinics' },
      { id: 'operations', label: 'Operations & BI' },
      { id: 'edtech_research', label: 'EdTech & AI Research' },
    ],
    items: [
      {
        id: 'online-auctions-platform',
        num: '01',
        category: 'commerce',
        diagramId: 'auctions',
        title: 'Multi-Vendor Online Auctions & E-Commerce Operations Platform',
        sectorLabel: 'E-Commerce & Commercial Brokerage',
        regionLabel: 'Jordan · NDA',
        ndaLabel: 'NDA Protected Client',
        challenge:
          'Managing hundreds of products and live auctions manually, slow status synchronization between vendors and administration, and lack of automated links to payment and delivery providers.',
        solution:
          'Custom auction operations platform with dynamic bidding rules, real-time notifications, and API integrations connecting payments and courier partners via relational PostgreSQL/Supabase and automation workflows.',
        impact:
          'End-to-end auction and order automation, scaling capacity past 500 approved multi-vendor products while sharply cutting order processing time and manual errors.',
        stack: ['Supabase / PostgreSQL', 'n8n / Make.com', 'Dynamic Bidding Engine', 'Payment & Delivery APIs'],
        metrics: [
          { label: 'Catalog Capacity', value: '500+ Products' },
          { label: 'Architecture', value: 'Multi-Vendor' },
          { label: 'Order Lifecycle', value: 'Fully Automated' },
        ],
        nodes: [
          { id: 'vendors', title: 'Vendor & Bidder Portal', detail: 'Captures multi-vendor listings and real-time bidding events via custom web UI.' },
          { id: 'engine', title: 'Auction Engine & PostgreSQL', detail: 'Enforces dynamic bidding rules and transactional state integrity in Supabase.' },
          { id: 'bus', title: 'n8n / Make Automation Bus', detail: 'Triggers instant winner notifications and order state transitions.' },
          { id: 'fulfill', title: 'Payment & Courier Sync', detail: 'Automates payment confirmation and shipping waybill dispatch.' },
        ],
      },
      {
        id: 'clinic-ai-reception',
        num: '02',
        category: 'ai',
        diagramId: 'clinic-triage',
        title: 'AI Reception Assistant & Case Triage for a Specialty Clinic',
        sectorLabel: 'Healthcare & Clinics',
        regionLabel: 'Amman, Jordan · NDA (MVP)',
        ndaLabel: 'MVP Blueprint · NDA',
        isMvp: true,
        challenge:
          'Accumulating patient messages and slow responses, missed bookings from manual triage, and no structured escalation path for complaints or urgent cases.',
        solution:
          'Working MVP on Telegram (ready for WhatsApp Business Cloud) routing incoming messages across three tracks: AI knowledge-base answers, live calendar booking, and immediate staff escalation with isolated RBAC permissions.',
        impact:
          '24/7 instant response, reduced routine front-desk load, and reliable logging and tracking of urgent patient escalations.',
        stack: ['AI Triage Router', 'Telegram / WhatsApp API', 'Clinic Knowledge Base', 'Calendar Sync & RBAC'],
        metrics: [
          { label: 'Automated Coverage', value: '24/7 Instant' },
          { label: 'Routing Tracks', value: '3 Smart Paths' },
          { label: 'Urgent Cases', value: 'Tracked Escalation' },
        ],
        nodes: [
          { id: 'intake', title: 'Patient Messaging Intake', detail: 'Receives 24/7 patient inquiries via Telegram / WhatsApp Cloud.' },
          { id: 'router', title: 'AI Intent Router', detail: 'Classifies intent in seconds into FAQ, appointment booking, or escalation.' },
          { id: 'rag', title: 'Knowledge & Calendar Track', detail: 'Answers from clinic rules and books open calendar slots automatically.' },
          { id: 'escalate', title: 'RBAC Staff Escalation', detail: 'Routes urgent cases and complaints to authorized staff with full audit trail.' },
        ],
      },
      {
        id: 'fmcg-import-distribution',
        num: '03',
        category: 'commerce',
        diagramId: 'fmcg-import',
        title: 'Automation & Coordination Architecture for Food Import & Distribution',
        sectorLabel: 'Food Import & Distribution / FMCG',
        regionLabel: 'Jordan · NDA',
        ndaLabel: 'NDA Protected Client',
        challenge:
          'Fragmented tracking of shipments, orders, and stock across manual channels, delayed coordination between sales and distribution teams, and late visibility into stockouts.',
        solution:
          'Custom automation architecture unifying orders, distribution alerts, and inventory data via unified APIs, n8n/Make.com pipelines, periodic reporting, and backend-verified calculations.',
        impact:
          'Reduced daily coordination overhead, fewer order and dispatch errors, and clearer real-time visibility into inventory movement.',
        stack: ['Unified APIs', 'n8n / Make.com', 'Backend Validation', 'Inventory Alerts'],
        metrics: [
          { label: 'Stock Visibility', value: 'Early Detection' },
          { label: 'Data Integrity', value: 'Backend-Verified' },
          { label: 'Coordination', value: 'Unified Pipelines' },
        ],
        nodes: [
          { id: 'orders', title: 'Import & Order Intake', detail: 'Consolidates incoming shipment statuses and field sales orders.' },
          { id: 'api', title: 'Unified API & Validation', detail: 'Normalizes payloads and verifies quantities and figures server-side.' },
          { id: 'sync', title: 'n8n / Make Sync Engine', detail: 'Coordinates warehouse prep and distribution dispatch schedules.' },
          { id: 'radar', title: 'Shortage Radar & Reports', detail: 'Flags anomalies and low-stock risks early with scheduled briefings.' },
        ],
      },
      {
        id: 'sme-orders-bi-infrastructure',
        num: '04',
        category: 'operations',
        diagramId: 'sme-bi',
        title: 'Order Lifecycle Automation & Executive BI Dashboard Infrastructure',
        sectorLabel: 'SMEs & Operational Businesses',
        regionLabel: 'Jordan · NDA',
        ndaLabel: 'NDA Protected Client',
        challenge:
          'Data scattered across Excel sheets and chat threads, delayed financial and operational reports, and lack of granular role-based access control.',
        solution:
          'End-to-end automation moving intake data straight into inventory and accounting, paired with executive BI dashboards (Power BI / Custom UI), daily briefings, RBAC/RLS isolation, and data-protection alignment.',
        impact:
          'Stress-tested for 500+ concurrent transactions, reducing per-transaction processing time by 85% and cutting manual human errors to near 0%.',
        stack: ['Power BI / Dashboards', 'RBAC / RLS Security', 'Automated Ledger', 'Executive Morning Brief'],
        metrics: [
          { label: 'Processing Time', value: '-85% Faster' },
          { label: 'Stress Test', value: '500+ Concurrent Tx' },
          { label: 'Human Error Rate', value: 'Near 0%' },
        ],
        nodes: [
          { id: 'capture', title: 'Structured Intake Channels', detail: 'Captures orders cleanly without manual WhatsApp-to-Excel copying.' },
          { id: 'vault', title: 'Backend Ledger & RBAC/RLS', detail: 'Row-level security isolation and tamper-resistant backend calculations.' },
          { id: 'bi', title: 'Executive BI Dashboard', detail: 'Live margin, inventory, and operational velocity metrics in Power BI / Web.' },
          { id: 'brief', title: 'Daily Executive Brief', detail: 'Automated daily leadership digest highlighting anomalies and profit.' },
        ],
      },
      {
        id: 'edtech-tabuk-agents',
        num: '05',
        category: 'edtech_research',
        diagramId: 'edtech-tabuk',
        title: 'EdTech Automation & Dual AI Follow-Up Agents for Schools',
        sectorLabel: 'Education Technology (EdTech)',
        regionLabel: 'Tabuk, Saudi Arabia · NDA',
        ndaLabel: 'Regional Client · Tabuk, KSA (NDA)',
        challenge:
          'Disconnected school website and e-learning platform, plus heavy manual effort for teachers following up individually with students and managing assignments.',
        solution:
          'Automation bridge connecting the public site to the Saudi e-learning platform, providing a dedicated student chatbot and a per-teacher AI agent that receives teacher drafts/instructions to manage follow-ups, updates, and student replies.',
        impact:
          'Accelerated teacher-student feedback loops, lowered repetitive administrative workload on educators, and unified interaction records.',
        stack: ['Saudi LMS Integration', 'Teacher AI Agents', 'Student Support Bots', 'Structured Workflow'],
        metrics: [
          { label: 'Regional Scope', value: 'Tabuk, Saudi Arabia' },
          { label: 'Agent Architecture', value: 'Teacher & Student AI' },
          { label: 'Follow-up Log', value: 'Unified & Automated' },
        ],
        nodes: [
          { id: 'lms', title: 'Website ↔ Saudi LMS Bridge', detail: 'Synchronizes enrollment, portal data, and announcements automatically.' },
          { id: 'teacher-agent', title: 'Per-Teacher AI Agent', detail: 'Takes teacher drafts/directives and orchestrates structured student outreach.' },
          { id: 'student-bot', title: 'Dedicated Student Bot', detail: 'Delivers assignments, answers routine questions, and collects student replies.' },
          { id: 'audit-log', title: 'Unified Academic Log', detail: 'Maintains complete interaction history while freeing teacher time.' },
        ],
      },
      {
        id: 'ai-reliability-audit-framework',
        num: '06',
        category: 'edtech_research',
        diagramId: 'ai-audit',
        title: 'Automated Reliability & Calibration Auditing Framework for LLMs',
        sectorLabel: 'Applied AI Research & Agent Reliability',
        regionLabel: 'Independent Published Research · Jordan',
        ndaLabel: 'Published Research (Zenodo)',
        challenge:
          'Relying on Large Language Models for economic simulation and decision support without quantitative measurement of bias, smoothing, or instability.',
        solution:
          'Automated Python auditing framework evaluating 6,980 simulation trials across Qwen2.5-3B-Instruct and Qwen2.5-7B-Instruct on Jordan quarterly unemployment data (2020–2021) to measure calibration, smoothing, and narrative sensitivity.',
        impact:
          'Peer-accessible auditing methodology published on Zenodo, SSRN, and GitHub—demonstrating our engineering team’s empirical rigor in calibrating and governing AI agents.',
        stack: ['Python Audit Pipeline', 'Qwen2.5-3B / 7B', 'Statistical Calibration', 'Zenodo / SSRN'],
        metrics: [
          { label: 'Audit Scale', value: '6,980 Trials' },
          { label: 'Models Audited', value: 'Qwen2.5 3B & 7B' },
          { label: 'Publication', value: 'Zenodo Verified' },
        ],
        externalUrl: 'https://zenodo.org/records/24899686',
        externalLabel: 'View Published Paper on Zenodo',
        nodes: [
          { id: 'dataset', title: 'Jordan Quarterly Data (2020–2021)', detail: 'Empirical unemployment series used as the quantitative ground-truth benchmark.' },
          { id: 'runner', title: '6,980-Trial Python Harness', detail: 'Executes controlled prompts measuring variance, framing, and stability.' },
          { id: 'models', title: 'Qwen2.5-3B & 7B Evaluators', detail: 'Benchmarks model scale behavior across calibrated simulation conditions.' },
          { id: 'paper', title: 'Calibration & Audit Report', detail: 'Published findings on calibration, smoothing, and narrative sensitivity on Zenodo.' },
        ],
      },
    ],
  },
};
