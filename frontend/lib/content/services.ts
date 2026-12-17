import type { Locale } from "../i18n";

export const serviceSlugs = [
  "management-consulting",
  "financial-consulting",
  "accounting-services",
  "hr-consulting",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export interface ServiceDetail {
  slug: ServiceSlug;
  number: string;
  title: string;
  eyebrow: string;
  summary: string;
  lead: string;
  image: string;
  imageAlt: string;
  audience: string[];
  offerings: { title: string; text: string }[];
  outcomes: { title: string; text: string }[];
  process: { number: string; title: string; text: string }[];
}

export interface ServicesContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; lead: string; meta: string };
  ui: {
    overview: string;
    audience: string;
    offerings: string;
    outcomes: string;
    process: string;
    related: string;
    outcomesTitle: string;
    processTitle: string;
    relatedTitle: string;
    allServices: string;
    talk: string;
    service: string;
  };
  services: Record<ServiceSlug, ServiceDetail>;
  cta: { eyebrow: string; title: string; lead: string; primary: string; note: string };
}

const ctaEn = {
  eyebrow: "Start a conversation",
  title: "Which discipline does your question belong to?",
  lead: "An initial conversation is enough to establish the right scope — and whether we are the right partner.",
  primary: "Contact us",
  note: "We reply within one business day",
};

const ctaKa = {
  eyebrow: "დაიწყეთ საუბარი",
  title: "რომელ მიმართულებას ეკუთვნის თქვენი კითხვა?",
  lead: "პირველი საუბარი საკმარისია იმის დასადგენად, თუ რა მოცულობაა საჭირო — და ვართ თუ არა ჩვენ შესაბამისი პარტნიორი.",
  primary: "დაგვიკავშირდით",
  note: "ვპასუხობთ ერთ სამუშაო დღეში",
};

const ctaRu = {
  eyebrow: "Начнём разговор",
  title: "К какому направлению относится ваш вопрос?",
  lead: "Первого разговора достаточно, чтобы определить верный объём — и подходим ли мы как партнёр.",
  primary: "Связаться с нами",
  note: "Отвечаем в течение одного рабочего дня",
};

