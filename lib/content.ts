import type { StaticImageData } from 'next/image';

import heroBoardroomImg from '@/src/assets/images/hero_empty_boardroom_1796121311258.jpg';
import methodologyDeskImg from '@/src/assets/images/methodology_legal_desk_1796120486185.jpg';
import insightCorporateTowerImg from '@/src/assets/images/insight_tower_facade_1796121313161.jpg';
import insightArbitrationTableImg from '@/src/assets/images/insight_empty_arbitration_table_1796121313142.jpg';
import insightIpWorkspaceImg from '@/src/assets/images/insight_ip_workspace_1796120487691.jpg';
import riyadhKafdLocationImg from '@/src/assets/images/riyadh_kafd_skyline_pure_1796121313034.jpg';

export type Locale = 'ar' | 'en';
export type PracticeAreaId = 'corporate' | 'litigation' | 'labor' | 'ip' | 'advisory';
export type InsightCategoryId = 'all' | 'governance' | 'arbitration' | 'ip';

export interface PracticeAreaItem {
  id: PracticeAreaId;
  number: string;
  iconName: 'building' | 'scale' | 'badge' | 'copyright' | 'policy';
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  overview: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  representativeMatter: Record<Locale, string>;
}

export interface LegalInsightItem {
  id: string;
  category: Exclude<InsightCategoryId, 'all'>;
  categoryLabel: Record<Locale, string>;
  date: Record<Locale, string>;
  readTime: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  author: Record<Locale, string>;
  authorRole: Record<Locale, string>;
  image: StaticImageData;
  imageAlt: Record<Locale, string>;
  paragraphs: Record<Locale, string[]>;
  takeaways: Record<Locale, string[]>;
}

export const IMAGES = {
  heroBoardroom: heroBoardroomImg,
  methodologyDesk: methodologyDeskImg,
  riyadhKafd: riyadhKafdLocationImg,
};

