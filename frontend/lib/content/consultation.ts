import type { Locale } from "../i18n";

export const timeSlots = ["09:00 – 10:30", "11:00 – 12:30", "14:00 – 15:30", "16:00 – 17:30"];

export interface ConsultationContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; lead: string; meta: string };
  steps: { number: string; title: string; text: string }[];
  form: {
    title: string;
    lead: string;
    fields: {
      fullName: string;
      company: string;
      email: string;
      phone: string;
      service: string;
      date: string;
      time: string;
      message: string;
    };
    placeholders: {
      fullName: string;
      company: string;
      email: string;
      phone: string;
      message: string;
      service: string;
      time: string;
    };
    optional: string;
    submit: string;
    successTitle: string;
    successText: string;
    successNote: string;
    sendAnother: string;
    errors: {
      required: string;
      email: string;
      phone: string;
      service: string;
      date: string;
      time: string;
    };
    note: string;
  };
  aside: {
    label: string;
    title: string;
    text: string;
    emailLabel: string;
    phoneLabel: string;
    durationLabel: string;
    duration: string;
  };
}

export const consultationContent: Record<Locale, ConsultationContent> = {
  en: {
    meta: {
      title: "Book a consultation — OPES",
      description:
        "Request an initial consultation with OPES: choose a service, a preferred date and time, and tell us what you are working through.",
    },
    hero: {
      eyebrow: "Book a consultation",
      title: "Start with a conversation, not a proposal.",
      lead: "A forty-five minute conversation with a partner. We listen first, then say what we see — and whether there is a fit.",
      meta: "OPES · By appointment",
    },
    steps: [
      {
        number: "01",
        title: "Send your request",
        text: "Choose a service and a preferred time. Two or three sentences of context are enough.",
      },
      {
        number: "02",
        title: "We confirm within a day",
        text: "A partner reviews the request personally and confirms the time by email, usually within one business day.",
      },
      {
        number: "03",
        title: "The first conversation",
        text: "Forty-five minutes, in person or online. No obligation, no slide deck — just an honest discussion.",
      },
    ],
    form: {
      title: "Request a meeting",
      lead: "All fields marked required help us prepare for the conversation. Everything you share stays confidential.",
      fields: {
        fullName: "Full name",
        company: "Company",
        email: "Email",
        phone: "Phone",
        service: "Preferred service",
        date: "Preferred date",
        time: "Preferred time",
        message: "What would you like to discuss?",
      },
      placeholders: {
        fullName: "Your name",
        company: "Company name (optional)",
        email: "you@company.com",
        phone: "+995 ...",
        message: "Briefly describe the situation or the question on your mind.",
        service: "Select a service",
        time: "Select a time",
      },
      optional: "optional",
      submit: "Request consultation",
      successTitle: "Request received — thank you.",
      successText:
        "We will confirm your time by email within one business day. If your preferred slot is taken, we will propose the nearest alternative.",
      successNote: "No payment is required for the first conversation.",
      sendAnother: "Make another request",
      errors: {
        required: "Please complete this field.",
        email: "Please enter a valid email address.",
        phone: "Please enter a valid phone number.",
        service: "Please choose a service.",
        date: "Please choose a date from today onward.",
        time: "Please choose a preferred time.",
      },
      note: "Your details are used only to arrange this meeting and are never shared.",
    },
    aside: {
      label: "Prefer to write?",
      title: "You can also reach us directly.",
      text: "If a form feels too formal, write an email or call. We answer every message personally.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      durationLabel: "First conversation",
      duration: "45 minutes · in person or online",
    },
  },

  ka: {
    meta: {
      title: "კონსულტაციის დაჯავშნა — OPES",
      description:
        "მოითხოვეთ პირველი კონსულტაცია OPES-თან: აირჩიეთ სერვისი, სასურველი თარიღი და დრო და მოგვიყევით, რასთან მუშაობთ.",
    },
    hero: {
      eyebrow: "კონსულტაციის დაჯავშნა",
      title: "დაიწყეთ საუბრით და არა წინადადებით.",
      lead: "ორმოცდახუთწუთიანი საუბარი პარტნიორთან. პირველ რიგში ვუსმენთ, შემდეგ ვამბობთ, რას ვხედავთ — და არსებობს თუ არა თანხვედრა.",
      meta: "OPES · წინასწარი ჩაწერით",
    },
    steps: [
      {
        number: "01",
        title: "გამოგზავნეთ მოთხოვნა",
        text: "აირჩიეთ სერვისი და სასურველი დრო. საკმარისია ორი-სამი წინადადება კონტექსტისთვის.",
      },
      {
        number: "02",
        title: "დღესვე ვადასტურებთ",
        text: "პარტნიორი პირადად განიხილავს მოთხოვნას და ელფოსტით ადასტურებს დროს — ჩვეულებრივ ერთ სამუშაო დღეში.",
      },
      {
        number: "03",
        title: "პირველი საუბარი",
        text: "ორმოცდახუთი წუთი, ადგილზე ან ონლაინ. ვალდებულებისა და პრეზენტაციის გარეშე — მხოლოდ გულახდილი საუბარი.",
      },
    ],
    form: {
      title: "მოითხოვეთ შეხვედრა",
      lead: "ვარსკვლავით მონიშნული ველები გვეხმარება საუბრისთვის მომზადებაში. ყველაფერი, რასაც გვიზიარებთ, კონფიდენციალურია.",
      fields: {
        fullName: "სახელი და გვარი",
        company: "კომპანია",
        email: "ელფოსტა",
        phone: "ტელეფონი",
        service: "სასურველი სერვისი",
        date: "სასურველი თარიღი",
        time: "სასურველი დრო",
        message: "რას ისურვებდით განსახილველად?",
      },
      placeholders: {
        fullName: "თქვენი სახელი",
        company: "კომპანიის სახელი (არასავალდებულო)",
        email: "you@company.com",
        phone: "+995 ...",
        message: "მოკლედ აღწერეთ სიტუაცია ან კითხვა, რომელიც გაწუხებთ.",
        service: "აირჩიეთ სერვისი",
        time: "აირჩიეთ დრო",
      },
      optional: "არასავალდებულო",
      submit: "კონსულტაციის მოთხოვნა",
      successTitle: "მოთხოვნა მიღებულია — გმადლობთ.",
      successText:
        "დროს ელფოსტით დაგიდასტურებთ ერთ სამუშაო დღეში. თუ სასურველი დრო დაკავებულია, შემოგთავაზებთ უახლოეს ალტერნატივას.",
      successNote: "პირველი საუბარი უფასოა.",
      sendAnother: "ახალი მოთხოვნის გაგზავნა",
      errors: {
        required: "გთხოვთ, შეავსოთ ეს ველი.",
        email: "გთხოვთ, მიუთითოთ სწორი ელფოსტის მისამართი.",
        phone: "გთხოვთ, მიუთითოთ სწორი ტელეფონის ნომერი.",
        service: "გთხოვთ, აირჩიოთ სერვისი.",
        date: "გთხოვთ, აირჩიოთ დღევანდელი ან მომავალი თარიღი.",
        time: "გთხოვთ, აირჩიოთ სასურველი დრო.",
      },
      note: "თქვენი მონაცემები გამოიყენება მხოლოდ შეხვედრის ორგანიზებისთვის და არასდროს გადაეცემა მესამე მხარეს.",
    },
    aside: {
      label: "გირჩევნიათ წერა?",
      title: "პირდაპირაც შეგვიძლიათ დაგვიკავშირდეთ.",
      text: "თუ ფორმა ზედმეტად ოფიციალური გგონიათ, მოგვწერეთ ან დაგვირეკეთ. ყველა შეტყობინებას პირადად ვპასუხობთ.",
      emailLabel: "ელფოსტა",
      phoneLabel: "ტელეფონი",
      durationLabel: "პირველი საუბარი",
      duration: "45 წუთი · ადგილზე ან ონლაინ",
    },
  },

  ru: {
    meta: {
      title: "Запись на консультацию — OPES",
      description:
        "Запросите первую консультацию в OPES: выберите услугу, удобную дату и время и расскажите, над чем вы работаете.",
    },
    hero: {
      eyebrow: "Запись на консультацию",
      title: "Начните с разговора, а не с предложения.",
      lead: "Сорок пять минут разговора с партнёром. Сначала слушаем, затем говорим, что видим — и есть ли совпадение.",
      meta: "OPES · По записи",
    },
    steps: [
      {
        number: "01",
        title: "Отправьте запрос",
        text: "Выберите услугу и удобное время. Достаточно двух-трёх предложений контекста.",
      },
      {
        number: "02",
        title: "Подтверждаем в течение дня",
        text: "Партнёр лично рассматривает запрос и подтверждает время по эл. почте — как правило, в течение одного рабочего дня.",
      },
      {
        number: "03",
        title: "Первый разговор",
        text: "Сорок пять минут лично или онлайн. Без обязательств и презентаций — только честный разговор.",
      },
    ],
    form: {
      title: "Запросить встречу",
      lead: "Поля, отмеченные как обязательные, помогают нам подготовиться к разговору. Всё, чем вы делитесь, конфиденциально.",
      fields: {
        fullName: "Имя и фамилия",
        company: "Компания",
        email: "Эл. почта",
        phone: "Телефон",
        service: "Предпочтительная услуга",
        date: "Предпочтительная дата",
        time: "Предпочтительное время",
        message: "Что бы вы хотели обсудить?",
      },
      placeholders: {
        fullName: "Ваше имя",
        company: "Название компании (необязательно)",
        email: "you@company.com",
        phone: "+995 ...",
        message: "Кратко опишите ситуацию или вопрос, который вас занимает.",
        service: "Выберите услугу",
        time: "Выберите время",
      },
      optional: "необязательно",
      submit: "Запросить консультацию",
      successTitle: "Запрос получен — спасибо.",
      successText:
        "Мы подтвердим время по эл. почте в течение одного рабочего дня. Если удобный слот занят, предложим ближайшую альтернативу.",
      successNote: "Первая консультация проводится без оплаты.",
      sendAnother: "Отправить ещё один запрос",
      errors: {
        required: "Пожалуйста, заполните это поле.",
        email: "Пожалуйста, укажите корректный адрес эл. почты.",
        phone: "Пожалуйста, укажите корректный номер телефона.",
        service: "Пожалуйста, выберите услугу.",
        date: "Пожалуйста, выберите сегодняшнюю или будущую дату.",
        time: "Пожалуйста, выберите удобное время.",
      },
      note: "Ваши данные используются только для организации встречи и никогда не передаются третьим лицам.",
    },
    aside: {
      label: "Предпочитаете написать?",
      title: "Можно связаться с нами напрямую.",
      text: "Если форма кажется слишком официальной, напишите письмо или позвоните. Мы лично отвечаем на каждое сообщение.",
      emailLabel: "Эл. почта",
      phoneLabel: "Телефон",
      durationLabel: "Первый разговор",
      duration: "45 минут · лично или онлайн",
    },
  },
};
