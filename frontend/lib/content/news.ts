import type { Locale } from "../i18n";

const YOUTUBE = "https://www.youtube.com";

export const newsTypes = [
  "announcement",
  "industry",
  "interview",
  "event",
  "video",
] as const;

export type NewsType = (typeof newsTypes)[number];

export interface NewsItem {
  slug: string;
  type: NewsType;
  typeLabel: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  video?: { duration: string; href: string };
}

export interface NewsContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; lead: string; meta: string };
  ui: {
    all: string;
    types: Record<NewsType, string>;
    filterLabel: string;
    featured: string;
    latest: string;
    noResults: string;
    watch: string;
  };
  featuredSlug: string;
  items: NewsItem[];
  media: { label: string; title: string; lead: string };
  cta: { eyebrow: string; title: string; lead: string; primary: string; note: string };
}

const ctaEn = {
  eyebrow: "Start a conversation",
  title: "Would you like to join the next conversation?",
  lead: "Our roundtables and open talks are small by design. Write to us and we will include you in the next invitation.",
  primary: "Contact us",
  note: "Confidentiality guaranteed",
};

const ctaKa = {
  eyebrow: "დაიწყეთ საუბარი",
  title: "გსურთ შემდეგ საუბარს შეუერთდეთ?",
  lead: "ჩვენი მრგვალი მაგიდები და ღია საუბრები განზრახ მცირეა. მოგვწერეთ და შემდეგ მოწვევაში ჩაგრთავთ.",
  primary: "დაგვიკავშირდით",
  note: "კონფიდენციალურობა გარანტირებულია",
};

const ctaRu = {
  eyebrow: "Начнём разговор",
  title: "Хотите присоединиться к следующему разговору?",
  lead: "Наши круглые столы и открытые встречи намеренно небольшие. Напишите нам, и мы включим вас в следующее приглашение.",
  primary: "Связаться с нами",
  note: "Конфиденциальность гарантирована",
};

