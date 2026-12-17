import type { Locale } from "../i18n";

export interface AboutPageContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; lead: string; meta: string };
  intro: {
    index: string;
    label: string;
    title: string;
    paragraphs: string[];
    facts: { value: string; label: string }[];
    imageAlt: string;
  };
  purpose: {
    index: string;
    label: string;
    title: string;
    lead: string;
    items: { title: string; text: string }[];
  };
  values: {
    index: string;
    label: string;
    title: string;
    lead: string;
    items: { title: string; text: string }[];
  };
  approach: {
    index: string;
    label: string;
    title: string;
    lead: string;
    steps: { number: string; title: string; text: string }[];
  };
  cta: { eyebrow: string; title: string; lead: string; primary: string; note: string };
}

export const aboutPage: Record<Locale, AboutPageContent> = {
  en: {
    meta: {
      title: "About OPES — International business consulting",
      description:
        "OPES is an international business consulting firm combining international standards with close knowledge of the local market. Our mission, vision, values and approach.",
    },
    hero: {
      eyebrow: "About OPES",
      title: "Clarity for decisions that matter.",
      lead: "OPES helps businesses turn complex situations into clear, workable decisions.",
      meta: "Tbilisi · International practice",
    },
    intro: {
      index: "01",
      label: "Who we are",
      title: "We work where strategy meets execution.",
      paragraphs: [
        "Our work begins with a simple conviction: a decision is only as good as its implementation. That is why we stay involved beyond the recommendation — in processes, numbers, people and the everyday discipline of running a business.",
        "The team brings together experience in management consulting, finance, accounting and human resources. Depending on the task, we work as a single advisor or as a compact cross-disciplinary team — always with senior involvement and a clear point of accountability.",
      ],
      facts: [
        { value: "4", label: "consulting disciplines" },
        { value: "3", label: "working languages" },
        { value: "1", label: "partner accountable for the result" },
      ],
      imageAlt: "A quiet meeting room with warm wood, glass and afternoon light",
    },
    purpose: {
      index: "02",
      label: "Mission, vision, goals",
      title: "A clear purpose behind every engagement.",
      lead: "We are not here to produce documents. We are here to help businesses make decisions that hold up in practice.",
      items: [
        {
          title: "Our mission",
          text: "To help businesses make decisions that hold up — commercially, financially and organisationally — and to stay close enough to see them through.",
        },
        {
          title: "Our vision",
          text: "To be the consulting partner that companies in the region turn to when the next stage of growth requires clarity rather than noise.",
        },
        {
          title: "Our goals",
          text: "Build long-term client relationships, raise the standard of professional practice, and make international expertise accessible to ambitious local businesses.",
        },
      ],
    },
    values: {
      index: "03",
      label: "Values",
      title: "The principles we do not trade away.",
      lead: "They define how we work, what we agree to and what we decline.",
      items: [
        {
          title: "Independence",
          text: "We give the advice the situation requires, not the answer that is easiest to hear.",
        },
        {
          title: "Evidence",
          text: "Every recommendation is grounded in analysis, data and a realistic reading of operational capacity.",
        },
        {
          title: "Confidentiality",
          text: "Client information is handled with strict discretion at every level of the engagement.",
        },
        {
          title: "Partnership",
          text: "We measure success by the client’s result, not by the volume of recommendations delivered.",
        },
      ],
    },
    approach: {
      index: "04",
      label: "Approach",
      title: "A disciplined path from question to result.",
      lead: "The sequence is consistent, the scope is shaped by the situation.",
      steps: [
        {
          number: "01",
          title: "Diagnose",
          text: "We start with the facts: financial position, operating model, market context and the decisions that actually need to be made.",
        },
        {
          number: "02",
          title: "Design",
          text: "Together we define a clear course of action — sequenced, costed and matched to the resources available.",
        },
        {
          number: "03",
          title: "Implement",
          text: "We work alongside management through the difficult part: changing processes, aligning people and holding the plan to a timetable.",
        },
        {
          number: "04",
          title: "Sustain",
          text: "We hand over the tools, reporting and internal capability that keep the result in place after the engagement ends.",
        },
      ],
    },
    cta: {
      eyebrow: "Start a conversation",
      title: "Let’s look at your situation together.",
      lead: "A first conversation is confidential, focused and without obligation.",
      primary: "Contact us",
      note: "We reply within one business day",
    },
  },

  ka: {
    meta: {
      title: "OPES-ის შესახებ — საერთაშორისო ბიზნეს კონსულტაცია",
      description:
        "OPES საერთაშორისო ბიზნეს კონსულტაციის კომპანიაა, რომელიც საერთაშორისო სტანდარტებს ლოკალური ბაზრის ღრმა ცოდნასთან აერთიანებს. ჩვენი მისია, ხედვა, ღირებულებები და მიდგომა.",
    },
    hero: {
      eyebrow: "OPES-ის შესახებ",
      title: "სიცხადე რთული გადაწყვეტილებებისთვის.",
      lead: "OPES ბიზნესებს რთული სიტუაციების მკაფიო და პრაქტიკულ გადაწყვეტილებებად ქცევაში ეხმარება.",
      meta: "თბილისი · საერთაშორისო პრაქტიკა",
    },
    intro: {
      index: "01",
      label: "ვინ ვართ",
      title: "ვმუშაობთ იქ, სადაც სტრატეგია შესრულებას ხვდება.",
      paragraphs: [
        "ჩვენი მუშაობა მარტივი რწმენით იწყება: გადაწყვეტილება იმდენად ღირებულია, რამდენადაც წარმატებით ხორციელდება. სწორედ ამიტომ რეკომენდაციის შემდეგაც ვრჩებით ჩართული — პროცესებში, ციფრებში, ადამიანებში და ბიზნესის ყოველდღიურ მართვაში.",
        "გუნდი აერთიანებს გამოცდილებას მენეჯმენტის კონსულტაციაში, ფინანსებში, ბუღალტრულ აღრიცხვასა და ადამიანურ რესურსებში. ამოცანის მიხედვით ვმუშაობთ როგორც ერთი მრჩეველი ან როგორც კომპაქტური მულტიდისციპლინური გუნდი — ყოველთვის უფროსი სპეციალისტის ჩართულობით და პასუხისმგებლობის მკაფიო წერტილით.",
      ],
      facts: [
        { value: "4", label: "საკონსულტაციო მიმართულება" },
        { value: "3", label: "სამუშაო ენა" },
        { value: "1", label: "პარტნიორი, პასუხისმგებელი შედეგზე" },
      ],
      imageAlt: "მშვიდი შეხვედრების ოთახი თბილი ხის, მინის და დღის შუქით",
    },
    purpose: {
      index: "02",
      label: "მისია, ხედვა, მიზნები",
      title: "მკაფიო დანიშნულება ყოველი პროექტის მიღმა.",
      lead: "ჩვენ არ ვართ აქ იმისთვის, რომ დოკუმენტები შევქმნათ. ჩვენ ვართ აქ იმისთვის, რომ ბიზნესს დავეხმაროთ გადაწყვეტილებების მიღებაში, რომლებიც პრაქტიკაში მდგრადია.",
      items: [
        {
          title: "ჩვენი მისია",
          text: "დავეხმაროთ ბიზნესს ისეთი გადაწყვეტილებების მიღებაში, რომლებიც კომერციულად, ფინანსურად და ორგანიზაციულად მდგრადია — და ვიყოთ საკმარისად ახლოს, რომ მათი განხორციელება ბოლომდე ვუზრუნველყოთ.",
        },
        {
          title: "ჩვენი ხედვა",
          text: "ვიყოთ ის საკონსულტაციო პარტნიორი, რომელსაც რეგიონის კომპანიები მიმართავენ, როცა ზრდის შემდეგი ეტაპი სიცხადეს მოითხოვს და არა ხმაურს.",
        },
        {
          title: "ჩვენი მიზნები",
          text: "გავაშენოთ გრძელვადიანი ურთიერთობები კლიენტებთან, ავიმაღლოთ პროფესიული პრაქტიკის სტანდარტი და საერთაშორისო ექსპერტიზა ხელმისაწვდომი გავხადოთ ამბიციური ლოკალური ბიზნესებისთვის.",
        },
      ],
    },
    values: {
      index: "03",
      label: "ღირებულებები",
      title: "პრინციპები, რომლებსაც არ ვცვლით.",
      lead: "ისინი განსაზღვრავს, როგორ ვმუშაობთ, რაზე ვთანხმდებით და რაზე — არა.",
      items: [
        {
          title: "დამოუკიდებლობა",
          text: "ვაძლევთ იმ რჩევას, რასაც სიტუაცია მოითხოვს და არა იმას, რისი მოსმენაც ყველაზე ადვილია.",
        },
        {
          title: "მტკიცებულება",
          text: "ყოველი რეკომენდაცია ეფუძნება ანალიზს, მონაცემებს და ოპერაციული შესაძლებლობების რეალისტურ შეფასებას.",
        },
        {
          title: "კონფიდენციალურობა",
          text: "კლიენტის ინფორმაცია მკაცრი დისკრეტულობით მართება პროექტის ყველა ეტაპზე.",
        },
        {
          title: "პარტნიორობა",
          text: "წარმატებას კლიენტის შედეგით ვზომავთ და არა რეკომენდაციების რაოდენობით.",
        },
      ],
    },
    approach: {
      index: "04",
      label: "მიდგომა",
      title: "დისციპლინირებული გზა კითხვიდან შედეგამდე.",
      lead: "თანმიმდევრობა უცვლელია, მოცულობა კი სიტუაციის მიხედვით განისაზღვრება.",
      steps: [
        {
          number: "01",
          title: "დიაგნოსტიკა",
          text: "ვიწყებთ ფაქტებით: ფინანსური მდგომარეობა, ოპერაციული მოდელი, ბაზრის კონტექსტი და გადაწყვეტილებები, რომლებიც რეალურად უნდა მივიღოთ.",
        },
        {
          number: "02",
          title: "დიზაინი",
          text: "ერთად განვსაზღვრავთ მოქმედების მკაფიო გეგმას — თანმიმდევრულს, ხარჯებით გათვალისწინებულს და არსებულ რესურსებზე მორგებულს.",
        },
        {
          number: "03",
          title: "განხორციელება",
          text: "მენეჯმენტის გვერდით ვმუშაობთ ყველაზე რთულ ნაწილშიც — პროცესების შეცვლა, ადამიანების გაერთიანება და გეგმის ვადებში დაცვა.",
        },
        {
          number: "04",
          title: "მდგრადობა",
          text: "გადავცემთ ინსტრუმენტებს, ანგარიშგებას და შიდა შესაძლებლობებს, რომ შედეგი პროექტის დასრულების შემდეგაც შენარჩუნდეს.",
        },
      ],
    },
    cta: {
      eyebrow: "დაიწყეთ საუბარი",
      title: "ერთად შევხედოთ თქვენს სიტუაციას.",
      lead: "პირველი საუბარი კონფიდენციალურია, ფოკუსირებული და ვალდებულების გარეშე.",
      primary: "დაგვიკავშირდით",
      note: "ვპასუხობთ ერთ სამუშაო დღეში",
    },
  },

  ru: {
    meta: {
      title: "О компании OPES — международный бизнес-консалтинг",
      description:
        "OPES — международная консалтинговая компания, соединяющая международные стандарты с глубоким знанием локального рынка. Наша миссия, видение, ценности и подход.",
    },
    hero: {
      eyebrow: "О компании OPES",
      title: "Ясность для важных решений.",
      lead: "OPES помогает бизнесу превращать сложные ситуации в ясные и реализуемые решения.",
      meta: "Тбилиси · Международная практика",
    },
    intro: {
      index: "01",
      label: "Кто мы",
      title: "Мы работаем там, где стратегия встречается с исполнением.",
      paragraphs: [
        "Наша работа начинается с простого убеждения: решение стоит столько, сколько стоит его реализация. Поэтому мы остаёмся вовлечёнными и после рекомендации — в процессах, цифрах, людях и ежедневной дисциплине управления бизнесом.",
        "Команда объединяет опыт в управленческом консалтинге, финансах, бухгалтерском учёте и управлении персоналом. В зависимости от задачи мы работаем как один советник или как компактная междисциплинарная команда — всегда с участием старшего специалиста и чёткой точкой ответственности.",
      ],
      facts: [
        { value: "4", label: "консалтинговых направления" },
        { value: "3", label: "рабочих языка" },
        { value: "1", label: "партнёр, отвечающий за результат" },
      ],
      imageAlt: "Тихая переговорная с тёплым деревом, стеклом и дневным светом",
    },
    purpose: {
      index: "02",
      label: "Миссия, видение, цели",
      title: "Ясная цель за каждым проектом.",
      lead: "Мы здесь не для того, чтобы создавать документы, а для того, чтобы помогать бизнесу принимать решения, которые выдерживают проверку практикой.",
      items: [
        {
          title: "Наша миссия",
          text: "Помогать бизнесу принимать решения, устойчивые коммерчески, финансово и организационно, — и оставаться достаточно близко, чтобы довести их до результата.",
        },
        {
          title: "Наше видение",
          text: "Быть тем консалтинговым партнёром, к которому компании региона обращаются, когда следующему этапу роста нужна ясность, а не шум.",
        },
        {
          title: "Наши цели",
          text: "Строить долгосрочные отношения с клиентами, поднимать стандарт профессиональной практики и делать международную экспертизу доступной для амбициозного локального бизнеса.",
        },
      ],
    },
    values: {
      index: "03",
      label: "Ценности",
      title: "Принципы, которыми мы не торгуем.",
      lead: "Они определяют, как мы работаем, на что соглашаемся и от чего отказываемся.",
      items: [
        {
          title: "Независимость",
          text: "Мы даём совет, которого требует ситуация, а не ответ, который проще услышать.",
        },
        {
          title: "Доказательность",
          text: "Каждая рекомендация основана на анализе, данных и реалистичной оценке операционных возможностей.",
        },
        {
          title: "Конфиденциальность",
          text: "Информация клиента обрабатывается со строгой осмотрительностью на всех уровнях проекта.",
        },
        {
          title: "Партнёрство",
          text: "Успех мы измеряем результатом клиента, а не количеством выданных рекомендаций.",
        },
      ],
    },
    approach: {
      index: "04",
      label: "Подход",
      title: "Дисциплинированный путь от вопроса к результату.",
      lead: "Последовательность неизменна — объём определяется ситуацией.",
      steps: [
        {
          number: "01",
          title: "Диагностика",
          text: "Начинаем с фактов: финансовое положение, операционная модель, рыночный контекст и решения, которые действительно нужно принять.",
        },
        {
          number: "02",
          title: "Проектирование",
          text: "Вместе определяем ясный план действий — последовательный, просчитанный по стоимости и соответствующий доступным ресурсам.",
        },
        {
          number: "03",
          title: "Реализация",
          text: "Работаем рядом с менеджментом в самой сложной части: меняем процессы, объединяем людей и удерживаем план в графике.",
        },
        {
          number: "04",
          title: "Устойчивость",
          text: "Передаём инструменты, отчётность и внутренние компетенции, которые сохраняют результат после завершения проекта.",
        },
      ],
    },
    cta: {
      eyebrow: "Начнём разговор",
      title: "Посмотрим на вашу ситуацию вместе.",
      lead: "Первый разговор конфиденциален, предметен и не требует обязательств.",
      primary: "Связаться с нами",
      note: "Отвечаем в течение одного рабочего дня",
    },
  },
};
