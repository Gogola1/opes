import type { Locale } from "./i18n";

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  tags: string[];
  href: string;
}

export interface TeamMember {
  initials: string;
  name: string;
  role: string;
  bio: string;
  linkedin: string;
}

export interface InsightItem {
  kind: "article" | "news";
  kindLabel: string;
  date: string;
  title: string;
  href: string;
}

export interface HomeContent {
  meta: { title: string; description: string };
  nav: { label: string; href: string }[];
  ui: {
    book: string;
    contact: string;
    menu: string;
    close: string;
    language: string;
    skip: string;
    home: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    caption: string;
    languages: string;
    imageAlt: string;
  };
  capabilities: string[];
  about: {
    index: string;
    label: string;
    title: string;
    body: string[];
    link: string;
  };
  band: { quote: string; source: string; imageAlt: string };
  services: {
    index: string;
    label: string;
    title: string;
    lead: string;
    items: ServiceItem[];
  };
  why: {
    index: string;
    label: string;
    title: string;
    lead: string;
    items: { title: string; text: string }[];
  };
  team: {
    index: string;
    label: string;
    title: string;
    lead: string;
    link: string;
    members: TeamMember[];
  };
  insights: {
    index: string;
    label: string;
    title: string;
    all: string;
    featured: {
      kindLabel: string;
      date: string;
      title: string;
      excerpt: string;
      read: string;
      imageAlt: string;
      href: string;
    };
    items: InsightItem[];
  };
  engagement: {
    index: string;
    label: string;
    title: string;
    lead: string;
    primary: string;
    note: string;
    labels: { email: string; phone: string; office: string };
    email: string;
    phone: string;
    phoneHref: string;
    location: string;
  };
  footer: {
    tagline: string;
    short: string;
    columns: { title: string; links: { label: string; href: string }[] }[];
    rights: string;
    privacy: string;
    terms: string;
    social: { label: string; href: string }[];
  };
}

const EMAIL = "opesconsulting.info@gmail.com";
const PHONE = "+995 544 14 43 44";
const PHONE_HREF = "tel:+995544144344";
const LINKEDIN = "https://www.linkedin.com";
const FACEBOOK = "https://www.facebook.com";

