import type { Platform, ProjectKind } from "@/content/types";
import type { Locale } from "./config";

const en = {
  meta: {
    title: "Yassa Fouad — Full-Stack Developer",
    titleTemplate: "%s — Yassa Fouad",
    description:
      "Yassa Fouad is a full-stack developer in Cairo building fast web apps, e-commerce, desktop tools and 3D experiences for startups, agencies and businesses across the GCC.",
  },
  nav: {
    label: "Main",
    homeLabel: "Yassa Fouad, home",
    work: "Work",
    services: "Services",
    lab: "Lab",
    about: "About",
    contact: "Contact",
    hire: "Hire me",
    switchTo: "العربية",
    switchLabel: "Read this page in Arabic",
  },
  footer: {
    label: "Footer",
    tagline: "Full-stack developer building web apps, desktop tools and 3D experiences.",
    explore: "Explore",
    caseStudies: "Case studies",
    connect: "Connect",
    email: "Email",
    built: "Built with Next.js and Tailwind CSS.",
    backToTop: "Back to top",
  },
  fab: "Chat on WhatsApp",
  hero: {
    intro: "Yassa Fouad, full-stack developer in Cairo",
    before: "I build",
    after: "that businesses run on.",
    start: "Start a project",
    seeWork: "See my work",
    portraitAlt: "Portrait of Yassa Fouad",
    featured: "Featured projects",
  },
  proofLabel: "Highlights",
  work: {
    title: "Selected work",
    intro:
      "A desktop app running in a real shop, three Arabic and English products for clinics and cafés, a storefront with Stripe checkout, and two 3D products built from scratch.",
    readCaseStudy: (title: string) => `Read the ${title} case study`,
    builtWith: "Built with",
    screenshot: (title: string) => `${title} screenshot`,
  },
  client: {
    title: "Client work",
    intro:
      "Work delivered for paying clients: bilingual campaign pages for Saudi travel agencies, and a browser game for an Upwork client.",
    for: "For",
    readCaseStudy: "Read the case study",
    play: (title: string) => `Play ${title}`,
    visitLive: "Visit a live page",
    review: (date: string) => `Client review on Upwork, ${date}`,
    travelImages: [
      { alt: "Saudi Travel Guide landing page", title: "Saudi Travel Guide" },
      { alt: "Discover Makkah landing page", title: "Discover Makkah" },
    ],
  },
  services: {
    title: "What I can build for you",
    intro: "Pick who you are and see where I can help first.",
    tablist: "Who is this for",
    tabs: { clients: "For clients", companies: "For companies", partners: "For partners" },
  },
  process: {
    title: "How a project runs",
    intro: "Clear steps, a live preview link from week one, and no surprises at the end.",
    label: "How we work together",
  },
  lab: {
    title: "Lab",
    intro: "Experiments in 3D, editorial design and interfaces. Where I try things before clients need them.",
    open: (title: string) => `Open ${title}`,
    play: (title: string) => `Play ${title}`,
  },
  about: {
    title: "About",
    lead: "I'm Yassa, a full-stack developer from Cairo. I like owning a product end to end: the database, the API, the interface and the last bit of polish.",
    body: "I've shipped campaign pages for travel brands in Saudi Arabia, an offline POS that runs a real phone shop, and 3D experiences that run smoothly in the browser. I work in React, Next.js, Node.js and TypeScript, and reach for Electron, Supabase, Stripe or Three.js when the job needs them.",
    teaching:
      "Teaching is how I got good at explaining decisions. I've taught web development and led technical teams in student communities since 2022.",
    community: "Community & teaching",
  },
  reviews: {
    title: "What clients say on Upwork",
    intro: "Reviews from clients I've shipped work for, in their own words.",
    rated: (n: number) => `Rated ${n} out of 5`,
    count: (n: number) => `${n} reviews`,
    record: "Upwork record",
    jobSuccess: (n: number) => `${n}% Job Success`,
    jobs: (n: number) => `${n} jobs on Upwork`,
    profile: "See my Upwork profile",
    quotesNote: "",
  },
  contact: {
    title: "Let's build something.",
    intro: "Send me a short message with these three things and we'll take it from there.",
    briefLabel: "What to send me",
    brief: ["What you're building", "Who it's for", "When you need it"],
    based: "Based in Cairo (GMT+2), working with clients in any time zone.",
    whatsapp: "Message me on WhatsApp",
    email: "Email me",
    upworkLead: "Prefer to work through Upwork?",
    upworkLink: "Hire me on Upwork",
  },
  caseStudy: {
    allWork: "All work",
    client: "Client",
    role: "Role",
    year: "Year",
    platform: "Platform",
    viewLive: "View live",
    tryDemo: "Try the demo",
    openDemo: "Open the live demo",
    watchTitle: "See it running",
    watchNote:
      "A 34-second walkthrough recorded in the app with sample data: a sale by name and IMEI, devices, repairs, reports and dark mode.",
    problem: "The problem",
    built: "What I built",
    highlights: "Highlights",
    builtWith: "Built with",
    nextProject: "Next project",
    nextLabel: (title: string) => `Next project: ${title}`,
    screenshotN: (title: string, n: number) => `${title} screenshot ${n}`,
  },
  notFound: {
    title: "Page not found",
    body: "This address doesn't match any page. The project may have moved, or the link has a typo.",
    home: "Back to the homepage",
  },
  platforms: { Web: "Web", Desktop: "Desktop", Mobile: "Mobile", "3D": "3D", Game: "Game" } as Record<Platform, string>,
  kinds: { "case-study": "Case study", client: "Client work", lab: "Lab" } as Record<ProjectKind, string>,
  anonClient: "Saudi travel agency",
  months: null as null | Record<string, string>,
};