export const newsContent: Record<Locale, NewsContent> = {
  en: {
    meta: {
      title: "News and media — OPES",
      description:
        "Announcements, industry perspective, interviews and events from the OPES team.",
    },
    hero: {
      eyebrow: "News and media",
      title: "News and media.",
      lead: "Announcements, industry perspective and conversations from the OPES team.",
      meta: "OPES · Newsroom",
    },
    ui: {
      all: "All",
      types: {
        announcement: "Announcements",
        industry: "Industry",
        interview: "Interviews",
        event: "Events",
        video: "Video",
      },
      filterLabel: "Filter news by type",
      featured: "Featured",
      latest: "All updates",
      noResults: "No updates in this category yet.",
      watch: "Watch on YouTube",
    },
    featuredSlug: "quarterly-business-dialogue",
    items: [
      {
        slug: "quarterly-business-dialogue",
        type: "announcement",
        typeLabel: "Announcement",
        date: "2026-11-04",
        title: "Open talk: quarterly business dialogue — registration is open",
        excerpt:
          "A closed-door session for owners and finance leaders on planning the next year in an uncertain market. Places are limited to twelve companies.",
        image: "/images/hero-boardroom.jpg",
        imageAlt: "A boardroom with a long table, warm wood and soft daylight",
      },
      {
        slug: "reporting-expectations",
        type: "industry",
        typeLabel: "Industry",
        date: "2026-10-22",
        title: "What new reporting expectations mean for mid-sized companies",
        excerpt:
          "Changes in reporting practice are rarely only technical. We look at what they ask of management, systems and internal discipline.",
        image: "/images/service-accounting.jpg",
        imageAlt: "A tidy desk with ledgers, a fountain pen and a brass desk lamp",
      },
      {
        slug: "succession-interview",
        type: "interview",
        typeLabel: "Interview",
        date: "2026-10-09",
        title: "Nino Beridze on succession: the plan starts earlier than owners think",
        excerpt:
          "An interview on preparing a business — and a family — for a change of leadership, and the signals that the work should have started sooner.",
        image: "/images/service-management.jpg",
        imageAlt: "A calm strategy room with a long table and warm daylight",
      },
      {
        slug: "growth-financing-roundtable",
        type: "event",
        typeLabel: "Event",
        date: "2026-09-26",
        title: "Roundtable: financing growth without overleveraging",
        excerpt:
          "A working session with lenders and finance leaders on structuring growth capital in a higher-rate environment.",
        image: "/images/service-financial.jpg",
        imageAlt: "Financial documents and a calculator on a warm stone desk",
      },
      {
        slug: "finance-function-video",
        type: "video",
        typeLabel: "Video",
        date: "2026-09-12",
        title: "In conversation: building a finance function that management actually uses",
        excerpt:
          "Giorgi Kapanadze on why so many finance teams report backwards, and what changes when reporting is designed around decisions.",
        image: "/images/band-corridor.jpg",
        imageAlt: "A quiet stone corridor with warm light and brass details",
        video: { duration: "12:40", href: YOUTUBE },
      },
      {
        slug: "accounting-practice-expands",
        type: "announcement",
        typeLabel: "Announcement",
        date: "2026-08-30",
        title: "OPES expands its accounting practice",
        excerpt:
          "The accounting team grows with two senior specialists, strengthening monthly reporting and group consolidation support for international clients.",
        image: "/images/about-studio.jpg",
        imageAlt: "A quiet meeting room with warm wood, glass and afternoon light",
      },
    ],
    media: {
      label: "Media",
      title: "Conversations, not sound bites.",
      lead: "Short interviews with our partners on the questions clients bring most often. Full videos are published on our YouTube channel.",
    },
    cta: ctaEn,
  },

  ka: {
    meta: {
      title: "სიახლეები და მედია — OPES",
      description:
        "განცხადებები, ინდუსტრიული პერსპექტივა, ინტერვიუები და ღონისძიებები OPES-ის გუნდისგან.",
    },
    hero: {
      eyebrow: "სიახლეები და მედია",
      title: "სიახლეები და მედია.",
      lead: "განცხადებები, ინდუსტრიული პერსპექტივა და საუბრები OPES-ის გუნდისგან.",
      meta: "OPES · სიახლეები",
    },
    ui: {
      all: "ყველა",
      types: {
        announcement: "განცხადებები",
        industry: "ინდუსტრია",
        interview: "ინტერვიუები",
        event: "ღონისძიებები",
        video: "ვიდეო",
      },
      filterLabel: "სიახლეების ფილტრი ტიპის მიხედვით",
      featured: "გამორჩეული",
      latest: "ყველა განახლება",
      noResults: "ამ კატეგორიაში განახლებები ჯერ არ არის.",
      watch: "უყურეთ YouTube-ზე",
    },
    featuredSlug: "quarterly-business-dialogue",
    items: [
      {
        slug: "quarterly-business-dialogue",
        type: "announcement",
        typeLabel: "განცხადება",
        date: "2026-11-04",
        title: "Open talk: ყოველკვარტალური ბიზნეს-დიალოგი — რეგისტრაცია ღიაა",
        excerpt:
          "დახურული შეხვედრა მფლობელებისა და ფინანსური ხელმძღვანელებისთვის — მომდევნო წლის დაგეგმვა გაურკვეველ ბაზარზე. ადგილები შეზღუდულია თორმეტი კომპანიით.",
        image: "/images/hero-boardroom.jpg",
        imageAlt: "სხდომების ოთახი გრძელი მაგიდით, თბილი ხითა და რბილი შუქით",
      },
      {
        slug: "reporting-expectations",
        type: "industry",
        typeLabel: "ინდუსტრია",
        date: "2026-10-22",
        title: "რას ნიშნავს ანგარიშგების ახალი მოლოდინები საშუალო ბიზნესისთვის",
        excerpt:
          "ანგარიშგების პრაქტიკის ცვლილებები იშვიათად მხოლოდ ტექნიკურია. ვუყურებთ, რას მოითხოვს ისინი მენეჯმენტისგან, სისტემებისა და შიდა დისციპლინისგან.",
        image: "/images/service-accounting.jpg",
        imageAlt: "მოწესრიგებული მაგიდა რეესტრებით, კალმით და ბრასის სანათით",
      },
      {
        slug: "succession-interview",
        type: "interview",
        typeLabel: "ინტერვიუ",
        date: "2026-10-09",
        title: "ნინო ბერიძე მემკვიდრეობაზე: გეგმა უფრო ადრე იწყება, ვიდრე მფლობელები ფიქრობენ",
        excerpt:
          "ინტერვიუ იმაზე, როგორ მოვამზადოთ ბიზნესი — და ოჯახი — ხელმძღვანელობის ცვლილებისთვის, და რა სიგნალები მიუთითებს, რომ მუშაობა უფრო ადრე უნდა დაწყებულიყო.",
        image: "/images/service-management.jpg",
        imageAlt: "მშვიდი სტრატეგიული ოთახი გრძელი მაგიდითა და თბილი შუქით",
      },
      {
        slug: "growth-financing-roundtable",
        type: "event",
        typeLabel: "ღონისძიება",
        date: "2026-09-26",
        title: "მრგვალი მაგიდა: ზრდის დაფინანსება გადაჭარბებული ვალის გარეშე",
        excerpt:
          "სამუშაო შეხვედრა კრედიტორებთან და ფინანსურ ხელმძღვანელებთან — ზრდის კაპიტალის სტრუქტურირება მაღალი განაკვეთების გარემოში.",
        image: "/images/service-financial.jpg",
        imageAlt: "ფინანსური დოკუმენტები და კალკულატორი თბილ ქვის მაგიდაზე",
      },
      {
        slug: "finance-function-video",
        type: "video",
        typeLabel: "ვიდეო",
        date: "2026-09-12",
        title: "საუბარში: როგორ ავაშენოთ ფინანსური ფუნქცია, რომელსაც მენეჯმენტი რეალურად იყენებს",
        excerpt:
          "გიორგი კაპანაძე იმაზე, რატომ ანგარიშობს ბევრი ფინანსური გუნდი უკან და რა იცვლება, როცა ანგარიშგება გადაწყვეტილებების გარშემო იგება.",
        image: "/images/band-corridor.jpg",
        imageAlt: "მშვიდი ქვის დერეფანი თბილი შუქითა და ბრასის დეტალებით",
        video: { duration: "12:40", href: YOUTUBE },
      },
      {
        slug: "accounting-practice-expands",
        type: "announcement",
        typeLabel: "განცხადება",
        date: "2026-08-30",
        title: "OPES აფართოებს ბუღალტრულ პრაქტიკას",
        excerpt:
          "ბუღალტრული გუნდი ორი უფროსი სპეციალისტით იზრდება, რაც აძლიერებს ყოველთვიურ ანგარიშგებასა და ჯგუფური კონსოლიდაციის მხარდაჭერას საერთაშორისო კლიენტებისთვის.",
        image: "/images/about-studio.jpg",
        imageAlt: "მშვიდი შეხვედრების ოთახი თბილი ხის, მინის და დღის შუქით",
      },
    ],
    media: {
      label: "მედია",
      title: "საუბრები და არა მოკლე ციტატები.",
      lead: "მოკლე ინტერვიუები ჩვენს პარტნიორებთან კითხვებზე, რომლებსაც კლიენტები ყველაზე ხშირად სვამენ. სრული ვიდეოები ქვეყნდება ჩვენს YouTube არხზე.",
    },
    cta: ctaKa,
  },

  ru: {
    meta: {
      title: "Новости и медиа — OPES",
      description:
        "Объявления, отраслевая перспектива, интервью и события от команды OPES.",
    },
    hero: {
      eyebrow: "Новости и медиа",
      title: "Новости и медиа.",
      lead: "Объявления, отраслевая перспектива и разговоры от команды OPES.",
      meta: "OPES · Пресс-центр",
    },
    ui: {
      all: "Все",
      types: {
        announcement: "Объявления",
        industry: "Индустрия",
        interview: "Интервью",
        event: "События",
        video: "Видео",
      },
      filterLabel: "Фильтр новостей по типу",
      featured: "Избранное",
      latest: "Все обновления",
      noResults: "В этой категории пока нет обновлений.",
      watch: "Смотреть на YouTube",
    },
    featuredSlug: "quarterly-business-dialogue",
    items: [
      {
        slug: "quarterly-business-dialogue",
        type: "announcement",
        typeLabel: "Объявление",
        date: "2026-11-04",
        title: "Open talk: ежеквартальный бизнес-диалог — регистрация открыта",
        excerpt:
          "Закрытая встреча владельцев и финансовых руководителей о планировании следующего года на неопределённом рынке. Места ограничены двенадцатью компаниями.",
        image: "/images/hero-boardroom.jpg",
        imageAlt: "Переговорная с длинным столом, тёплым деревом и мягким светом",
      },
      {
        slug: "reporting-expectations",
        type: "industry",
        typeLabel: "Индустрия",
        date: "2026-10-22",
        title: "Что новые ожидания к отчётности означают для среднего бизнеса",
        excerpt:
          "Изменения в практике отчётности редко бывают только техническими. Мы смотрим, что они требуют от менеджмента, систем и внутренней дисциплины.",
        image: "/images/service-accounting.jpg",
        imageAlt: "Аккуратный стол с реестрами, перьевой ручкой и латунной лампой",
      },
      {
        slug: "succession-interview",
        type: "interview",
        typeLabel: "Интервью",
        date: "2026-10-09",
        title: "Нино Беридзе о преемственности: план начинается раньше, чем думают владельцы",
        excerpt:
          "Интервью о том, как подготовить бизнес — и семью — к смене руководства, и о сигналах, что работу стоило начать раньше.",
        image: "/images/service-management.jpg",
        imageAlt: "Тихая стратегическая комната с длинным столом и тёплым светом",
      },
      {
        slug: "growth-financing-roundtable",
        type: "event",
        typeLabel: "Событие",
        date: "2026-09-26",
        title: "Круглый стол: финансирование роста без чрезмерного долга",
        excerpt:
          "Рабочая встреча с кредиторами и финансовыми руководителями о структурировании капитала роста в среде высоких ставок.",
        image: "/images/service-financial.jpg",
        imageAlt: "Финансовые документы и калькулятор на тёплом каменном столе",
      },
      {
        slug: "finance-function-video",
        type: "video",
        typeLabel: "Видео",
        date: "2026-09-12",
        title: "В разговоре: как построить финансовую функцию, которой менеджмент реально пользуется",
        excerpt:
          "Гиорги Капанадзе о том, почему многие финансовые команды отчитываются назад, и что меняется, когда отчётность строится вокруг решений.",
        image: "/images/band-corridor.jpg",
        imageAlt: "Тихий каменный коридор с тёплым светом и латунными деталями",
        video: { duration: "12:40", href: YOUTUBE },
      },
      {
        slug: "accounting-practice-expands",
        type: "announcement",
        typeLabel: "Объявление",
        date: "2026-08-30",
        title: "OPES расширяет бухгалтерскую практику",
        excerpt:
          "Бухгалтерская команда пополняется двумя старшими специалистами, усиливая ежемесячную отчётность и поддержку групповой консолидации для международных клиентов.",
        image: "/images/about-studio.jpg",
        imageAlt: "Тихая переговорная с тёплым деревом, стеклом и дневным светом",
      },
    ],
    media: {
      label: "Медиа",
      title: "Разговоры, а не короткие цитаты.",
      lead: "Короткие интервью с нашими партнёрами о вопросах, которые клиенты задают чаще всего. Полные видео публикуются на нашем YouTube-канале.",
    },
    cta: ctaRu,
  },
};