export const homeContent: Record<Locale, HomeContent> = {
  en: {
    meta: {
      title: "OPES — International Business Consulting",
      description:
        "OPES is an international consulting firm advising businesses on management, finance, accounting and human resources.",
    },
    nav: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Blog", href: "/blog" },
      { label: "News", href: "/news" },
    ],
    ui: {
      book: "Book a consultation",
      contact: "Contact",
      menu: "Open menu",
      close: "Close menu",
      language: "Language",
      skip: "Skip to content",
      home: "OPES — home",
    },
    hero: {
      eyebrow: "International business consulting",
      title: "Strategy that turns into steady growth.",
      lead: "OPES is an international consulting firm. We help businesses make clearer decisions and grow sustainably across management, finance, accounting and human resources.",
      primary: "Contact us",
      secondary: "Explore our services",
      caption: "Tbilisi · International practice",
      languages: "KA / EN / RU",
      imageAlt:
        "A quiet executive boardroom with a limestone table, walnut panelling and morning light",
    },
    capabilities: [
      "Management Consulting",
      "Financial Consulting",
      "Accounting Services",
      "HR Consulting",
    ],
    about: {
      index: "01",
      label: "About OPES",
      title: "We turn complex decisions into clarity — and clarity into growth.",
      body: [
        "OPES brings management consultants, finance professionals, accountants and HR specialists into one team. We work alongside our clients — from shaping strategy to refining everyday processes.",
        "Our approach is calm, structured and evidence-based: we ask precise questions, analyse the facts and stay accountable for implementation, not just advice.",
      ],
      link: "More about OPES",
    },
    band: {
      quote: "Clarity begins with the right question.",
      source: "OPES — Our approach",
      imageAlt: "A stone corridor in warm afternoon light",
    },
    services: {
      index: "02",
      label: "Services",
      title: "Four disciplines. One goal — your result.",
      lead: "A single partner for the decisions that shape performance.",
      items: [
        {
          number: "01",
          title: "Management Consulting",
          summary:
            "Business strategy, operational management, organisational development and process optimisation — decisions that lead growth.",
          tags: ["Strategy", "Operations", "Organisation"],
          href: "/services/management-consulting",
        },
        {
          number: "02",
          title: "Financial Consulting",
          summary:
            "Planning, analysis and budgeting that reduce financial risk and make investment decisions defensible.",
          tags: ["Planning", "Analysis", "Budgeting"],
          href: "/services/financial-consulting",
        },
        {
          number: "03",
          title: "Accounting Services",
          summary:
            "End-to-end accounting support, financial reporting and tax consulting, delivered to international standards.",
          tags: ["Accounting", "Reporting", "Tax"],
          href: "/services/accounting-services",
        },
        {
          number: "04",
          title: "HR Consulting",
          summary:
            "HR strategy, recruitment advisory, organisational design and performance management — people who grow the business.",
          tags: ["Strategy", "Recruitment", "Performance"],
          href: "/services/hr-consulting",
        },
      ],
    },
    why: {
      index: "03",
      label: "Why OPES",
      title: "We don’t sell advice. We share responsibility for the result.",
      lead: "Every project starts with the facts, moves into a clear plan and ends with measurable progress in practice.",
      items: [
        {
          title: "International standards",
          text: "We apply international practice and standards, grounded in a close understanding of the local market.",
        },
        {
          title: "Evidence, not assumptions",
          text: "Every recommendation is built on analysis — market data, financial models and operational reality.",
        },
        {
          title: "Long-term partnership",
          text: "We stay with you beyond the decision itself, supporting implementation until results are visible.",
        },
        {
          title: "Confidentiality by default",
          text: "Strict confidentiality and professional ethics at every stage of the engagement.",
        },
      ],
    },
    team: {
      index: "04",
      label: "Team",
      title: "People who stand beside you.",
      lead: "Experienced professionals in management, finance and human resources.",
      link: "Meet the full team",
      members: [
        {
          initials: "NB",
          name: "Nino Beridze",
          role: "Managing Partner",
          bio: "Corporate strategy, transformation and business-model design.",
          linkedin: LINKEDIN,
        },
        {
          initials: "GK",
          name: "Giorgi Kapanadze",
          role: "Head of Financial Advisory",
          bio: "Financial modelling, investment appraisal and restructuring.",
          linkedin: LINKEDIN,
        },
        {
          initials: "AT",
          name: "Ana Tsiklauri",
          role: "HR Advisory Lead",
          bio: "Organisational design, talent management and corporate culture.",
          linkedin: LINKEDIN,
        },
      ],
    },
    insights: {
      index: "05",
      label: "Insights",
      title: "Analysis that supports decisions.",
      all: "All publications",
      featured: {
        kindLabel: "Analysis",
        date: "2026-11-12",
        title: "How we assess a business’s readiness to grow",
        excerpt:
          "Growth rarely begins with new markets. It begins with clarity inside the organisation — in processes, numbers and people.",
        read: "Read the article",
        imageAlt: "A sculptural stone staircase with a brass handrail",
        href: "/blog/readiness-to-grow",
      },
      items: [
        {
          kind: "news",
          kindLabel: "News",
          date: "2026-11-04",
          title: "Open talk: quarterly business dialogue — registration is open",
          href: "/news/quarterly-business-dialogue",
        },
        {
          kind: "article",
          kindLabel: "Article",
          date: "2026-10-28",
          title: "Tax planning for mid-sized businesses: where to start",
          href: "/blog/tax-planning-mid-sized-businesses",
        },
        {
          kind: "article",
          kindLabel: "Article",
          date: "2026-10-15",
          title: "HR analytics: turning people data into team performance",
          href: "/blog/hr-analytics-team-performance",
        },
      ],
    },
    engagement: {
      index: "06",
      label: "Start a conversation",
      title: "Every decision begins with a conversation.",
      lead: "Book a consultation or write to us — we reply within one business day.",
      primary: "Contact us",
      note: "Confidentiality guaranteed",
      labels: { email: "Email", phone: "Phone", office: "Office" },
      email: EMAIL,
      phone: PHONE,
      phoneHref: PHONE_HREF,
      location: "Tbilisi, Georgia",
    },
    footer: {
      tagline: "International standards. Local insight.",
      short: "International business consulting firm.",
      columns: [
        {
          title: "Company",
          links: [
            { label: "About", href: "/about" },
            { label: "Team", href: "/team" },
            { label: "Blog", href: "/blog" },
          ],
        },
        {
          title: "Services",
          links: [
            { label: "Management Consulting", href: "/services/management-consulting" },
            { label: "Financial Consulting", href: "/services/financial-consulting" },
            { label: "Accounting Services", href: "/services/accounting-services" },
            { label: "HR Consulting", href: "/services/hr-consulting" },
          ],
        },
        {
          title: "Contact",
          links: [
            { label: EMAIL, href: `mailto:${EMAIL}` },
            { label: PHONE, href: PHONE_HREF },
            { label: "Tbilisi, Georgia", href: "/contact" },
          ],
        },
      ],
      rights: "© 2026 OPES. All rights reserved.",
      privacy: "Privacy policy",
      terms: "Terms of service",
      social: [
        { label: "LinkedIn", href: LINKEDIN },
        { label: "Facebook", href: FACEBOOK },
      ],
    },
  },

  ka: {
    meta: {
      title: "OPES — საერთაშორისო ბიზნეს კონსულტაცია",
      description:
        "OPES საერთაშორისო საკონსულტაციო კომპანიაა. ჩვენ ბიზნესს ვეხმარებით მენეჯმენტის, ფინანსების, ბუღალტრული აღრიცხვისა და ადამიანური რესურსების მიმართულებით.",
    },
    nav: [
      { label: "ჩვენ შესახებ", href: "/about" },
      { label: "სერვისები", href: "/services" },
      { label: "ბლოგი", href: "/blog" },
      { label: "სიახლეები", href: "/news" },
    ],
    ui: {
      book: "კონსულტაციის დაჯავშნა",
      contact: "კონტაქტი",
      menu: "მენიუს გახსნა",
      close: "მენიუს დახურვა",
      language: "ენა",
      skip: "გადასვლა კონტენტზე",
      home: "OPES — მთავარი",
    },
    hero: {
      eyebrow: "საერთაშორისო ბიზნეს კონსულტაცია",
      title: "სტრატეგია, რომელიც სტაბილურ ზრდად იქცევა.",
      lead: "OPES საერთაშორისო საკონსულტაციო კომპანიაა. ჩვენ ბიზნესს ვეხმარებით უფრო მკაფიო გადაწყვეტილებების მიღებასა და მდგრად ზრდაში — მენეჯმენტის, ფინანსების, ბუღალტრული აღრიცხვისა და ადამიანური რესურსების მიმართულებით.",
      primary: "დაგვიკავშირდით",
      secondary: "სერვისების გაცნობა",
      caption: "თბილისი · საერთაშორისო პრაქტიკა",
      languages: "KA / EN / RU",
      imageAlt:
        "მშვიდი ხელმძღვანელების სხდომათა დარბაზი კირქვის მაგიდით, კაკლის პანელებითა და დილის შუქით",
    },
    capabilities: [
      "მენეჯმენტის კონსულტაცია",
      "ფინანსური კონსულტაცია",
      "ბუღალტრული მომსახურება",
      "HR კონსულტაცია",
    ],
    about: {
      index: "01",
      label: "ჩვენ შესახებ",
      title: "რთულ გადაწყვეტილებებს სიცხადედ ვაქცევთ — სიცხადეს კი ზრდად.",
      body: [
        "OPES ერთ გუნდში აერთიანებს მენეჯმენტის კონსულტანტებს, ფინანსისტებს, ბუღალტრებსა და HR სპეციალისტებს. ჩვენ კლიენტის გვერდით ვმუშაობთ — სტრატეგიის ჩამოყალიბებიდან ყოველდღიური პროცესების დახვეწამდე.",
        "ჩვენი მიდგომა მშვიდი, სტრუქტურირებული და მტკიცებულებებზე დაფუძნებულია: ვსვამთ ზუსტ კითხვებს, ვაანალიზებთ ფაქტებს და პასუხისმგებლობას ვიღებთ არა მხოლოდ რჩევაზე, არამედ მის განხორციელებაზე.",
      ],
      link: "მეტი OPES-ის შესახებ",
    },
    band: {
      quote: "სიცხადე იწყება სწორი კითხვით.",
      source: "OPES — ჩვენი მიდგომა",
      imageAlt: "ქვის დერეფანი თბილ შუადღის შუქში",
    },
    services: {
      index: "02",
      label: "სერვისები",
      title: "ოთხი მიმართულება. ერთი მიზანი — თქვენი შედეგი.",
      lead: "ერთი პარტნიორი გადაწყვეტილებებისთვის, რომლებიც შედეგს განსაზღვრავს.",
      items: [
        {
          number: "01",
          title: "მენეჯმენტის კონსულტაცია",
          summary:
            "ბიზნეს სტრატეგია, ოპერაციული მართვა, ორგანიზაციული განვითარება და პროცესების ოპტიმიზაცია — გადაწყვეტილებები, რომლებიც ზრდას უძღვის.",
          tags: ["სტრატეგია", "ოპერაციები", "ორგანიზაცია"],
          href: "/services/management-consulting",
        },
        {
          number: "02",
          title: "ფინანსური კონსულტაცია",
          summary:
            "დაგეგმვა, ანალიზი და ბიუჯეტირება, რომელიც ფინანსურ რისკებს ამცირებს და საინვესტიციო გადაწყვეტილებებს ასაბუთებს.",
          tags: ["დაგეგმვა", "ანალიზი", "ბიუჯეტი"],
          href: "/services/financial-consulting",
        },
        {
          number: "03",
          title: "ბუღალტრული მომსახურება",
          summary:
            "სრული ბუღალტრული მხარდაჭერა, ფინანსური ანგარიშგება და საგადასახადო კონსულტაცია საერთაშორისო სტანდარტებით.",
          tags: ["აღრიცხვა", "ანგარიშგება", "გადასახადები"],
          href: "/services/accounting-services",
        },
        {
          number: "04",
          title: "HR კონსულტაცია",
          summary:
            "HR სტრატეგია, რეკრუტინგის რჩევა, ორგანიზაციული დიზაინი და შედეგიანობის მართვა — ადამიანები, რომლებიც ბიზნესს ზრდიან.",
          tags: ["სტრატეგია", "რეკრუტინგი", "შედეგიანობა"],
          href: "/services/hr-consulting",
        },
      ],
    },
    why: {
      index: "03",
      label: "რატომ OPES",
      title: "რჩევას არ ვყიდით. პასუხისმგებლობას ვიზიარებთ შედეგზე.",
      lead: "ყველა პროექტი იწყება ფაქტების გააზრებით, შემდეგ გადადის მკაფიო გეგმაში და სრულდება პრაქტიკაში გაზომვადი შედეგით.",
      items: [
        {
          title: "საერთაშორისო სტანდარტები",
          text: "ვმუშაობთ საერთაშორისო პრაქტიკის შესაბამისად, ლოკალური ბაზრის ღრმა ცოდნით.",
        },
        {
          title: "მტკიცებულება, არა ვარაუდი",
          text: "ყოველი რეკომენდაცია აგებულია ანალიზზე: საბაზრო მონაცემები, ფინანსური მოდელები, ოპერაციული რეალობა.",
        },
        {
          title: "გრძელვადიანი პარტნიორობა",
          text: "გვერდით ვრჩებით გადაწყვეტილების შემდეგაც — ვუჭერთ მხარს განხორციელებას, სანამ შედეგი ხილული გახდება.",
        },
        {
          title: "კონფიდენციალურობა",
          text: "მკაცრი კონფიდენციალურობა და პროფესიული ეთიკა თანამშრომლობის ყოველ ეტაპზე.",
        },
      ],
    },
    team: {
      index: "04",
      label: "გუნდი",
      title: "ადამიანები, რომლებიც თქვენს გვერდით დგანან.",
      lead: "გამოცდილი პროფესიონალები მენეჯმენტის, ფინანსებისა და ადამიანური რესურსების სფეროში.",
      link: "სრული გუნდის ნახვა",
      members: [
        {
          initials: "ნბ",
          name: "ნინო ბერიძე",
          role: "მმართველი პარტნიორი",
          bio: "კორპორატიული სტრატეგია, ტრანსფორმაცია და ბიზნეს-მოდელის დიზაინი.",
          linkedin: LINKEDIN,
        },
        {
          initials: "გკ",
          name: "გიორგი კაპანაძე",
          role: "ფინანსური მიმართულების ხელმძღვანელი",
          bio: "ფინანსური მოდელირება, ინვესტიციების შეფასება და რესტრუქტურიზაცია.",
          linkedin: LINKEDIN,
        },
        {
          initials: "ან",
          name: "ანა წიკლაური",
          role: "HR კონსულტაციის ლიდერი",
          bio: "ორგანიზაციული დიზაინი, ტალანტების მართვა და კორპორატიული კულტურა.",
          linkedin: LINKEDIN,
        },
      ],
    },
    insights: {
      index: "05",
      label: "ბლოგი და სიახლეები",
      title: "ანალიზი, რომელიც გადაწყვეტილებებს ეხმარება.",
      all: "ყველა პუბლიკაცია",
      featured: {
        kindLabel: "ანალიზი",
        date: "2026-11-12",
        title: "როგორ ვაფასებთ ბიზნესის მზაობას ზრდისთვის",
        excerpt:
          "ზრდა იშვიათად იწყება ახალი ბაზრებით. ის იწყება ორგანიზაციის შიგნით სიცხადით — პროცესებში, ციფრებში და ადამიანებში.",
        read: "სტატიის კითხვა",
        imageAlt: "ქვის კიბე ბრასის მოაჯირით",
        href: "/blog/readiness-to-grow",
      },
      items: [
        {
          kind: "news",
          kindLabel: "სიახლე",
          date: "2026-11-04",
          title: "Open talk: ყოველკვარტალური ბიზნეს-დიალოგი — რეგისტრაცია ღიაა",
          href: "/news/quarterly-business-dialogue",
        },
        {
          kind: "article",
          kindLabel: "სტატია",
          date: "2026-10-28",
          title: "საგადასახადო დაგეგმვა საშუალო ბიზნესისთვის: საიდან დავიწყოთ",
          href: "/blog/tax-planning-mid-sized-businesses",
        },
        {
          kind: "article",
          kindLabel: "სტატია",
          date: "2026-10-15",
          title: "HR ანალიტიკა: როგორ გადავაქციოთ მონაცემები გუნდის შედეგად",
          href: "/blog/hr-analytics-team-performance",
        },
      ],
    },
    engagement: {
      index: "06",
      label: "დაიწყეთ საუბარი",
      title: "ყოველი გადაწყვეტილება საუბრით იწყება.",
      lead: "დაჯავშნეთ კონსულტაცია ან მოგვწერეთ — ვპასუხობთ ერთ სამუშაო დღეში.",
      primary: "დაგვიკავშირდით",
      note: "კონფიდენციალურობა გარანტირებულია",
      labels: { email: "ელფოსტა", phone: "ტელეფონი", office: "ოფისი" },
      email: EMAIL,
      phone: PHONE,
      phoneHref: PHONE_HREF,
      location: "თბილისი, საქართველო",
    },
    footer: {
      tagline: "საერთაშორისო სტანდარტები. ლოკალური ცოდნა.",
      short: "საერთაშორისო ბიზნეს კონსულტაცია.",
      columns: [
        {
          title: "კომპანია",
          links: [
            { label: "ჩვენ შესახებ", href: "/about" },
            { label: "გუნდი", href: "/team" },
            { label: "ბლოგი", href: "/blog" },
          ],
        },
        {
          title: "სერვისები",
          links: [
            { label: "მენეჯმენტის კონსულტაცია", href: "/services/management-consulting" },
            { label: "ფინანსური კონსულტაცია", href: "/services/financial-consulting" },
            { label: "ბუღალტრული მომსახურება", href: "/services/accounting-services" },
            { label: "HR კონსულტაცია", href: "/services/hr-consulting" },
          ],
        },
        {
          title: "კონტაქტი",
          links: [
            { label: EMAIL, href: `mailto:${EMAIL}` },
            { label: PHONE, href: PHONE_HREF },
            { label: "თბილისი, საქართველო", href: "/contact" },
          ],
        },
      ],
      rights: "© 2026 OPES. ყველა უფლება დაცულია.",
      privacy: "კონფიდენციალურობის პოლიტიკა",
      terms: "წესები და პირობები",
      social: [
        { label: "LinkedIn", href: LINKEDIN },
        { label: "Facebook", href: FACEBOOK },
      ],
    },
  },

  ru: {
    meta: {
      title: "OPES — международный бизнес-консалтинг",
      description:
        "OPES — международная консалтинговая компания. Помогаем бизнесу в управлении, финансах, бухгалтерии и работе с персоналом.",
    },
    nav: [
      { label: "О нас", href: "/about" },
      { label: "Услуги", href: "/services" },
      { label: "Блог", href: "/blog" },
      { label: "Новости", href: "/news" },
    ],
    ui: {
      book: "Записаться на консультацию",
      contact: "Контакты",
      menu: "Открыть меню",
      close: "Закрыть меню",
      language: "Язык",
      skip: "Перейти к содержанию",
      home: "OPES — главная",
    },
    hero: {
      eyebrow: "Международный бизнес-консалтинг",
      title: "Стратегия, которая превращается в устойчивый рост.",
      lead: "OPES — международная консалтинговая компания. Мы помогаем бизнесу принимать более ясные решения и расти устойчиво — в управлении, финансах, бухгалтерии и работе с персоналом.",
      primary: "Связаться с нами",
      secondary: "Наши услуги",
      caption: "Тбилиси · Международная практика",
      languages: "KA / EN / RU",
      imageAlt:
        "Тихий зал заседаний с известняковым столом, ореховыми панелями и утренним светом",
    },
    capabilities: [
      "Управленческий консалтинг",
      "Финансовый консалтинг",
      "Бухгалтерские услуги",
      "HR-консалтинг",
    ],
    about: {
      index: "01",
      label: "О компании",
      title: "Превращаем сложные решения в ясность — а ясность в рост.",
      body: [
        "OPES объединяет консультантов по управлению, финансистов, бухгалтеров и HR-специалистов в одной команде. Мы работаем рядом с клиентом — от формирования стратегии до совершенствования ежедневных процессов.",
        "Наш подход спокойный, структурный и основанный на фактах: мы задаём точные вопросы, анализируем данные и отвечаем не только за совет, но и за его внедрение.",
      ],
      link: "Подробнее об OPES",
    },
    band: {
      quote: "Ясность начинается с правильного вопроса.",
      source: "OPES — наш подход",
      imageAlt: "Каменный коридор в тёплом послеполуденном свете",
    },
    services: {
      index: "02",
      label: "Услуги",
      title: "Четыре направления. Одна цель — ваш результат.",
      lead: "Один партнёр для решений, которые определяют результат.",
      items: [
        {
          number: "01",
          title: "Управленческий консалтинг",
          summary:
            "Бизнес-стратегия, операционное управление, развитие организации и оптимизация процессов — решения, которые ведут к росту.",
          tags: ["Стратегия", "Операции", "Организация"],
          href: "/services/management-consulting",
        },
        {
          number: "02",
          title: "Финансовый консалтинг",
          summary:
            "Планирование, анализ и бюджетирование, которые снижают финансовые риски и обосновывают инвестиционные решения.",
          tags: ["Планирование", "Анализ", "Бюджет"],
          href: "/services/financial-consulting",
        },
        {
          number: "03",
          title: "Бухгалтерские услуги",
          summary:
            "Полная бухгалтерская поддержка, финансовая отчётность и налоговый консалтинг по международным стандартам.",
          tags: ["Учёт", "Отчётность", "Налоги"],
          href: "/services/accounting-services",
        },
        {
          number: "04",
          title: "HR-консалтинг",
          summary:
            "HR-стратегия, консультирование по подбору, организационный дизайн и управление эффективностью — люди, которые развивают бизнес.",
          tags: ["Стратегия", "Подбор", "Эффективность"],
          href: "/services/hr-consulting",
        },
      ],
    },
    why: {
      index: "03",
      label: "Почему OPES",
      title: "Мы не продаём советы. Мы разделяем ответственность за результат.",
      lead: "Каждый проект начинается с фактов, переходит в ясный план и завершается измеримым результатом на практике.",
      items: [
        {
          title: "Международные стандарты",
          text: "Работаем в соответствии с международной практикой, опираясь на глубокое знание локального рынка.",
        },
        {
          title: "Доказательства, а не предположения",
          text: "Каждая рекомендация основана на анализе: рыночные данные, финансовые модели, операционная реальность.",
        },
        {
          title: "Долгосрочное партнёрство",
          text: "Остаёмся рядом и после принятия решения — поддерживаем внедрение, пока результат не станет очевидным.",
        },
        {
          title: "Конфиденциальность",
          text: "Строгая конфиденциальность и профессиональная этика на каждом этапе сотрудничества.",
        },
      ],
    },
    team: {
      index: "04",
      label: "Команда",
      title: "Люди, которые стоят рядом с вами.",
      lead: "Опытные профессионалы в области управления, финансов и работы с персоналом.",
      link: "Вся команда",
      members: [
        {
          initials: "НБ",
          name: "Нино Беридзе",
          role: "Управляющий партнёр",
          bio: "Корпоративная стратегия, трансформация и дизайн бизнес-модели.",
          linkedin: LINKEDIN,
        },
        {
          initials: "ГК",
          name: "Гиоргий Капанадзе",
          role: "Руководитель финансового направления",
          bio: "Финансовое моделирование, оценка инвестиций и реструктуризация.",
          linkedin: LINKEDIN,
        },
        {
          initials: "АЦ",
          name: "Анна Циклаури",
          role: "Лидер HR-консалтинга",
          bio: "Организационный дизайн, управление талантами и корпоративная культура.",
          linkedin: LINKEDIN,
        },
      ],
    },
    insights: {
      index: "05",
      label: "Блог и новости",
      title: "Аналитика, которая помогает решениям.",
      all: "Все публикации",
      featured: {
        kindLabel: "Анализ",
        date: "2026-11-12",
        title: "Как мы оцениваем готовность бизнеса к росту",
        excerpt:
          "Рост редко начинается с новых рынков. Он начинается с ясности внутри организации — в процессах, цифрах и людях.",
        read: "Читать статью",
        imageAlt: "Каменная лестница с латунными перилами",
        href: "/blog/readiness-to-grow",
      },
      items: [
        {
          kind: "news",
          kindLabel: "Новость",
          date: "2026-11-04",
          title: "Open talk: ежеквартальный бизнес-диалог — регистрация открыта",
          href: "/news/quarterly-business-dialogue",
        },
        {
          kind: "article",
          kindLabel: "Статья",
          date: "2026-10-28",
          title: "Налоговое планирование для среднего бизнеса: с чего начать",
          href: "/blog/tax-planning-mid-sized-businesses",
        },
        {
          kind: "article",
          kindLabel: "Статья",
          date: "2026-10-15",
          title: "HR-аналитика: как превратить данные в результат команды",
          href: "/blog/hr-analytics-team-performance",
        },
      ],
    },
    engagement: {
      index: "06",
      label: "Начнём разговор",
      title: "Каждое решение начинается с разговора.",
      lead: "Запишитесь на консультацию или напишите нам — отвечаем в течение одного рабочего дня.",
      primary: "Связаться с нами",
      note: "Конфиденциальность гарантирована",
      labels: { email: "Эл. почта", phone: "Телефон", office: "Офис" },
      email: EMAIL,
      phone: PHONE,
      phoneHref: PHONE_HREF,
      location: "Тбилиси, Грузия",
    },
    footer: {
      tagline: "Международные стандарты. Локальная экспертиза.",
      short: "Международный бизнес-консалтинг.",
      columns: [
        {
          title: "Компания",
          links: [
            { label: "О нас", href: "/about" },
            { label: "Команда", href: "/team" },
            { label: "Блог", href: "/blog" },
          ],
        },
        {
          title: "Услуги",
          links: [
            { label: "Управленческий консалтинг", href: "/services/management-consulting" },
            { label: "Финансовый консалтинг", href: "/services/financial-consulting" },
            { label: "Бухгалтерские услуги", href: "/services/accounting-services" },
            { label: "HR-консалтинг", href: "/services/hr-consulting" },
          ],
        },
        {
          title: "Контакты",
          links: [
            { label: EMAIL, href: `mailto:${EMAIL}` },
            { label: PHONE, href: PHONE_HREF },
            { label: "Тбилиси, Грузия", href: "/contact" },
          ],
        },
      ],
      rights: "© 2026 OPES. Все права защищены.",
      privacy: "Политика конфиденциальности",
      terms: "Условия использования",
      social: [
        { label: "LinkedIn", href: LINKEDIN },
        { label: "Facebook", href: FACEBOOK },
      ],
    },
  },
};