export type Dictionary = typeof en;

const ar: Dictionary = {
  meta: {
    title: "يسى فؤاد — مطوّر Full-Stack",
    titleTemplate: "%s — يسى فؤاد",
    description:
      "يسى فؤاد مطوّر Full-Stack في القاهرة، يبني تطبيقات ويب سريعة ومتاجر إلكترونية وأنظمة سطح مكتب وتجارب ثلاثية الأبعاد للشركات الناشئة والوكالات والأعمال في الخليج.",
  },
  nav: {
    label: "القائمة الرئيسية",
    homeLabel: "يسى فؤاد، الصفحة الرئيسية",
    work: "أعمالي",
    services: "الخدمات",
    lab: "المختبر",
    about: "عنّي",
    contact: "تواصل",
    hire: "اعمل معي",
    switchTo: "English",
    switchLabel: "اقرأ هذه الصفحة بالإنجليزية",
  },
  footer: {
    label: "روابط الموقع",
    tagline: "مطوّر Full-Stack يبني تطبيقات ويب وأنظمة سطح مكتب وتجارب ثلاثية الأبعاد.",
    explore: "تصفّح",
    caseStudies: "دراسات الحالة",
    connect: "تواصل",
    email: "البريد الإلكتروني",
    built: "مبني بـ Next.js وTailwind CSS.",
    backToTop: "إلى الأعلى",
  },
  fab: "تواصل عبر واتساب",
  hero: {
    intro: "يسى فؤاد، مطوّر Full-Stack في القاهرة",
    before: "أبني",
    after: "تعتمد عليها الأعمال.",
    start: "ابدأ مشروعك",
    seeWork: "شاهد أعمالي",
    portraitAlt: "صورة شخصية ليسى فؤاد",
    featured: "مشاريع مختارة",
  },
  proofLabel: "أبرز الأرقام",
  work: {
    title: "أعمال مختارة",
    intro:
      "نظام سطح مكتب يعمل في متجر حقيقي، وثلاثة منتجات بالعربية والإنجليزية للعيادات والمقاهي، ومتجر إلكتروني بدفع عبر Stripe، ومشروعان ثلاثيا الأبعاد مبنيّان من الصفر.",
    readCaseStudy: (title: string) => `اقرأ دراسة حالة ${title}`,
    builtWith: "التقنيات",
    screenshot: (title: string) => `لقطة شاشة من ${title}`,
  },
  client: {
    title: "أعمال للعملاء",
    intro: "مشاريع سلّمتها لعملاء: صفحات حملات بلغتين لوكالات سفر سعودية، ولعبة متصفح لعميل على Upwork.",
    for: "لصالح",
    readCaseStudy: "اقرأ دراسة الحالة",
    play: (title: string) => `العب ${title}`,
    visitLive: "زُر صفحة حيّة",
    review: (date: string) => `تقييم العميل على Upwork، ${date}`,
    travelImages: [
      { alt: "صفحة دليل السفر السعودي", title: "دليل السفر السعودي" },
      { alt: "صفحة اكتشف مكة", title: "اكتشف مكة" },
    ],
  },
  services: {
    title: "ماذا أستطيع أن أبني لك",
    intro: "اختر من أنت، وشاهد أين أستطيع أن أساعدك أولًا.",
    tablist: "لمن هذه الخدمات",
    tabs: { clients: "للعملاء", companies: "للشركات", partners: "للشركاء" },
  },
  process: {
    title: "كيف يسير المشروع",
    intro: "خطوات واضحة، ورابط معاينة حيّ من الأسبوع الأول، ولا مفاجآت في النهاية.",
    label: "كيف نعمل معًا",
  },
  lab: {
    title: "المختبر",
    intro: "تجارب في الثلاثي الأبعاد والتصميم التحريري والواجهات. هنا أجرّب الأفكار قبل أن يحتاجها العملاء.",
    open: (title: string) => `افتح ${title}`,
    play: (title: string) => `العب ${title}`,
  },
  about: {
    title: "عنّي",
    lead: "أنا يسى، مطوّر Full-Stack من القاهرة. أحب أن أتولّى المنتج من أوله لآخره: قاعدة البيانات، والـ API، والواجهة، واللمسات الأخيرة.",
    body: "سلّمت صفحات حملات لعلامات سفر في السعودية، ونظام نقاط بيع يعمل دون إنترنت في محل هواتف حقيقي، وتجارب ثلاثية الأبعاد تعمل بسلاسة في المتصفح. أعمل بـ React وNext.js وNode.js وTypeScript، وأستخدم Electron أو Supabase أو Stripe أو Three.js حين يحتاجها المشروع.",
    teaching:
      "التدريس علّمني كيف أشرح قراراتي بوضوح. أدرّس تطوير الويب وأقود فرقًا تقنية في مجتمعات طلابية منذ 2022.",
    community: "المجتمع والتدريس",
  },
  reviews: {
    title: "ماذا يقول العملاء على Upwork",
    intro: "تقييمات من عملاء سلّمت لهم مشاريع، بكلماتهم كما كتبوها.",
    rated: (n: number) => `التقييم ${n} من 5`,
    count: (n: number) => `${n} تقييمًا`,
    record: "سجلّي على Upwork",
    jobSuccess: (n: number) => `نسبة نجاح ${n}%`,
    jobs: (n: number) => `${n} مشروعًا على Upwork`,
    profile: "شاهد ملفي على Upwork",
    quotesNote: "التقييمات منقولة بالإنجليزية كما كتبها العملاء.",
  },
  contact: {
    title: "لنبنِ شيئًا معًا.",
    intro: "أرسل لي رسالة قصيرة فيها هذه الأمور الثلاثة، ونبدأ من هناك.",
    briefLabel: "ماذا ترسل لي",
    brief: ["ماذا تريد أن تبني", "لمن هو", "متى تحتاجه"],
    based: "مقيم في القاهرة (GMT+2)، وأعمل مع عملاء في أي منطقة زمنية.",
    whatsapp: "راسلني على واتساب",
    email: "راسلني بالبريد",
    upworkLead: "تفضّل العمل عبر Upwork؟",
    upworkLink: "وظّفني على Upwork",
  },
  caseStudy: {
    allWork: "كل الأعمال",
    client: "العميل",
    role: "الدور",
    year: "السنة",
    platform: "المنصة",
    viewLive: "شاهد النسخة الحيّة",
    tryDemo: "جرّب النسخة التجريبية",
    openDemo: "افتح النسخة التجريبية",
    watchTitle: "شاهد البرنامج وهو يعمل",
    watchNote:
      "جولة مدتها 34 ثانية مسجّلة من داخل البرنامج ببيانات تجريبية: بيع بالاسم ورقم IMEI، والأجهزة، والصيانة، والتقارير، والوضع الداكن.",
    problem: "المشكلة",
    built: "ماذا بنيت",
    highlights: "أبرز ما فيه",
    builtWith: "التقنيات",
    nextProject: "المشروع التالي",
    nextLabel: (title: string) => `المشروع التالي: ${title}`,
    screenshotN: (title: string, n: number) => `لقطة شاشة ${n} من ${title}`,
  },
  notFound: {
    title: "الصفحة غير موجودة",
    body: "هذا العنوان لا يطابق أي صفحة. ربما نُقل المشروع، أو في الرابط خطأ.",
    home: "العودة إلى الصفحة الرئيسية",
  },
  platforms: { Web: "ويب", Desktop: "سطح المكتب", Mobile: "موبايل", "3D": "ثلاثي الأبعاد", Game: "لعبة" },
  kinds: { "case-study": "دراسة حالة", client: "عمل لعميل", lab: "المختبر" },
  anonClient: "وكالة سفر سعودية",
  months: {
    Jan: "يناير",
    Feb: "فبراير",
    Mar: "مارس",
    Apr: "أبريل",
    May: "مايو",
    Jun: "يونيو",
    Jul: "يوليو",
    Aug: "أغسطس",
    Sep: "سبتمبر",
    Oct: "أكتوبر",
    Nov: "نوفمبر",
    Dec: "ديسمبر",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** "Sep 2025" → "سبتمبر 2025" in Arabic; unchanged in English. */
export function formatMonth(locale: Locale, date: string): string {
  const months = dictionaries[locale].months;
  if (!months) return date;
  const [m, y] = date.split(" ");
  return months[m] ? `${months[m]} ${y}` : date;
}