export const SITE_COPY = {
  brand: {
    full: {
      ar: 'مكتب الميزان للمحاماة والاستشارات القانونية',
      en: 'Al-Mizan Law Firm',
    },
    short: {
      ar: 'مكتب الميزان',
      en: 'Al-Mizan',
    },
    footerTagline: {
      ar: 'مكتب محاماة واستشارات قانونية مؤسسي يقدم حلولاً قانونية دقيقة للشركات والمستثمرين والعملاء الدوليين.',
      en: 'An institutional law firm and legal consultancy delivering precise counsel to corporations, investors, and international clients.',
    },
  },
  nav: {
    home: { ar: 'الرئيسية', en: 'Home' },
    about: { ar: 'من نحن', en: 'About Us' },
    practice: { ar: 'مجالات الممارسة', en: 'Practice Areas' },
    insights: { ar: 'الرؤى القانونية', en: 'Legal Insights' },
    contact: { ar: 'اتصل بنا', en: 'Contact Us' },
    bookCta: { ar: 'احجز استشارة', en: 'Book Consultation' },
    openMenu: { ar: 'فتح القائمة', en: 'Open Menu' },
    closeMenu: { ar: 'إغلاق القائمة', en: 'Close Menu' },
  },
  hero: {
    eyebrow: {
      ar: 'مكتب الميزان للمحاماة والاستشارات القانونية',
      en: 'Al-Mizan Law Firm & Legal Consultancy',
    },
    headline: {
      ar: 'تمثيل قانوني رفيع المستوى واستشارات استراتيجية للشركات والأفراد',
      en: 'High-Stakes Legal Representation and Strategic Counsel for Enterprises',
    },
    subheadline: {
      ar: 'نقدم حلولاً قانونية دقيقة وموثوقة تدعم قراراتكم التجارية وتحمي مصالحكم الاستثمارية وفق أعلى المعايير المهنية والأنظمة المحلية والدولية.',
      en: 'We deliver rigorous, dependable legal solutions that safeguard commercial decisions and protect investment interests under domestic regulations and international frameworks.',
    },
    primaryCta: {
      ar: 'طلب استشارة قانونية',
      en: 'Request Legal Consultation',
    },
    secondaryCta: {
      ar: 'استكشف مجالات الممارسة',
      en: 'Explore Practice Areas',
    },
    imageAlt: {
      ar: 'قاعة اجتماعات تنفيذية حديثة لمكتب محاماة في الرياض بإطلالة على الحي المالي',
      en: 'Modern architectural interior of an executive corporate law firm boardroom in Riyadh overlooking the financial district',
    },
    trustCards: [
      {
        icon: 'shield' as const,
        title: { ar: 'سرية تامة', en: 'Strict Confidentiality' },
        subtitle: { ar: 'حماية مطلقة للبيانات', en: 'Absolute data protection' },
      },
      {
        icon: 'scale' as const,
        title: { ar: 'مستشارون متخصصون', en: 'Specialized Counsel' },
        subtitle: { ar: 'خبرات قطاعية عميقة', en: 'Deep sector expertise' },
      },
      {
        icon: 'clock' as const,
        title: { ar: 'استجابة سريعة', en: 'Rapid Response' },
        subtitle: { ar: 'خلال ٢٤ ساعة عمل', en: 'Within 24 business hours' },
      },
    ],
    efficiencyCard: {
      label: { ar: 'مؤشر كفاءة التمثيل', en: 'Representation Efficiency' },
      metric: { ar: '٩٨٪ نسبة النجاح', en: '98% Success Rate' },
      percent: 98,
    },
  },
  stats: [
    {
      value: { ar: '+20', en: '20+' },
      title: { ar: 'عاماً من الخبرة', en: 'Years of Experience' },
      subtitle: {
        ar: 'في القضايا التجارية والمؤسسية',
        en: 'In commercial and corporate mandates',
      },
    },
    {
      value: { ar: '+1,500', en: '1,500+' },
      title: { ar: 'قضية واستشارة منجزة', en: 'Cases & Advisories Closed' },
      subtitle: {
        ar: 'بأعلى معايير الدقة المهنية',
        en: 'To exacting professional standards',
      },
    },
    {
      value: { ar: '24 ساعة', en: '24 Hours' },
      title: { ar: 'استجابة سريعة', en: 'Rapid Turnaround' },
      subtitle: {
        ar: 'لجميع طلبات الاستشارات العاجلة',
        en: 'For all urgent legal inquiries',
      },
    },
    {
      value: { ar: 'إقليمياً', en: 'Regional' },
      title: { ar: 'تغطية إقليمية شاملة', en: 'Cross-Border Coverage' },
      subtitle: {
        ar: 'الرياض • دبي • لندن',
        en: 'Riyadh · Dubai · London',
      },
    },
  ],
  practiceSection: {
    kicker: { ar: '٠١ / التخصصات القانونية', en: '01 / Legal Specializations' },
    title: { ar: 'مجالات الممارسة', en: 'Practice Areas' },
    description: {
      ar: 'خدمات قانونية متكاملة مصممة لحماية مصالح الشركات والمؤسسات والأفراد عبر مختلف القطاعات.',
      en: 'Integrated legal services structured to safeguard corporations, institutions, and private clients across key industries.',
    },
    viewDetails: { ar: 'عرض التفاصيل', en: 'View Details' },
    modalScopeHeading: { ar: 'نطاق الخدمات الأساسية', en: 'Core Scope of Services' },
    modalMatterHeading: { ar: 'نموذج من الأعمال المنجزة', en: 'Representative Mandate' },
    modalCta: {
      ar: 'طلب استشارة في هذا المجال',
      en: 'Request Consultation in This Area',
    },
    customCard: {
      kicker: { ar: 'استشارة مخصصة', en: 'Bespoke Counsel' },
      title: {
        ar: 'هل لديكم متطلبات قانونية خاصة؟',
        en: 'Have Complex or Cross-Border Requirements?',
      },
      description: {
        ar: 'فريقنا من المستشارين جاهز لدراسة ملفكم وتقديم خطة عمل قانونية واضحة.',
        en: 'Our senior legal team is ready to review your brief and structure a clear legal roadmap.',
      },
      cta: { ar: 'احجز استشارة الآن', en: 'Book Consultation Now' },
    },
  },
  methodologySection: {
    kicker: { ar: '٠٢ / لماذا مكتب الميزان', en: '02 / Why Al-Mizan' },
    title: {
      ar: 'منهجية قانونية صارمة ترتكز على النتائج',
      en: 'A Rigorous Legal Methodology Built Around Outcomes',
    },
    description: {
      ar: 'نجمع بين الفهم العميق للأنظمة والتشريعات وبين الرؤية التجارية العملية لنمنح عملاءنا ميزة تنافسية وحماية قانونية مستدامة.',
      en: 'We combine authoritative command of statutory frameworks with practical commercial judgment to give our clients durable legal protection and strategic clarity.',
    },
    imageAlt: {
      ar: 'مجلدات قانونية وقلم حبر وعقود ورقية على مكتب جلدي داكن',
      en: 'Leather-bound legal volumes, fountain pen, and crisp paper contracts on a dark navy leather executive desk',
    },
    pillars: [
      {
        icon: 'fact_check' as const,
        title: { ar: 'الدقة القانونية', en: 'Legal Precision' },
        description: {
          ar: 'تحليل شامل لكافة الوقائع والسوابق القضائية لضمان سلامة الموقف القانوني في كل مرحلة.',
          en: 'Comprehensive scrutiny of facts, statutory updates, and judicial precedent at every stage of representation.',
        },
      },
      {
        icon: 'edit_document' as const,
        title: { ar: 'الصياغة المحكمة', en: 'Air-Tight Drafting' },
        description: {
          ar: 'إعداد العقود والمذكرات القانونية بلغة رصينة تغلق الثغرات وتمنع النزاعات المستقبلية.',
          en: 'Authoring contracts and pleadings in bilingual clarity that eliminate ambiguity and preempt disputes.',
        },
      },
      {
        icon: 'radar' as const,
        title: { ar: 'المتابعة الاستباقية', en: 'Proactive Oversight' },
        description: {
          ar: 'تقارير دورية منتظمة وتحديثات فورية حول مستجدات القضايا والتعديلات التشريعية ذات الصلة.',
          en: 'Structured status reporting and timely alerts on case milestones and regulatory developments.',
        },
      },
      {
        icon: 'lock' as const,
        title: { ar: 'السرية التامة للعملاء', en: 'Client Confidentiality' },
        description: {
          ar: 'التزام مطلق بأعلى معايير الخصوصية وحماية المعلومات الحساسة للشركات والأفراد.',
          en: 'Uncompromising adherence to privilege standards and information security for corporate and private matters.',
        },
      },
    ],
  },
  insightsSection: {
    kicker: { ar: '٠٣ / الرؤى القانونية', en: '03 / Legal Insights' },
    title: { ar: 'أحدث المقالات والدراسات', en: 'Latest Articles & Briefings' },
    browseAll: { ar: 'عرض جميع المقالات', en: 'View All Insights' },
    readArticle: { ar: 'اقرأ المقال', en: 'Read Article' },
    takeawaysHeading: { ar: 'أبرز النقاط التنفيذية', en: 'Key Legal Takeaways' },
    consultArticleCta: {
      ar: 'ناقش هذا الموضوع مع مستشارينا',
      en: 'Discuss This Briefing With Counsel',
    },
    filters: [
      { id: 'all' as const, label: { ar: 'جميع المواضيع', en: 'All Topics' } },
      { id: 'governance' as const, label: { ar: 'حوكمة الشركات', en: 'Corporate Governance' } },
      { id: 'arbitration' as const, label: { ar: 'التحكيم التجاري', en: 'Commercial Arbitration' } },
      { id: 'ip' as const, label: { ar: 'الملكية الفكرية', en: 'Intellectual Property' } },
    ],
  },
  consultationSection: {
    kicker: { ar: '٠٤ / تواصل معنا', en: '04 / Contact Our Team' },
    title: { ar: 'طلب استشارة قانونية', en: 'Request a Legal Consultation' },
    subtitle: {
      ar: 'املأ النموذج أدناه وسيتواصل معكم المستشار المختص خلال ٢٤ ساعة عمل بسرية تامة.',
      en: 'Complete the form below and a specialist counsel will respond within 24 business hours in strict confidence.',
    },
    fields: {
      fullName: {
        label: { ar: 'الاسم الكامل', en: 'Full Name' },
        placeholder: { ar: 'أدخل الاسم الكامل', en: 'Enter your full name' },
      },
      phone: {
        label: { ar: 'رقم الهاتف / واتساب', en: 'Phone / WhatsApp' },
        placeholder: { ar: '+966 5X XXX XXXX', en: '+966 5X XXX XXXX' },
      },
      practiceArea: {
        label: { ar: 'مجال الممارسة', en: 'Practice Area' },
      },
      summary: {
        label: { ar: 'ملخص موجز', en: 'Brief Summary' },
        placeholder: {
          ar: 'يرجى كتابة نبذة مختصرة عن الموضوع القانوني...',
          en: 'Please provide a concise overview of your legal matter...',
        },
      },
    },
    submitBtn: { ar: 'إرسال طلب الاستشارة', en: 'Submit Consultation Request' },
    submittingBtn: { ar: 'جاري إرسال الطلب...', en: 'Submitting Request...' },
    successTitle: {
      ar: 'تم استلام طلبكم بنجاح',
      en: 'Consultation Request Received',
    },
    successBody: {
      ar: 'سيتواصل معكم أحد مستشارينا المختصين خلال ٢٤ ساعة عمل بسرية تامة.',
      en: 'One of our specialist counsel will contact you within 24 business hours in strict confidence.',
    },
    referenceLabel: { ar: 'رقم المرجع:', en: 'Reference ID:' },
    anotherRequest: { ar: 'إرسال طلب آخر', en: 'Submit Another Request' },
    contactCardTitle: {
      ar: 'معلومات التواصل المباشر',
      en: 'Direct Contact Information',
    },
    contactDetails: [
      {
        icon: 'call' as const,
        label: { ar: 'الهاتف الموحد', en: 'Unified Phone' },
        value: { ar: '+966 11 000 0000', en: '+966 11 000 0000' },
        forceLtr: true,
      },
      {
        icon: 'mail' as const,
        label: { ar: 'البريد الإلكتروني', en: 'Email Address' },
        value: { ar: 'advisory@almizan-law.com', en: 'advisory@almizan-law.com' },
        forceLtr: true,
      },
      {
        icon: 'location' as const,
        label: { ar: 'المقر الرئيسي', en: 'Headquarters' },
        value: {
          ar: 'مركز الملك عبدالله المالي، الرياض، المملكة العربية السعودية',
          en: 'King Abdullah Financial District (KAFD), Riyadh, Saudi Arabia',
        },
        forceLtr: false,
      },
      {
        icon: 'schedule' as const,
        label: { ar: 'ساعات العمل', en: 'Office Hours' },
        value: {
          ar: 'الأحد – الخميس: ٨:٣٠ صباحاً – ٥:٣٠ مساءً',
          en: 'Sunday – Thursday: 8:30 AM – 5:30 PM',
        },
        forceLtr: false,
      },
    ],
    locationImageAlt: {
      ar: 'مركز الملك عبدالله المالي في مدينة الرياض',
      en: 'King Abdullah Financial District skyline in Riyadh, Saudi Arabia',
    },
  },
  footer: {
    quickLinksTitle: { ar: 'روابط سريعة', en: 'Quick Links' },
    practiceTitle: { ar: 'مجالات الممارسة', en: 'Practice Areas' },
    languageTitle: { ar: 'اللغة والتواصل', en: 'Language & Connect' },
    practiceLinks: [
      { id: 'corporate' as PracticeAreaId, ar: 'حوكمة الشركات والاندماج', en: 'Corporate Governance & M&A' },
      { id: 'litigation' as PracticeAreaId, ar: 'التحكيم التجاري الدولي', en: 'International Arbitration' },
      { id: 'advisory' as PracticeAreaId, ar: 'الأسواق المالية والتمويل', en: 'Capital Markets & Advisory' },
      { id: 'ip' as PracticeAreaId, ar: 'الملكية الفكرية والتقنية', en: 'Intellectual Property & Tech' },
    ],
    copyright: {
      ar: '© ٢٠٢٦ مكتب الميزان للمحاماة والاستشارات القانونية. جميع الحقوق محفوظة.',
      en: '© 2026 Al-Mizan Law Firm & Legal Consultancy. All rights reserved.',
    },
    locations: {
      ar: 'الرياض • دبي • لندن',
      en: 'Riyadh · Dubai · London',
    },
  },
} as const;