export const servicesContent: Record<Locale, ServicesContent> = {
  en: {
    meta: {
      title: "Services — OPES",
      description:
        "Management consulting, financial consulting, accounting services and HR consulting — delivered to international standards.",
    },
    hero: {
      eyebrow: "Services",
      title: "Four disciplines. One standard.",
      lead: "Management, finance, accounting and human resources — delivered as separate engagements or as one coordinated programme.",
      meta: "Advisory · Implementation",
    },
    ui: {
      overview: "Overview",
      audience: "Who it is for",
      offerings: "What we do",
      outcomes: "What you get",
      process: "How we work",
      related: "Related services",
      outcomesTitle: "What changes for the client",
      processTitle: "From diagnosis to handover",
      relatedTitle: "Other disciplines",
      allServices: "All services",
      talk: "Talk to us",
      service: "Service",
    },
    services: {
      "management-consulting": {
        slug: "management-consulting",
        number: "01",
        title: "Management Consulting",
        eyebrow: "Management consulting",
        summary:
          "Strategy, operating models and organisational design — decisions that turn ambition into a workable business.",
        lead: "We work with owners and management teams on the questions that determine the next stage of the business: where to compete, how to organise, what to stop doing, and how to make the plan survive contact with operations.",
        image: "/images/service-management.jpg",
        imageAlt: "A calm strategy room with a long table, glass wall and warm daylight",
        audience: [
          "Companies preparing for growth or restructuring",
          "Owners facing a strategic decision or succession",
          "Management teams whose structure no longer fits the strategy",
          "International groups entering or expanding in the region",
        ],
        offerings: [
          {
            title: "Strategy and business model",
            text: "Market and competitive analysis, strategic options, business-model design and a clear set of priorities.",
          },
          {
            title: "Operating model and processes",
            text: "Organisation design, process mapping, decision rights and performance routines that make the strategy executable.",
          },
          {
            title: "Transformation and change",
            text: "Sequenced transformation plans, governance, stakeholder alignment and support through implementation.",
          },
          {
            title: "Governance and ownership",
            text: "Board and management structures, succession planning and the interface between owners and executives.",
          },
        ],
        outcomes: [
          {
            title: "Clarity on where to play",
            text: "A documented strategic choice with the evidence, trade-offs and financial implications behind it.",
          },
          {
            title: "An organisation that can deliver",
            text: "Structure, processes and accountability aligned with strategy rather than with history.",
          },
          {
            title: "A plan that is implemented",
            text: "Sequenced initiatives, owners, timelines and reporting — with senior support through execution.",
          },
        ],
        process: [
          {
            number: "01",
            title: "Diagnose",
            text: "Interviews, data review and market analysis to establish the real starting point.",
          },
          {
            number: "02",
            title: "Design",
            text: "Options, trade-offs and a recommended course of action, tested with management.",
          },
          {
            number: "03",
            title: "Deliver",
            text: "Implementation support, governance and handover of tools to the internal team.",
          },
        ],
      },
      "financial-consulting": {
        slug: "financial-consulting",
        number: "02",
        title: "Financial Consulting",
        eyebrow: "Financial consulting",
        summary:
          "Planning, analysis and financial structure that make decisions defensible and growth financeable.",
        lead: "We help management understand the financial consequences of its decisions — before they are made. The work ranges from financial models and budgets to investment appraisal, restructuring and support in conversations with banks and investors.",
        image: "/images/service-financial.jpg",
        imageAlt: "Financial documents and a calculator on a warm stone desk in soft light",
        audience: [
          "Businesses planning investment or expansion",
          "Companies preparing for financing or refinancing",
          "Management teams without a full-time finance function",
          "Owners considering restructuring or a transaction",
        ],
        offerings: [
          {
            title: "Financial modelling",
            text: "Integrated models for planning, scenarios and sensitivity analysis, built for management use rather than presentation.",
          },
          {
            title: "Budgeting and management reporting",
            text: "Annual budgets, rolling forecasts and reporting packs that connect operations to financial results.",
          },
          {
            title: "Investment appraisal",
            text: "Cash-flow analysis, business cases and risk assessment for capital projects and acquisitions.",
          },
          {
            title: "Restructuring and financing",
            text: "Financial restructuring, lender negotiation support and preparation for due diligence.",
          },
        ],
        outcomes: [
          {
            title: "One financial picture",
            text: "A single integrated model and reporting language shared by management, owners and external partners.",
          },
          {
            title: "Decisions with numbers behind them",
            text: "Investment and pricing decisions supported by transparent assumptions and scenarios.",
          },
          {
            title: "Financeability",
            text: "Documentation and structure prepared to withstand bank or investor scrutiny.",
          },
        ],
        process: [
          {
            number: "01",
            title: "Understand",
            text: "Review historical performance, current commitments and management’s plans.",
          },
          {
            number: "02",
            title: "Model",
            text: "Build or rebuild the financial model around the decisions at hand.",
          },
          {
            number: "03",
            title: "Decide and monitor",
            text: "Scenario analysis, recommendation and reporting routines to track the outcome.",
          },
        ],
      },
      "accounting-services": {
        slug: "accounting-services",
        number: "03",
        title: "Accounting Services",
        eyebrow: "Accounting services",
        summary:
          "End-to-end accounting, reporting and tax support, delivered to international standards.",
        lead: "We provide an outsourced accounting function for companies that need reliable numbers, timely reporting and a partner who understands both local requirements and international expectations.",
        image: "/images/service-accounting.jpg",
        imageAlt: "A tidy desk with ledgers, a fountain pen and a brass desk lamp",
        audience: [
          "International companies operating in Georgia",
          "Growing businesses without an internal accounting team",
          "Companies preparing for audit or group reporting",
          "Management that needs monthly visibility on performance",
        ],
        offerings: [
          {
            title: "Bookkeeping and payroll",
            text: "Day-to-day bookkeeping, payroll administration and statutory filings managed by a dedicated team.",
          },
          {
            title: "Financial reporting",
            text: "Monthly management accounts, annual financial statements and reporting packages for group consolidation.",
          },
          {
            title: "Tax compliance",
            text: "Calculation, filing and documentation for corporate and employment taxes, with planning where appropriate.",
          },
          {
            title: "Accounting setup and review",
            text: "Chart of accounts, policies, internal controls and clean-up of historical records.",
          },
        ],
        outcomes: [
          {
            title: "Reliable numbers",
            text: "Accurate records and reconciliations that management can act on without re-checking.",
          },
          {
            title: "On-time compliance",
            text: "Filings and reports delivered to statutory and group deadlines.",
          },
          {
            title: "Visibility",
            text: "Monthly reporting that shows performance, cash and obligations in plain terms.",
          },
        ],
        process: [
          {
            number: "01",
            title: "Onboard",
            text: "Review current records, requirements and deadlines; agree a documented scope and calendar.",
          },
          {
            number: "02",
            title: "Operate",
            text: "A dedicated team runs bookkeeping, payroll and reporting on an agreed schedule.",
          },
          {
            number: "03",
            title: "Review",
            text: "Monthly reconciliation, management reporting and a standing review with leadership.",
          },
        ],
      },
      "hr-consulting": {
        slug: "hr-consulting",
        number: "04",
        title: "HR Consulting",
        eyebrow: "HR consulting",
        summary:
          "Organisation, talent and performance systems that make the strategy work through people.",
        lead: "We help companies design the structure, roles and incentives that allow people to perform — and support management through the changes that follow.",
        image: "/images/service-hr.jpg",
        imageAlt: "An empty modern meeting space with warm wood chairs and soft window light",
        audience: [
          "Companies reorganising after a period of growth",
          "Management teams with unclear roles or accountability",
          "Businesses building performance and reward frameworks",
          "Organisations facing recruitment or retention pressure",
        ],
        offerings: [
          {
            title: "Organisational design",
            text: "Structure, role profiles, spans and layers, decision rights and workforce planning.",
          },
          {
            title: "Talent and recruitment",
            text: "Competency frameworks, assessment, recruitment process design and support in key hires.",
          },
          {
            title: "Performance and reward",
            text: "Goal-setting, appraisal systems, salary structures and incentive design aligned with strategy.",
          },
          {
            title: "Culture and change",
            text: "Values, internal communication, manager capability and support through organisational change.",
          },
        ],
        outcomes: [
          {
            title: "Clear roles and accountability",
            text: "An organisation that matches how work actually gets done, with defined responsibilities.",
          },
          {
            title: "Performance that is managed",
            text: "Goals, reviews and incentives that connect individual work to company results.",
          },
          {
            title: "Retention of key people",
            text: "Visible career paths, fair reward and managers capable of leading teams.",
          },
        ],
        process: [
          {
            number: "01",
            title: "Assess",
            text: "Review of structure, roles, people data and management practice.",
          },
          {
            number: "02",
            title: "Design",
            text: "Target organisation, role architecture and performance frameworks.",
          },
          {
            number: "03",
            title: "Embed",
            text: "Implementation support, manager training and internal communication.",
          },
        ],
      },
    },
    cta: ctaEn,
  },

  ka: {
    meta: {
      title: "სერვისები — OPES",
      description:
        "მენეჯმენტის კონსულტაცია, ფინანსური კონსულტაცია, ბუღალტრული მომსახურება და HR კონსულტაცია — საერთაშორისო სტანდარტებით.",
    },
    hero: {
      eyebrow: "სერვისები",
      title: "ოთხი მიმართულება. ერთი სტანდარტი.",
      lead: "მენეჯმენტი, ფინანსები, ბუღალტერია და ადამიანური რესურსები — ცალკე პროექტებად ან ერთ კოორდინირებულ პროგრამად.",
      meta: "კონსულტაცია · განხორციელება",
    },
    ui: {
      overview: "მიმოხილვა",
      audience: "ვისთვისაა",
      offerings: "რას ვაკეთებთ",
      outcomes: "რას იღებთ",
      process: "როგორ ვმუშაობთ",
      related: "დაკავშირებული სერვისები",
      outcomesTitle: "რა იცვლება კლიენტისთვის",
      processTitle: "დიაგნოსტიკიდან ჩაბარებამდე",
      relatedTitle: "სხვა მიმართულებები",
      allServices: "ყველა სერვისი",
      talk: "ისაუბრეთ ჩვენთან",
      service: "სერვისი",
    },
    services: {
      "management-consulting": {
        slug: "management-consulting",
        number: "01",
        title: "მენეჯმენტის კონსულტაცია",
        eyebrow: "მენეჯმენტის კონსულტაცია",
        summary:
          "სტრატეგია, ოპერაციული მოდელები და ორგანიზაციული დიზაინი — გადაწყვეტილებები, რომლებიც ამბიციას სამუშაო ბიზნესად აქცევს.",
        lead: "ვმუშაობთ მფლობელებთან და მენეჯმენტთან იმ კითხვებზე, რომლებიც ბიზნესის შემდეგ ეტაპს განსაზღვრავს: სად ვიკონკურენციოთ, როგორ მოვაწყოთ ორგანიზაცია, რისი შეწყვეტაა საჭირო და როგორ გადავიტანოთ გეგმა ოპერაციებში.",
        image: "/images/service-management.jpg",
        imageAlt: "მშვიდი სტრატეგიული ოთახი გრძელი მაგიდით, მინის კედლით და თბილი შუქით",
        audience: [
          "კომპანიები, რომლებიც ზრდის ან რესტრუქტურიზაციისთვის ემზადებიან",
          "მფლობელები სტრატეგიული გადაწყვეტილების ან მემკვიდრეობის წინაშე",
          "მენეჯმენტი, რომლის სტრუქტურაც სტრატეგიას აღარ შეესაბამება",
          "საერთაშორისო ჯგუფები, რომლებიც რეგიონში შემოდიან ან ფართოვდებიან",
        ],
        offerings: [
          {
            title: "სტრატეგია და ბიზნეს-მოდელი",
            text: "ბაზრისა და კონკურენციის ანალიზი, სტრატეგიული ალტერნატივები, ბიზნეს-მოდელის დიზაინი და პრიორიტეტების მკაფიო ნაკრები.",
          },
          {
            title: "ოპერაციული მოდელი და პროცესები",
            text: "ორგანიზაციული დიზაინი, პროცესების რუკა, გადაწყვეტილების უფლებები და შედეგიანობის რუტინები, რომლებიც სტრატეგიას შესრულებადს ხდის.",
          },
          {
            title: "ტრანსფორმაცია და ცვლილება",
            text: "თანმიმდევრული ტრანსფორმაციის გეგმები, მმართველობა, დაინტერესებული მხარეების გაერთიანება და მხარდაჭერა განხორციელებისას.",
          },
          {
            title: "მმართველობა და საკუთრება",
            text: "საბჭოსა და მენეჯმენტის სტრუქტურები, მემკვიდრეობის დაგეგმვა და მფლობელებსა და ტოპ-მენეჯერებს შორის ურთიერთობის წესი.",
          },
        ],
        outcomes: [
          {
            title: "სიცხადე, სად ვითამაშოთ",
            text: "დოკუმენტირებული სტრატეგიული არჩევანი მტკიცებულებებით, კომპრომისებითა და ფინანსური შედეგებით.",
          },
          {
            title: "ორგანიზაცია, რომელსაც შეუძლია შეასრულოს",
            text: "სტრუქტურა, პროცესები და პასუხისმგებლობა შეთანხმებულია სტრატეგიასთან და არა ისტორიასთან.",
          },
          {
            title: "გეგმა, რომელიც ხორციელდება",
            text: "თანმიმდევრული ინიციატივები, მფლობელები, ვადები და ანგარიშგება — უფროსი სპეციალისტის მხარდაჭერით.",
          },
        ],
        process: [
          {
            number: "01",
            title: "დიაგნოსტიკა",
            text: "ინტერვიუები, მონაცემების მიმოხილვა და ბაზრის ანალიზი რეალური საწყისი წერტილის დასადგენად.",
          },
          {
            number: "02",
            title: "დიზაინი",
            text: "ალტერნატივები, კომპრომისები და რეკომენდებული მოქმედების გეგმა, შემოწმებული მენეჯმენტთან ერთად.",
          },
          {
            number: "03",
            title: "შესრულება",
            text: "მხარდაჭერა განხორციელებისას, მმართველობა და ინსტრუმენტების გადაცემა შიდა გუნდს.",
          },
        ],
      },
      "financial-consulting": {
        slug: "financial-consulting",
        number: "02",
        title: "ფინანსური კონსულტაცია",
        eyebrow: "ფინანსური კონსულტაცია",
        summary:
          "დაგეგმვა, ანალიზი და ფინანსური სტრუქტურა, რომლებიც გადაწყვეტილებებს დასაბუთებულს და ზრდას დასაფინანსებელს ხდის.",
        lead: "ვეხმარებით მენეჯმენტს გაიგოს გადაწყვეტილებების ფინანსური შედეგები — სანამ ისინი მიიღება. სამუშაო მოიცავს ფინანსურ მოდელებსა და ბიუჯეტებს, საინვესტიციო შეფასებას, რესტრუქტურიზაციას და მხარდაჭერას ბანკებთან და ინვესტორებთან საუბარში.",
        image: "/images/service-financial.jpg",
        imageAlt: "ფინანსური დოკუმენტები და კალკულატორი თბილ ქვის მაგიდაზე რბილ შუქში",
        audience: [
          "ბიზნესები, რომლებიც ინვესტიციას ან გაფართოებას გეგმავენ",
          "კომპანიები დაფინანსების ან რეფინანსირებისთვის მზადებისას",
          "მენეჯმენტი სრულ განაკვეთზე ფინანსური ფუნქციის გარეშე",
          "მფლობელები, რომლებიც რესტრუქტურიზაციას ან ტრანზაქციას განიხილავენ",
        ],
        offerings: [
          {
            title: "ფინანსური მოდელირება",
            text: "ინტეგრირებული მოდელები დაგეგმვისთვის, სცენარებისა და მგრძნობელობის ანალიზისთვის — მენეჯმენტის გამოსაყენებლად და არა პრეზენტაციისთვის.",
          },
          {
            title: "ბიუჯეტირება და მენეჯმენტის ანგარიშგება",
            text: "წლიური ბიუჯეტები, მოძრავი პროგნოზები და ანგარიშების პაკეტები, რომლებიც ოპერაციებს ფინანსურ შედეგებთან აკავშირებს.",
          },
          {
            title: "საინვესტიციო შეფასება",
            text: "ფულადი ნაკადების ანალიზი, ბიზნეს-ქეისები და რისკის შეფასება კაპიტალური პროექტებისა და შესყიდვებისთვის.",
          },
          {
            title: "რესტრუქტურიზაცია და დაფინანსება",
            text: "ფინანსური რესტრუქტურიზაცია, მხარდაჭერა კრედიტორებთან მოლაპარაკებაში და მომზადება დიუ-დილიგენსისთვის.",
          },
        ],
        outcomes: [
          {
            title: "ერთი ფინანსური სურათი",
            text: "ერთი ინტეგრირებული მოდელი და საერთო ანგარიშგების ენა მენეჯმენტისთვის, მფლობელებისა და გარე პარტნიორებისთვის.",
          },
          {
            title: "გადაწყვეტილებები ციფრებით",
            text: "საინვესტიციო და ფასწარმოქმნის გადაწყვეტილებები გამჭვირვალე დაშვებებითა და სცენარებით.",
          },
          {
            title: "დაფინანსებადობა",
            text: "დოკუმენტაცია და სტრუქტურა მომზადებული ბანკის ან ინვესტორის შემოწმებისთვის.",
          },
        ],
        process: [
          {
            number: "01",
            title: "გაგება",
            text: "ისტორიული შედეგების, მიმდინარე ვალდებულებებისა და მენეჯმენტის გეგმების მიმოხილვა.",
          },
          {
            number: "02",
            title: "მოდელირება",
            text: "ფინანსური მოდელის აწყობა ან გადაწყობა კონკრეტული გადაწყვეტილებების გარშემო.",
          },
          {
            number: "03",
            title: "გადაწყვეტილება და კონტროლი",
            text: "სცენარების ანალიზი, რეკომენდაცია და ანგარიშგების რუტინა შედეგის თვალყურის დასადევნებლად.",
          },
        ],
      },
      "accounting-services": {
        slug: "accounting-services",
        number: "03",
        title: "ბუღალტრული მომსახურება",
        eyebrow: "ბუღალტრული მომსახურება",
        summary:
          "სრული ბუღალტრია, ანგარიშგება და საგადასახადო მხარდაჭერა საერთაშორისო სტანდარტებით.",
        lead: "ვუზრუნველყოფთ აუთსორსინგულ ბუღალტრულ ფუნქციას კომპანიებისთვის, რომლებსაც სჭირდებათ სანდო ციფრები, დროული ანგარიშგება და პარტნიორი, რომელიც ერთდროულად ლოკალურ მოთხოვნებსა და საერთაშორისო მოლოდინებს იცნობს.",
        image: "/images/service-accounting.jpg",
        imageAlt: "მოწესრიგებული მაგიდა რეესტრებით, კალმით და ბრასის სანათით",
        audience: [
          "საერთაშორისო კომპანიები, რომლებიც საქართველოში მუშაობენ",
          "მზარდი ბიზნესები შიდა ბუღალტრული გუნდის გარეშე",
          "კომპანიები აუდიტის ან ჯგუფური ანგარიშგებისთვის მზადებისას",
          "მენეჯმენტი, რომელსაც ყოველთვიური ხილვადობა სჭირდება",
        ],
        offerings: [
          {
            title: "ბუღალტერია და ხელფასები",
            text: "ყოველდღიური ბუღალტერია, ხელფასების ადმინისტრირება და კანონით გათვალისწინებული წარდგენები — გამოყოფილი გუნდის მიერ.",
          },
          {
            title: "ფინანსური ანგარიშგება",
            text: "ყოველთვიური მენეჯმენტის ანგარიშები, წლიური ფინანსური ანგარიშგება და პაკეტები ჯგუფური კონსოლიდაციისთვის.",
          },
          {
            title: "საგადასახადო შესაბამისობა",
            text: "კორპორატიული და შრომითი გადასახადების გაანგარიშება, წარდგენა და დოკუმენტაცია — საჭიროებისას დაგეგმვით.",
          },
          {
            title: "ბუღალტრიის აწყობა და შემოწმება",
            text: "ანგარიშთა გეგმა, პოლიტიკები, შიდა კონტროლი და ისტორიული ჩანაწერების გასუფთავება.",
          },
        ],
        outcomes: [
          {
            title: "სანდო ციფრები",
            text: "ზუსტი ჩანაწერები და შეჯერებები, რომლებზეც მენეჯმენტს ხელახალი შემოწმების გარეშე შეუძლია დაყრდნობა.",
          },
          {
            title: "დროული შესაბამისობა",
            text: "წარდგენები და ანგარიშები კანონითა და ჯგუფური ვადებით გათვალისწინებულ დროს.",
          },
          {
            title: "ხილვადობა",
            text: "ყოველთვიური ანგარიშგება, რომელიც შედეგს, ფულად ნაკადსა და ვალდებულებებს მარტივად აჩვენებს.",
          },
        ],
        process: [
          {
            number: "01",
            title: "ჩართვა",
            text: "არსებული ჩანაწერების, მოთხოვნებისა და ვადების შემოწმება; მოცულობისა და კალენდრის შეთანხმება.",
          },
          {
            number: "02",
            title: "ოპერირება",
            text: "გამოყოფილი გუნდი აწარმოებს ბუღალტრიას, ხელფასებსა და ანგარიშგებას შეთანხმებული გრაფიკით.",
          },
          {
            number: "03",
            title: "მიმოხილვა",
            text: "ყოველთვიური შეჯერება, მენეჯმენტის ანგარიშგება და რეგულარული განხილვა ხელმძღვანელობასთან.",
          },
        ],
      },
      "hr-consulting": {
        slug: "hr-consulting",
        number: "04",
        title: "HR კონსულტაცია",
        eyebrow: "HR კონსულტაცია",
        summary:
          "ორგანიზაცია, ტალანტი და შედეგიანობის სისტემები, რომლებიც სტრატეგიას ადამიანების მეშვეობით აცოცხლებს.",
        lead: "ვეხმარებით კომპანიებს შექმნან სტრუქტურა, როლები და წახალისება, რომლებიც ადამიანს შედეგის მიღწევის საშუალებას აძლევს — და მენეჯმენტს ვუჭერთ მხარს შემდგომ ცვლილებებში.",
        image: "/images/service-hr.jpg",
        imageAlt: "ცარიელი თანამედროვე შეხვედრების სივრცე თბილი ხის სკამებითა და რბილი შუქით",
        audience: [
          "კომპანიები ზრდის შემდეგ რეორგანიზაციისას",
          "მენეჯმენტი, სადაც როლები ან პასუხისმგებლობა გაურკვეველია",
          "ბიზნესები, რომლებიც შედეგიანობისა და ჯილდოს სისტემას ქმნიან",
          "ორგანიზაციები რეკრუტინგის ან შენარჩუნების წნეხის ქვეშ",
        ],
        offerings: [
          {
            title: "ორგანიზაციული დიზაინი",
            text: "სტრუქტურა, როლების პროფილები, მართვის ნორმები და დონეები, გადაწყვეტილების უფლებები და სამუშაო ძალის დაგეგმვა.",
          },
          {
            title: "ტალანტი და რეკრუტინგი",
            text: "კომპეტენციების ჩარჩო, შეფასება, რეკრუტინგის პროცესის დიზაინი და მხარდაჭერა საკვანძო დანიშვნებში.",
          },
          {
            title: "შედეგიანობა და ჯილდო",
            text: "მიზნების დასახვა, შეფასების სისტემები, ხელფასების სტრუქტურა და წახალისების დიზაინი სტრატეგიასთან შესაბამისად.",
          },
          {
            title: "კულტურა და ცვლილება",
            text: "ღირებულებები, შიდა კომუნიკაცია, მენეჯერების უნარები და მხარდაჭერა ორგანიზაციული ცვლილებისას.",
          },
        ],
        outcomes: [
          {
            title: "მკაფიო როლები და პასუხისმგებლობა",
            text: "ორგანიზაცია, რომელიც რეალურ სამუშაო პროცესს შეესაბამება, განსაზღვრული პასუხისმგებლობებით.",
          },
          {
            title: "მართული შედეგიანობა",
            text: "მიზნები, შეფასებები და წახალისება, რომლებიც ინდივიდუალურ სამუშაოს კომპანიის შედეგთან აკავშირებს.",
          },
          {
            title: "საკვანძო ადამიანების შენარჩუნება",
            text: "ხილული კარიერული გზები, სამართლიანი ჯილდო და გუნდების მართვის უნარიანი მენეჯერები.",
          },
        ],
        process: [
          {
            number: "01",
            title: "შეფასება",
            text: "სტრუქტურის, როლების, ადამიანური მონაცემებისა და მენეჯმენტის პრაქტიკის მიმოხილვა.",
          },
          {
            number: "02",
            title: "დიზაინი",
            text: "სამიზნე ორგანიზაცია, როლების არქიტექტურა და შედეგიანობის ჩარჩოები.",
          },
          {
            number: "03",
            title: "დანერგვა",
            text: "მხარდაჭერა განხორციელებისას, მენეჯერების ტრენინგი და შიდა კომუნიკაცია.",
          },
        ],
      },
    },
    cta: ctaKa,
  },

  ru: {
    meta: {
      title: "Услуги — OPES",
      description:
        "Управленческий консалтинг, финансовый консалтинг, бухгалтерские услуги и HR-консалтинг — по международным стандартам.",
    },
    hero: {
      eyebrow: "Услуги",
      title: "Четыре направления. Один стандарт.",
      lead: "Управление, финансы, бухгалтерия и персонал — отдельными проектами или одной скоординированной программой.",
      meta: "Консалтинг · Реализация",
    },
    ui: {
      overview: "Обзор",
      audience: "Для кого",
      offerings: "Что мы делаем",
      outcomes: "Что вы получаете",
      process: "Как мы работаем",
      related: "Связанные услуги",
      outcomesTitle: "Что меняется для клиента",
      processTitle: "От диагностики до передачи",
      relatedTitle: "Другие направления",
      allServices: "Все услуги",
      talk: "Свяжитесь с нами",
      service: "Услуга",
    },
    services: {
      "management-consulting": {
        slug: "management-consulting",
        number: "01",
        title: "Управленческий консалтинг",
        eyebrow: "Управленческий консалтинг",
        summary:
          "Стратегия, операционные модели и организационный дизайн — решения, превращающие амбицию в работающий бизнес.",
        lead: "Мы работаем с владельцами и менеджментом над вопросами, определяющими следующий этап бизнеса: где конкурировать, как организоваться, от чего отказаться и как довести план до операций.",
        image: "/images/service-management.jpg",
        imageAlt: "Тихая стратегическая комната с длинным столом, стеклянной стеной и тёплым светом",
        audience: [
          "Компании, готовящиеся к росту или реструктуризации",
          "Владельцы перед стратегическим решением или передачей управления",
          "Менеджмент, чья структура больше не соответствует стратегии",
          "Международные группы, выходящие или расширяющиеся в регионе",
        ],
        offerings: [
          {
            title: "Стратегия и бизнес-модель",
            text: "Анализ рынка и конкуренции, стратегические альтернативы, дизайн бизнес-модели и ясный набор приоритетов.",
          },
          {
            title: "Операционная модель и процессы",
            text: "Организационный дизайн, карта процессов, права принятия решений и рутины эффективности, делающие стратегию исполнимой.",
          },
          {
            title: "Трансформация и изменения",
            text: "Последовательные планы трансформации, управление, согласование стейкхолдеров и поддержка при реализации.",
          },
          {
            title: "Управление и собственность",
            text: "Структуры совета и менеджмента, планирование преемственности и правила взаимодействия владельцев и руководителей.",
          },
        ],
        outcomes: [
          {
            title: "Ясность, где играть",
            text: "Документированный стратегический выбор с доказательствами, компромиссами и финансовыми последствиями.",
          },
          {
            title: "Организация, способная исполнить",
            text: "Структура, процессы и ответственность согласованы со стратегией, а не с историей.",
          },
          {
            title: "План, который реализуется",
            text: "Последовательные инициативы, ответственные, сроки и отчётность — при поддержке старшего специалиста.",
          },
        ],
        process: [
          {
            number: "01",
            title: "Диагностика",
            text: "Интервью, обзор данных и анализ рынка для определения реальной отправной точки.",
          },
          {
            number: "02",
            title: "Проектирование",
            text: "Альтернативы, компромиссы и рекомендованный план действий, проверенный с менеджментом.",
          },
          {
            number: "03",
            title: "Реализация",
            text: "Поддержка внедрения, управление и передача инструментов внутренней команде.",
          },
        ],
      },
      "financial-consulting": {
        slug: "financial-consulting",
        number: "02",
        title: "Финансовый консалтинг",
        eyebrow: "Финансовый консалтинг",
        summary:
          "Планирование, анализ и финансовая структура, которые делают решения обоснованными, а рост — финансируемым.",
        lead: "Мы помогаем менеджменту понять финансовые последствия решений — до их принятия. Работа охватывает финансовые модели и бюджеты, инвестиционную оценку, реструктуризацию и поддержку в разговорах с банками и инвесторами.",
        image: "/images/service-financial.jpg",
        imageAlt: "Финансовые документы и калькулятор на тёплом каменном столе в мягком свете",
        audience: [
          "Бизнесы, планирующие инвестиции или расширение",
          "Компании, готовящиеся к финансированию или рефинансированию",
          "Менеджмент без штатной финансовой функции",
          "Владельцы, рассматривающие реструктуризацию или сделку",
        ],
        offerings: [
          {
            title: "Финансовое моделирование",
            text: "Интегрированные модели для планирования, сценариев и анализа чувствительности — для управления, а не для презентации.",
          },
          {
            title: "Бюджетирование и управленческая отчётность",
            text: "Годовые бюджеты, скользящие прогнозы и отчётные пакеты, связывающие операции с финансовым результатом.",
          },
          {
            title: "Инвестиционная оценка",
            text: "Анализ денежных потоков, бизнес-кейсы и оценка рисков для капитальных проектов и приобретений.",
          },
          {
            title: "Реструктуризация и финансирование",
            text: "Финансовая реструктуризация, поддержка переговоров с кредиторами и подготовка к due diligence.",
          },
        ],
        outcomes: [
          {
            title: "Единая финансовая картина",
            text: "Одна интегрированная модель и общий язык отчётности для менеджмента, владельцев и внешних партнёров.",
          },
          {
            title: "Решения с цифрами",
            text: "Инвестиционные и ценовые решения, подкреплённые прозрачными допущениями и сценариями.",
          },
          {
            title: "Финансируемость",
            text: "Документация и структура, подготовленные к проверке банка или инвестора.",
          },
        ],
        process: [
          {
            number: "01",
            title: "Понимание",
            text: "Обзор исторических результатов, текущих обязательств и планов менеджмента.",
          },
          {
            number: "02",
            title: "Моделирование",
            text: "Построение или перестройка финансовой модели вокруг стоящих решений.",
          },
          {
            number: "03",
            title: "Решение и контроль",
            text: "Сценарный анализ, рекомендация и рутины отчётности для отслеживания результата.",
          },
        ],
      },
      "accounting-services": {
        slug: "accounting-services",
        number: "03",
        title: "Бухгалтерские услуги",
        eyebrow: "Бухгалтерские услуги",
        summary:
          "Полный бухгалтерский учёт, отчётность и налоговая поддержка по международным стандартам.",
        lead: "Мы обеспечиваем аутсорсинговую бухгалтерскую функцию для компаний, которым нужны надёжные цифры, своевременная отчётность и партнёр, понимающий как локальные требования, так и международные ожидания.",
        image: "/images/service-accounting.jpg",
        imageAlt: "Аккуратный стол с реестрами, перьевой ручкой и латунной лампой",
        audience: [
          "Международные компании, работающие в Грузии",
          "Растущие бизнесы без внутренней бухгалтерской команды",
          "Компании, готовящиеся к аудиту или групповой отчётности",
          "Менеджмент, которому нужна ежемесячная видимость результатов",
        ],
        offerings: [
          {
            title: "Бухгалтерия и расчёт зарплат",
            text: "Ежедневный учёт, администрирование зарплат и statutory-подачи силами выделенной команды.",
          },
          {
            title: "Финансовая отчётность",
            text: "Ежемесячная управленческая отчётность, годовая финансовая отчётность и пакеты для групповой консолидации.",
          },
          {
            title: "Налоговая соответственность",
            text: "Расчёт, подача и документация по корпоративным и трудовым налогам, при необходимости — планирование.",
          },
          {
            title: "Постановка и обзор учёта",
            text: "План счетов, политики, внутренний контроль и очистка исторических записей.",
          },
        ],
        outcomes: [
          {
            title: "Надёжные цифры",
            text: "Точные записи и сверки, на которые менеджмент может опираться без повторной проверки.",
          },
          {
            title: "Своевременное соответствие",
            text: "Подачи и отчёты в установленные законом и групповые сроки.",
          },
          {
            title: "Видимость",
            text: "Ежемесячная отчётность, показывающая результат, денежный поток и обязательства простым языком.",
          },
        ],
        process: [
          {
            number: "01",
            title: "Подключение",
            text: "Обзор текущих записей, требований и сроков; согласование объёма и календаря.",
          },
          {
            number: "02",
            title: "Операции",
            text: "Выделенная команда ведёт учёт, зарплаты и отчётность по согласованному графику.",
          },
          {
            number: "03",
            title: "Обзор",
            text: "Ежемесячная сверка, управленческая отчётность и регулярный разбор с руководством.",
          },
        ],
      },
      "hr-consulting": {
        slug: "hr-consulting",
        number: "04",
        title: "HR-консалтинг",
        eyebrow: "HR-консалтинг",
        summary:
          "Организация, талант и системы эффективности, которые заставляют стратегию работать через людей.",
        lead: "Мы помогаем компаниям проектировать структуру, роли и стимулы, позволяющие людям показывать результат, — и поддерживаем менеджмент в последующих изменениях.",
        image: "/images/service-hr.jpg",
        imageAlt: "Пустое современное пространство для встреч с тёплыми деревянными стульями и мягким светом",
        audience: [
          "Компании, реорганизующиеся после роста",
          "Менеджмент с неясными ролями или ответственностью",
          "Бизнесы, выстраивающие системы эффективности и вознаграждения",
          "Организации под давлением подбора или удержания",
        ],
        offerings: [
          {
            title: "Организационный дизайн",
            text: "Структура, профили ролей, нормы и уровни управления, права решений и планирование рабочей силы.",
          },
          {
            title: "Таланты и подбор",
            text: "Модель компетенций, оценка, дизайн процесса подбора и поддержка в ключевых назначениях.",
          },
          {
            title: "Эффективность и вознаграждение",
            text: "Постановка целей, системы оценки, структура зарплат и дизайн стимулов в соответствии со стратегией.",
          },
          {
            title: "Культура и изменения",
            text: "Ценности, внутренние коммуникации, компетенции менеджеров и поддержка организационных изменений.",
          },
        ],
        outcomes: [
          {
            title: "Ясные роли и ответственность",
            text: "Организация, соответствующая тому, как работа выполняется на самом деле, с определёнными обязанностями.",
          },
          {
            title: "Управляемая эффективность",
            text: "Цели, оценки и стимулы, связывающие индивидуальную работу с результатом компании.",
          },
          {
            title: "Удержание ключевых людей",
            text: "Видимые карьерные пути, справедливое вознаграждение и менеджеры, способные вести команды.",
          },
        ],
        process: [
          {
            number: "01",
            title: "Оценка",
            text: "Обзор структуры, ролей, данных о людях и управленческой практики.",
          },
          {
            number: "02",
            title: "Проектирование",
            text: "Целевая организация, архитектура ролей и рамки эффективности.",
          },
          {
            number: "03",
            title: "Внедрение",
            text: "Поддержка реализации, обучение менеджеров и внутренние коммуникации.",
          },
        ],
      },
    },
    cta: ctaRu,
  },
};
