import type { Locale } from "../i18n";

const LINKEDIN = "https://www.linkedin.com";

export interface TeamPageContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; lead: string; meta: string };
  intro: { title: string; paragraphs: string[] };
  members: {
    initials: string;
    name: string;
    role: string;
    bio: string;
    expertise: string[];
    linkedin: string;
  }[];
  principles: {
    index: string;
    label: string;
    title: string;
    lead: string;
    items: { title: string; text: string }[];
  };
  quote: { text: string; source: string; imageAlt: string };
  cta: { eyebrow: string; title: string; lead: string; primary: string; note: string };
}

export const teamPage: Record<Locale, TeamPageContent> = {
  en: {
    meta: {
      title: "Our team — OPES",
      description:
        "Meet the senior practitioners behind OPES: management, finance and human resources advisors who take responsibility for the result.",
    },
    hero: {
      eyebrow: "Our team",
      title: "People who stand beside you.",
      lead: "OPES is led by senior practitioners in management, finance and human resources. Clients work directly with the people who take responsibility for the result.",
      meta: "Senior-led · Cross-disciplinary",
    },
    intro: {
      title: "A compact team, deliberately.",
      paragraphs: [
        "We keep the team small and senior. The person you meet at the first conversation is the person who leads the work — not a name introduced during the pitch and replaced after signature.",
        "When an engagement requires several disciplines, we assemble a focused team around a single partner. You always know who is accountable, who is working on what, and how to reach them.",
      ],
    },
    members: [
      {
        initials: "NB",
        name: "Nino Beridze",
        role: "Managing Partner",
        bio: "Nino leads strategy and transformation engagements, with a focus on business-model design and the operating decisions that follow. She works with owners and management teams through growth, restructuring and succession.",
        expertise: [
          "Corporate strategy",
          "Business-model design",
          "Transformation",
          "Governance",
        ],
        linkedin: LINKEDIN,
      },
      {
        initials: "GK",
        name: "Giorgi Kapanadze",
        role: "Head of Financial Advisory",
        bio: "Giorgi leads financial advisory work — modelling, investment appraisal, budgeting and restructuring. He turns financial questions into models that management can actually use in decision-making.",
        expertise: [
          "Financial modelling",
          "Investment appraisal",
          "Budgeting",
          "Restructuring",
        ],
        linkedin: LINKEDIN,
      },
      {
        initials: "AT",
        name: "Ana Tsiklauri",
        role: "HR Advisory Lead",
        bio: "Ana leads the people side of our work: organisational design, talent management, performance frameworks and corporate culture. She helps companies align structure and incentives with the strategy they have chosen.",
        expertise: [
          "Organisational design",
          "Talent management",
          "Performance",
          "Culture",
        ],
        linkedin: LINKEDIN,
      },
    ],
    principles: {
      index: "02",
      label: "How we work together",
      title: "A small team with a clear line of responsibility.",
      lead: "No layers, no handovers between departments. The structure is simple by design.",
      items: [
        {
          title: "Senior involvement",
          text: "The partner who takes the brief stays on the work from diagnosis to handover.",
        },
        {
          title: "One point of accountability",
          text: "A single partner owns the result; specialists are assembled around the question, not the other way round.",
        },
        {
          title: "Capability transfer",
          text: "We aim to leave the client stronger than we found it — with the tools and judgement to continue without us.",
        },
      ],
    },
    quote: {
      text: "Our work is measured by what remains in place after we leave.",
      source: "OPES — working principle",
      imageAlt: "A quiet stone corridor with warm light and brass details",
    },
    cta: {
      eyebrow: "Start a conversation",
      title: "Speak directly with a partner.",
      lead: "The first meeting is with the person who would lead your engagement.",
      primary: "Contact us",
      note: "Confidentiality guaranteed",
    },
  },

  ka: {
    meta: {
      title: "ჩვენი გუნდი — OPES",
      description:
        "გაიცანით OPES-ის უფროსი სპეციალისტები: მენეჯმენტის, ფინანსებისა და ადამიანური რესურსების მრჩევლები, რომლებიც შედეგზე პასუხისმგებლობას იღებენ.",
    },
    hero: {
      eyebrow: "ჩვენი გუნდი",
      title: "ადამიანები, რომლებიც თქვენ გვერდით დგანან.",
      lead: "OPES-ს უძღვებიან უფროსი პრაქტიკოსები მენეჯმენტში, ფინანსებსა და ადამიანურ რესურსებში. კლიენტები უშუალოდ მუშაობენ მათთან, ვინც შედეგზე პასუხისმგებლობას იღებს.",
      meta: "უფროსი სპეციალისტები · მულტიდისციპლინური",
    },
    intro: {
      title: "კომპაქტური გუნდი — განზრახ.",
      paragraphs: [
        "გუნდს პატარად და უფროს სპეციალისტებზე დაყრდნობილად ვინახავთ. ის, ვინც პირველ საუბარზე გხვდებათ, სწორედ ის უძღვება სამუშაოს — და არა სახელი, რომელიც პრეზენტაციაზე გაგაცნეს და ხელშეკრულების შემდეგ შეიცვალა.",
        "როცა პროექტი რამდენიმე მიმართულებას მოითხოვს, ერთი პარტნიორის გარშემო ვაყალიბებთ ფოკუსირებულ გუნდს. ყოველთვის იცით, ვინ არის პასუხისმგებელი, რაზე მუშაობს ვინ და როგორ დაუკავშირდეთ.",
      ],
    },
    members: [
      {
        initials: "ნბ",
        name: "ნინო ბერიძე",
        role: "მმართველი პარტნიორი",
        bio: "ნინო უძღვება სტრატეგიისა და ტრანსფორმაციის პროექტებს, ფოკუსით ბიზნეს-მოდელის დიზაინსა და მის შემდგომ ოპერაციულ გადაწყვეტილებებზე. მუშაობს მფლობელებთან და მენეჯმენტთან ზრდის, რესტრუქტურიზაციისა და მემკვიდრეობის გადაცემის პერიოდში.",
        expertise: ["კორპორატიული სტრატეგია", "ბიზნეს-მოდელი", "ტრანსფორმაცია", "მმართველობა"],
        linkedin: LINKEDIN,
      },
      {
        initials: "გკ",
        name: "გიორგი კაპანაძე",
        role: "ფინანსური მრჩეველის ხელმძღვანელი",
        bio: "გიორგი უძღვება ფინანსურ საკონსულტაციო მიმართულებას — მოდელირება, საინვესტიციო შეფასება, ბიუჯეტირება და რესტრუქტურიზაცია. ფინანსურ კითხვებს გარდაქმნის მოდელებად, რომლებსაც მენეჯმენტი გადაწყვეტილების მიღებისას რეალურად იყენებს.",
        expertise: ["ფინანსური მოდელირება", "საინვესტიციო შეფასება", "ბიუჯეტირება", "რესტრუქტურიზაცია"],
        linkedin: LINKEDIN,
      },
      {
        initials: "ან",
        name: "ანა წიკლაური",
        role: "HR მრჩეველის ხელმძღვანელი",
        bio: "ანა უძღვება ჩვენი სამუშაოს ადამიანურ ნაწილს: ორგანიზაციული დიზაინი, ტალანტის მართვა, შედეგიანობის ჩარჩოები და კორპორატიული კულტურა. ეხმარება კომპანიებს სტრუქტურისა და წახალისების შეთანხმებაში არჩეულ სტრატეგიასთან.",
        expertise: ["ორგანიზაციული დიზაინი", "ტალანტის მართვა", "შედეგიანობა", "კულტურა"],
        linkedin: LINKEDIN,
      },
    ],
    principles: {
      index: "02",
      label: "როგორ ვმუშაობთ ერთად",
      title: "პატარა გუნდი პასუხისმგებლობის მკაფიო ხაზით.",
      lead: "დონეების და დეპარტამენტებს შორის გადაცემის გარეშე. სტრუქტურა განზრახ მარტივია.",
      items: [
        {
          title: "უფროსი სპეციალისტის ჩართულობა",
          text: "პარტნიორი, რომელიც ბრიფს იღებს, პროექტზე რჩება დიაგნოსტიკიდან ჩაბარებამდე.",
        },
        {
          title: "პასუხისმგებლობის ერთი წერტილი",
          text: "შედეგზე პასუხისმგებელია ერთი პარტნიორი; სპეციალისტები კითხვის გარშემო იკრიბებიან და არა პირიქით.",
        },
        {
          title: "შესაძლებლობების გადაცემა",
          text: "მიზანია, კლიენტი დატოვოს უფრო ძლიერი, ვიდრე დახვდა — ინსტრუმენტებითა და გადაწყვეტილების უნარით, რომ ჩვენ გარეშეც გააგრძელოს.",
        },
      ],
    },
    quote: {
      text: "ჩვენი სამუშაო იზომება იმით, რაც ჩვენი წასვლის შემდეგ რჩება.",
      source: "OPES — სამუშაო პრინციპი",
      imageAlt: "მშვიდი ქვის დერეფანი თბილი შუქითა და ბრასის დეტალებით",
    },
    cta: {
      eyebrow: "დაიწყეთ საუბარი",
      title: "ისაუბრეთ უშუალოდ პარტნიორთან.",
      lead: "პირველი შეხვედრა იმ ადამიანთანაა, ვინც თქვენს პროექტს გაუძღვებოდა.",
      primary: "დაგვიკავშირდით",
      note: "კონფიდენციალურობა გარანტირებულია",
    },
  },

  ru: {
    meta: {
      title: "Команда — OPES",
      description:
        "Познакомьтесь со старшими специалистами OPES: советники по управлению, финансам и управлению персоналом, которые отвечают за результат.",
    },
    hero: {
      eyebrow: "Наша команда",
      title: "Люди, которые стоят рядом с вами.",
      lead: "OPES ведут старшие практики в управлении, финансах и управлении персоналом. Клиенты работают напрямую с теми, кто берёт ответственность за результат.",
      meta: "Старшие специалисты · Междисциплинарность",
    },
    intro: {
      title: "Компактная команда — намеренно.",
      paragraphs: [
        "Мы держим команду небольшой и старшей по уровню. Тот, с кем вы встречаетесь на первом разговоре, ведёт работу — а не имя, представленное на презентации и заменённое после подписания.",
        "Когда проект требует нескольких дисциплин, мы собираем сфокусированную команду вокруг одного партнёра. Вы всегда знаете, кто отвечает, кто чем занят и как с ними связаться.",
      ],
    },
    members: [
      {
        initials: "НБ",
        name: "Нино Беридзе",
        role: "Управляющий партнёр",
        bio: "Нино ведёт проекты по стратегии и трансформации, с фокусом на дизайн бизнес-модели и следующие за ним операционные решения. Работает с владельцами и менеджментом в периоды роста, реструктуризации и передачи управления.",
        expertise: [
          "Корпоративная стратегия",
          "Бизнес-модель",
          "Трансформация",
          "Управление",
        ],
        linkedin: LINKEDIN,
      },
      {
        initials: "ГК",
        name: "Гиорги Капанадзе",
        role: "Руководитель финансового консалтинга",
        bio: "Гиорги ведёт финансовое направление — моделирование, инвестиционную оценку, бюджетирование и реструктуризацию. Превращает финансовые вопросы в модели, которыми менеджмент действительно пользуется при принятии решений.",
        expertise: [
          "Финансовое моделирование",
          "Инвестиционная оценка",
          "Бюджетирование",
          "Реструктуризация",
        ],
        linkedin: LINKEDIN,
      },
      {
        initials: "АЦ",
        name: "Ана Циклаури",
        role: "Руководитель HR-направления",
        bio: "Ана ведёт человеческую часть нашей работы: организационный дизайн, управление талантами, рамки эффективности и корпоративную культуру. Помогает компаниям согласовывать структуру и стимулы с выбранной стратегией.",
        expertise: [
          "Организационный дизайн",
          "Управление талантами",
          "Эффективность",
          "Культура",
        ],
        linkedin: LINKEDIN,
      },
    ],
    principles: {
      index: "02",
      label: "Как мы работаем вместе",
      title: "Небольшая команда с чёткой линией ответственности.",
      lead: "Без уровней и передач между отделами. Структура намеренно простая.",
      items: [
        {
          title: "Участие старшего специалиста",
          text: "Партнёр, принимающий бриф, остаётся на проекте от диагностики до сдачи.",
        },
        {
          title: "Одна точка ответственности",
          text: "За результат отвечает один партнёр; специалисты собираются вокруг вопроса, а не наоборот.",
        },
        {
          title: "Передача компетенций",
          text: "Наша цель — оставить клиента сильнее, чем мы его нашли: с инструментами и умением продолжать без нас.",
        },
      ],
    },
    quote: {
      text: "Наша работа измеряется тем, что остаётся на месте после нашего ухода.",
      source: "OPES — рабочий принцип",
      imageAlt: "Тихий каменный коридор с тёплым светом и латунными деталями",
    },
    cta: {
      eyebrow: "Начнём разговор",
      title: "Поговорите напрямую с партнёром.",
      lead: "Первая встреча — с тем, кто вёл бы ваш проект.",
      primary: "Записаться на консультацию",
      note: "Конфиденциальность гарантирована",
    },
  },
};