export const PRACTICE_AREAS: PracticeAreaItem[] = [
  {
    id: 'corporate',
    number: '01',
    iconName: 'building',
    title: {
      ar: 'العقود التجارية والشركات',
      en: 'Commercial Contracts & Corporate',
    },
    summary: {
      ar: 'تأسيس الشركات، صياغة ومراجعة العقود التجارية، اتفاقيات الشركاء، وعمليات الاندماج والاستحواذ والحوكمة المؤسسية.',
      en: 'Company formation, commercial contract drafting, shareholder agreements, M&A transactions, and corporate governance.',
    },
    overview: {
      ar: 'نواكب مجالس الإدارة والمؤسسين والمستثمرين في هيكلة الكيانات التجارية وفق نظام الشركات الجديد، مع صياغة عقود عالية الإحكام تحمي التدفقات النقدية وحقوق المساهمين.',
      en: 'We advise boards, founders, and institutional investors on structuring corporate entities under modern commercial legislation, drafting resilient agreements that protect capital and shareholder rights.',
    },
    deliverables: {
      ar: [
        'تأسيس الشركات المحلية والأجنبية وفروع الشركات الدولية',
        'صياغة اتفاقيات الشركاء ومذكرات التفاهم وعقود التوريد والتوزيع',
        'إعداد لوائح الحوكمة ومواثيق الشركات العائلية',
        'تنفيذ الفحص القانوني النافي للجهالة لصفقات الاستحواذ',
      ],
      en: [
        'Incorporation of domestic, joint-venture, and foreign branch entities',
        'Drafting shareholder agreements, JV frameworks, and supply contracts',
        'Board charters, family-business constitutions, and governance policies',
        'Buy-side and sell-side legal due diligence for M&A mandates',
      ],
    },
    representativeMatter: {
      ar: 'تقديم الاستشارات القانونية الكاملة لإعادة هيكلة مجموعة صناعية قابضة في الرياض وتنظيم ميثاق الشركاء بقيمة أصول تتجاوز ٤٥٠ مليون ريال.',
      en: 'Advised on the full corporate restructuring and family shareholder charter of a Riyadh industrial holding group with SAR 450M+ in assets.',
    },
  },
  {
    id: 'litigation',
    number: '02',
    iconName: 'scale',
    title: {
      ar: 'التقاضي والتحكيم',
      en: 'Litigation & Arbitration',
    },
    summary: {
      ar: 'التمثيل القضائي أمام المحاكم التجارية والإدارية، وإدارة نزاعات التحكيم التجاري المحلي والدولي بكفاءة عالية.',
      en: 'Courtroom advocacy before commercial and administrative tribunals, and domestic and international commercial arbitration.',
    },
    overview: {
      ar: 'يتولى فريق الترافع لدينا إدارة النزاعات التجارية والإنشائية والمصرفية المعقدة أمام كافة درجات التقاضي وهيئات التحكيم المؤسسي (SCCA، ICC، LCIA).',
      en: 'Our disputes practice represents clients in complex commercial, construction, and banking claims across all court tiers and institutional arbitration panels (SCCA, ICC, LCIA).',
    },
    deliverables: {
      ar: [
        'إعداد صحف الدعاوى والمذكرات الجوابية والاستئنافية',
        'التمثيل في هيئات التحكيم التجاري والإنشائي المحلي والدولي',
        'متابعة تنفيذ الأحكام القضائية وقرارات التحكيم الأجنبية',
        'إدارة مفاوضات التسوية الودية وحماية المراكز التعاقدية',
      ],
      en: [
        'Statements of claim, appellate briefs, and evidentiary submissions',
        'Representation in domestic and international arbitration proceedings',
        'Enforcement of domestic judgments and foreign arbitral awards',
        'Pre-dispute risk assessment and structured commercial settlements',
      ],
    },
    representativeMatter: {
      ar: 'تمثيل مقاول بنية تحتية في تحكيم تجاري دولي متعلق بمشروع طاقة بقيمة مطالبة ١٨٠ مليون ريال انتهى بحكم لصالح الموكل.',
      en: 'Represented an infrastructure contractor in an international arbitration over a SAR 180M energy project claim resulting in a favorable award.',
    },
  },
  {
    id: 'labor',
    number: '03',
    iconName: 'badge',
    title: {
      ar: 'نظام العمل والتوظيف',
      en: 'Labor & Employment Law',
    },
    summary: {
      ar: 'إعداد لوائح تنظيم العمل، عقود القياديين، تسوية المنازعات العمالية، وضمان الامتثال الكامل لأنظمة الموارد البشرية.',
      en: 'Workplace policies, executive employment agreements, labor dispute resolution, and regulatory HR compliance.',
    },
    overview: {
      ar: 'نساعد إدارات الموارد البشرية والقيادات التنفيذية على بناء بيئة عمل متوافقة مع نظام العمل السعودي واللوائح التنفيذية، بما في ذلك شروط عدم المنافسة وحماية الأسرار التجارية.',
      en: 'We partner with HR leadership and executive boards to align employment frameworks with statutory labor regulations, including restrictive covenants and trade-secret protections.',
    },
    deliverables: {
      ar: [
        'مراجعة واعتماد لوائح تنظيم العمل الداخلية للمنشآت',
        'صياغة عقود التنفيذيين وبنود الحوافز وعدم المنافسة',
        'التحقيقات الداخلية وتسوية المخالفات وإنهاء العقود بشكل نظامي',
        'التمثيل أمام المحاكم العمالية ولجان التسوية الودية',
      ],
      en: [
        'Drafting and certifying internal workplace bylaws and HR manuals',
        'Executive service agreements, incentive plans, and non-compete clauses',
        'Internal workplace investigations and compliant termination procedures',
        'Advocacy before labor courts and amicable settlement committees',
      ],
    },
    representativeMatter: {
      ar: 'تصميم حزمة التوظيف والامتثال التنفيذي لشركة تقنية مالية تضم أكثر من ٣٢٠ موظفاً في الرياض ودبي.',
      en: 'Structured executive employment contracts and cross-border HR compliance policies for a 320-person fintech enterprise across Riyadh and Dubai.',
    },
  },
  {
    id: 'ip',
    number: '04',
    iconName: 'copyright',
    title: {
      ar: 'الملكية الفكرية',
      en: 'Intellectual Property',
    },
    summary: {
      ar: 'تسجيل وحماية العلامات التجارية، براءات الاختراع، حقوق المؤلف، وملاحقة التعديات التجارية والرقمية.',
      en: 'Trademark and patent registration, copyright protection, licensing agreements, and enforcement against infringement.',
    },
    overview: {
      ar: 'نحمي الأصول المعنوية والابتكارات التقنية والعلامات التجارية للشركات سريعة النمو والعلامات الإقليمية أمام الهيئة السعودية للملكية الفكرية والجهات القضائية.',
      en: 'We safeguard brand equity, software assets, and industrial innovations through prosecution, licensing, and enforcement before IP authorities and commercial courts.',
    },
    deliverables: {
      ar: [
        'إيداع وتسجيل العلامات التجارية والنماذج الصناعية محلياً ودولياً',
        'صياغة عقود الامتياز التجاري (الفرنشايز) والترخيص التقني',
        'الاعتراضات والتظلمات وملاحقة حالات التقليد والتعدي الرقمي',
        'تدقيق محافظ الملكية الفكرية قبل جولات الاستثمار',
      ],
      en: [
        'National and international trademark, patent, and design filings',
        'Franchise agreements, software licensing, and IP assignment deeds',
        'Opposition proceedings and enforcement against digital counterfeiting',
        'IP portfolio audits ahead of venture and strategic financing rounds',
      ],
    },
    representativeMatter: {
      ar: 'حماية وتسجيل محفظة علامات تجارية تضم ٢٨ فئة لسلسلة تجزئة إقليمية وملاحقة تعديات إلكترونية عابرة للحدود.',
      en: 'Registered and enforced a 28-class trademark portfolio for a regional retail group, halting cross-border digital brand infringement.',
    },
  },
  {
    id: 'advisory',
    number: '05',
    iconName: 'policy',
    title: {
      ar: 'الاستشارات القانونية العامة',
      en: 'General Legal Advisory',
    },
    summary: {
      ar: 'تقديم الرأي القانوني السديد، تقييم المخاطر التنظيمية، ومرافقة مجالس الإدارة في القرارات الاستراتيجية اليومية.',
      en: 'Strategic legal opinions, regulatory risk assessments, and ongoing general counsel support for executive boards.',
    },
    overview: {
      ar: 'يعمل المكتب كمستشار قانوني خارجي مستمر (Retainer Counsel) للشركات والمجموعات العائلية لتوفير إجابات فورية وموثوقة في التعاملات اليومية والمشاريع الكبرى.',
      en: 'We act as external general counsel on retainer for corporate groups and family offices, delivering immediate, commercially grounded legal guidance on daily operations.',
    },
    deliverables: {
      ar: [
        'باقات استشارية شهرية مخصصة لمجالس الإدارة والإدارات التنفيذية',
        'إعداد الآراء القانونية المكتوبة حول التفسير النظامي واللوائح',
        'مراجعة الامتثال التنظيمي والقطاع المالي والبيانات الشخصية',
        'دعم المفاوضات التجارية والاتفاقيات التمويلية والعقارية',
      ],
      en: [
        'Dedicated monthly retainer counsel for C-suite and board committees',
        'Written legal opinions on statutory interpretation and licensing',
        'Regulatory compliance reviews including data privacy frameworks',
        'Transaction support for financing, real estate, and joint initiatives',
      ],
    },
    representativeMatter: {
      ar: 'تقديم الاستشارات القانونية المستمرة لثلاث شركات قابضة في قطاعات اللوجستيات والرعاية الصحية والتطوير العقاري.',
      en: 'Serving as retained external general counsel for three multi-sector holding companies across logistics, healthcare, and real estate.',
    },
  },
];

export const LEGAL_INSIGHTS: LegalInsightItem[] = [
  {
    id: 'family-corporate-governance',
    category: 'governance',
    categoryLabel: {
      ar: 'حوكمة الشركات',
      en: 'Corporate Governance',
    },
    date: {
      ar: '١٥ فبراير ٢٠٢٥',
      en: 'Feb 15, 2025',
    },
    readTime: {
      ar: '٥ دقائق قراءة',
      en: '5 min read',
    },
    title: {
      ar: 'الضوابط الجديدة لحوكمة الشركات العائلية وضمان استدامتها',
      en: 'New Governance Frameworks for Family Businesses and Generational Continuity',
    },
    excerpt: {
      ar: 'قراءة تحليلية في كيفية توظيف الميثاق العائلي ونظام الشركات لتحقيق التوازن بين الملكية والإدارة التنفيذية.',
      en: 'An analytical look at structuring family charters under modern corporate law to balance ownership and executive management.',
    },
    author: {
      ar: 'د. طارق المنصور',
      en: 'Dr. Tariq Al-Mansour',
    },
    authorRole: {
      ar: 'الشريك المدير — قطاع الشركات والحوكمة',
      en: 'Managing Partner — Corporate & Governance',
    },
    image: insightCorporateTowerImg,
    imageAlt: {
      ar: 'واجهة برج شركات زجاجي حديث في الحي المالي بالرياض عند الغسق',
      en: 'Modern glass corporate skyscraper facade in Riyadh financial district at dusk',
    },
    paragraphs: {
      ar: [
        'تشكّل الشركات العائلية ركيزة أساسية في الاقتصاد الوطني والإقليمي، غير أن انتقالها عبر الأجيال يفرض تحديات قانونية وإدارية تتطلب أطر حوكمة واضحة تفصل بين صفة المالك وصلاحية المدير التنفيذي.',
        'أتاح نظام الشركات الحديث مرونة غير مسبوقة لإدماج الميثاق العائلي ضمن النظام الأساس أو عقد التأسيس، مما يمنح القواعد المنظمة لتداول الحصص، ومعايير تعيين أفراد العائلة، وآليات التخارج قوة إلزامية أمام القضاء.',
        'إن البدء بصياغة ميثاق عائلي محكم مبكراً يقي المجموعة من النزاعات حول توزيع الأرباح أو تقييم الحصص، ويعزز ثقة البنوك والمستثمرين عند التوسع أو الطرح في السوق المالية.',
      ],
      en: [
        'Family-owned enterprises form a cornerstone of regional commerce, yet transitioning across generations introduces complex legal and operational pressures that require clear separation between ownership and executive management.',
        'Modern corporate legislation now enables family charters to be formally integrated into articles of association, giving enforceable legal weight to share-transfer restrictions, succession eligibility criteria, and structured buy-out mechanisms.',
        'Establishing an authoritative family charter early prevents costly deadlocks over dividend distribution or share valuation while strengthening institutional credibility with lenders and co-investors.',
      ],
    },
    takeaways: {
      ar: [
        'تضمين بنود الميثاق العائلي داخل عقد التأسيس لضمان الإلزامية النظامية.',
        'وضع آلية تسعير واضحة ومحايدة عند رغبة أحد الشركاء في التخارج.',
        'تشكيل لجان مراجعة ومجلس إدارة مستقل لتعزيز الجاذبية التمويلية.',
      ],
      en: [
        'Incorporate core family-charter provisions directly into the company articles for enforceability.',
        'Define an objective valuation formula for partner exit and pre-emption rights.',
        'Establish independent board oversight and audit committees to enhance bankability.',
      ],
    },
  },
  {
    id: 'international-arbitration-clauses',
    category: 'arbitration',
    categoryLabel: {
      ar: 'التحكيم التجاري',
      en: 'Commercial Arbitration',
    },
    date: {
      ar: '٠٤ فبراير ٢٠٢٥',
      en: 'Feb 04, 2025',
    },
    readTime: {
      ar: '٦ دقائق قراءة',
      en: '6 min read',
    },
    title: {
      ar: 'صياغة شرط التحكيم في العقود التجارية الدولية لتفادي بطلان الأحكام',
      en: 'Drafting Enforceable Arbitration Clauses in Cross-Border Commercial Contracts',
    },
    excerpt: {
      ar: 'أبرز الأخطاء الصياغية الشائعة في شروط التحكيم وكيفية ضبط مقر التحكيم والقانون الواجب التطبيق.',
      en: 'Avoiding pathological arbitration clauses by precisely defining the seat, governing rules, and language of proceedings.',
    },
    author: {
      ar: 'أ. سارة العبدالله',
      en: 'Sarah Al-Abdullah',
    },
    authorRole: {
      ar: 'رئيسة قسم التقاضي والتحكيم الدولي',
      en: 'Head of Litigation & International Arbitration',
    },
    image: insightArbitrationTableImg,
    imageAlt: {
      ar: 'طاولة اجتماعات تنفيذية عليها ملفات عقود ومخططات مشاريع',
      en: 'Executive conference table with legal contract folders and architectural blueprints',
    },
    paragraphs: {
      ar: [
        'كثيراً ما يُتعامل مع شرط التحكيم بوصفه بنداً روتينياً في نهاية العقد، غير أن أي غموض في صياغته قد يؤدي عند نشوء النزاع إلى تعطيل الإجراءات أو الطعن في قابلية الحكم للتنفيذ.',
        'تعتمد صحة وفعالية شرط التحكيم على أربعة عناصر أساسية: تحديد المركز أو القواعد الإجرائية بوضوح، وتعيين مقر التحكيم القانوني (Seat)، وتحديد لغة التحكيم، وبيان القانون الموضوعي الحاكم للعقد.',
        'كما يكتسب التحقق من أهلية المفوض بالتوقيع على شرط التحكيم أهمية قصوى في عقود الشركات ذات الطبيعة المختلطة أو الحكومية لتفادي الدفوع الشكلية أثناء مرحلة التنفيذ.',
      ],
      en: [
        'Arbitration clauses are frequently treated as boilerplate at the end of commercial agreements, yet imprecise drafting can paralyze proceedings or expose a hard-won arbitral award to annulment.',
        'An enforceable clause rests on four unambiguous pillars: naming the administering institution or rules, specifying the legal seat of arbitration, designating the procedural language, and identifying the substantive governing law.',
        'Equally critical is verifying signatory authority to bind a corporate or state-linked entity to arbitration—preventing jurisdictional objections at the enforcement stage.',
      ],
    },
    takeaways: {
      ar: [
        'الالتزام بالصياغة النموذجية المعتمدة لدى مراكز التحكيم المؤسسي.',
        'الفصل الواضح بين مقر التحكيم القانوني ومكان انعقاد الجلسات.',
        'التحقق المسبق من صلاحية الموقعين على الاتفاقيات لإبرام شرط التحكيم.',
      ],
      en: [
        'Anchor clauses to model wording from recognized arbitral institutions.',
        'Distinguish clearly between the legal seat and the physical venue of hearings.',
        'Confirm explicit signatory authorization to agree to arbitration in corporate resolutions.',
      ],
    },
  },
  {
    id: 'ip-protection-digital-economy',
    category: 'ip',
    categoryLabel: {
      ar: 'الملكية الفكرية',
      en: 'Intellectual Property',
    },
    date: {
      ar: '٢٢ يناير ٢٠٢٥',
      en: 'Jan 22, 2025',
    },
    readTime: {
      ar: '٤ دقائق قراءة',
      en: '4 min read',
    },
    title: {
      ar: 'حماية العلامات التجارية والأسرار الصناعية في بيئة الأعمال الرقمية',
      en: 'Protecting Trademarks and Trade Secrets in the Digital Economy',
    },
    excerpt: {
      ar: 'استراتيجيات عملية لحماية البرمجيات، الأصول الإبداعية، والبيانات التجارية الحساسة في الشركات التقنية.',
      en: 'Practical legal strategies to protect software code, brand identities, and confidential know-how in modern enterprises.',
    },
    author: {
      ar: 'أ. فيصل الدوسري',
      en: 'Faisal Al-Dosari',
    },
    authorRole: {
      ar: 'مستشار أول — الملكية الفكرية والتقنية',
      en: 'Senior Counsel — IP & Technology',
    },
    image: insightIpWorkspaceImg,
    imageAlt: {
      ar: 'مكتب قانوني حديث يضم جهاز حاسوب محمول ومصباح نحاسي ومراجع قانونية',
      en: 'Minimalist modern legal workspace with laptop, brass desk lamp, and reference volumes',
    },
    paragraphs: {
      ar: [
        'أصبحت الأصول غير الملموسة تمثل النسبة الأكبر من القيمة السوقية للشركات الحديثة، مما يجعل حماية العلامة التجارية والبرمجيات والأسرار التجارية أولوية استراتيجية لا تقل أهمية عن حماية الأصول المادية.',
        'لا يقتصر التأمين القانوني على تسجيل العلامة في الفئات الأساسية فحسب، بل يمتد إلى ضبط عقود التطوير البرمجي لضمان انتقال ملكية الكود المصدري إلى الشركة، وإبرام اتفاقيات عدم إفشاء محكمة مع الشركاء والموردين.',
        'وعند رصد أي تعدٍّ رقمي عبر المتاجر الإلكترونية أو أسماء النطاقات، تتيح الأطر التنظيمية الحالية مسارات سريعة للإزالة والتعويض متى ما كانت مستندات الملكية مسجلة وموثقة أصولاً.',
      ],
      en: [
        'Intangible assets now represent the majority of enterprise valuation, elevating trademark registration, software ownership, and trade-secret governance to board-level priorities.',
        'Effective IP protection goes beyond initial trademark filings—it requires clear IP-assignment clauses in software development contracts, strict confidentiality protocols, and clean licensing documentation.',
        'When digital infringement arises across marketplaces or domain names, properly documented registrations empower rights holders to pursue rapid takedowns and statutory remedies.',
      ],
    },
    takeaways: {
      ar: [
        'تسجيل العلامة التجارية عبر جميع الفئات المرتبطة بخطط التوسع المستقبلية.',
        'إدراج بنود نقل ملكية الملكية الفكرية في عقود الموظفين والمقاولين.',
        'توثيق الأسرار التجارية وضبط صلاحيات الوصول الرقمي إليها.',
      ],
      en: [
        'Register trademarks across both active classes and near-term expansion lines.',
        'Include explicit IP assignment clauses in employee and contractor agreements.',
        'Maintain documented confidentiality protocols to preserve trade-secret status.',
      ],
    },
  },
];
