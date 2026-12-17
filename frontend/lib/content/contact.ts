import type { Locale } from "../i18n";

export const contactEmail = "opesconsulting.info@gmail.com";
export const contactPhone = "+995 544 14 43 44";
export const contactPhoneHref = "tel:+995544144344";
export const linkedinUrl = "https://www.linkedin.com";
export const facebookUrl = "https://www.facebook.com";
export const instagramUrl = "https://www.instagram.com";

export interface ContactContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; lead: string; meta: string };
  details: {
    heading: string;
    lead: string;
    channels: { label: string; value: string; href?: string }[];
    hoursLabel: string;
    hours: string;
    officeLabel: string;
    officeCity: string;
    officeNote: string;
    socialLabel: string;
  };
  form: {
    title: string;
    lead: string;
    fields: { name: string; email: string; company: string; message: string };
    placeholders: { name: string; email: string; company: string; message: string };
    optional: string;
    submit: string;
    successTitle: string;
    successText: string;
    sendAnother: string;
    errors: { name: string; email: string; invalidEmail: string; message: string };
    note: string;
  };
  cta: { eyebrow: string; title: string; lead: string; primary: string; note: string };
}

export const contactContent: Record<Locale, ContactContent> = {
  en: {
    meta: {
      title: "Contact — OPES",
      description:
        "Speak with the OPES team about a question, a mandate or a first conversation. We reply within one business day.",
    },
    hero: {
      eyebrow: "Contact",
      title: "A conversation is the shortest route to clarity.",
      lead: "Tell us what you are working through. We will answer within one business day — and be direct about whether we can help.",
      meta: "OPES · Tbilisi",
    },
    details: {
      heading: "Reach the team directly.",
      lead: "Write, call or visit. Every message reaches a partner, not a shared inbox.",
      channels: [
        { label: "Email", value: contactEmail, href: `mailto:${contactEmail}` },
        { label: "Phone", value: contactPhone, href: contactPhoneHref },
      ],
      hoursLabel: "Office hours",
      hours: "Monday to Friday, 09:00 – 18:00 (GMT+4)",
      officeLabel: "Office",
      officeCity: "Tbilisi, Georgia",
      officeNote: "Meetings by appointment",
      socialLabel: "Follow OPES",
    },
    form: {
      title: "Write to us",
      lead: "A short note is enough to start. Share the context you would share with a colleague.",
      fields: {
        name: "Full name",
        email: "Email",
        company: "Company",
        message: "Message",
      },
      placeholders: {
        name: "Your name",
        email: "you@company.com",
        company: "Company name (optional)",
        message: "What would you like to discuss?",
      },
      optional: "optional",
      submit: "Send message",
      successTitle: "Thank you — your message is with us.",
      successText:
        "A partner will reply within one business day. If the matter is urgent, call us directly and we will find a time today.",
      sendAnother: "Send another message",
      errors: {
        name: "Please enter your name.",
        email: "Please enter your email address.",
        invalidEmail: "Please enter a valid email address.",
        message: "Please tell us briefly what you would like to discuss.",
      },
      note: "Your message stays confidential and is read only by the OPES team.",
    },
    cta: {
      eyebrow: "Prefer a meeting",
      title: "Reserve a time to talk it through.",
      lead: "Choose a service and a preferred slot. A partner confirms the time personally within one business day.",
      primary: "Contact us",
      note: "45 minutes · no obligation",
    },
  },

  ka: {
    meta: {
      title: "კონტაქტი — OPES",
      description:
        "ესაუბრეთ OPES-ის გუნდს კითხვაზე, პროექტზე ან პირველ საუბარზე. ვპასუხობთ ერთ სამუშაო დღეში.",
    },
    hero: {
      eyebrow: "კონტაქტი",
      title: "საუბარი სიცხადემდე ყველაზე მოკლე გზაა.",
      lead: "მოგვიყევით, რასთან გიწევთ მუშაობა. ვუპასუხებთ ერთ სამუშაო დღეში — და პირდაპირ გეტყვით, შეგვიძლია თუ არა დახმარება.",
      meta: "OPES · თბილისი",
    },
    details: {
      heading: "დაუკავშირდით გუნდს პირდაპირ.",
      lead: "მოგვწერეთ, დაგვირეკეთ ან მოგვინახულეთ. თითოეული შეტყობინება პარტნიორამდე აღწევს, არა საერთო ყუთამდე.",
      channels: [
        { label: "ელფოსტა", value: contactEmail, href: `mailto:${contactEmail}` },
        { label: "ტელეფონი", value: contactPhone, href: contactPhoneHref },
      ],
      hoursLabel: "სამუშაო საათები",
      hours: "ორშაბათიდან პარასკევამდე, 09:00 – 18:00 (GMT+4)",
      officeLabel: "ოფისი",
      officeCity: "თბილისი, საქართველო",
      officeNote: "შეხვედრები წინასწარი შეთანხმებით",
      socialLabel: "მიჰყევით OPES-ს",
    },
    form: {
      title: "მოგვწერეთ",
      lead: "დასაწყებად მოკლე წერილი საკმარისია. გაგვიზიარეთ ის კონტექსტი, რომელსაც კოლეგას გაუზიარებდით.",
      fields: {
        name: "სახელი და გვარი",
        email: "ელფოსტა",
        company: "კომპანია",
        message: "შეტყობინება",
      },
      placeholders: {
        name: "თქვენი სახელი",
        email: "you@company.com",
        company: "კომპანიის სახელი (არასავალდებულო)",
        message: "რას ისურვებდით განსახილველად?",
      },
      optional: "არასავალდებულო",
      submit: "შეტყობინების გაგზავნა",
      successTitle: "გმადლობთ — თქვენი შეტყობინება ჩვენთანაა.",
      successText:
        "პარტნიორი გიპასუხებთ ერთ სამუშაო დღეში. თუ საკითხი სასწრაფოა, დაგვირეკეთ და დღესვე მოვძებნით დროს.",
      sendAnother: "კიდევ ერთი შეტყობინების გაგზავნა",
      errors: {
        name: "გთხოვთ, მიუთითოთ თქვენი სახელი.",
        email: "გთხოვთ, მიუთითოთ ელფოსტა.",
        invalidEmail: "გთხოვთ, მიუთითოთ სწორი ელფოსტის მისამართი.",
        message: "მოკლედ მოგვიყევით, რას ისურვებდით განსახილველად.",
      },
      note: "თქვენი შეტყობინება კონფიდენციალურია და მხოლოდ OPES-ის გუნდი კითხულობს.",
    },
    cta: {
      eyebrow: "გირჩევნიათ შეხვედრა",
      title: "დაჯავშნეთ დრო, რომ პირისპირ განვიხილოთ.",
      lead: "აირჩიეთ სერვისი და სასურველი დრო. დროს პარტნიორი პირადად ადასტურებს ერთ სამუშაო დღეში.",
      primary: "დაგვიკავშირდით",
      note: "45 წუთი · ვალდებულების გარეშე",
    },
  },

  ru: {
    meta: {
      title: "Контакты — OPES",
      description:
        "Свяжитесь с командой OPES по вопросу, проекту или для первого разговора. Отвечаем в течение одного рабочего дня.",
    },
    hero: {
      eyebrow: "Контакты",
      title: "Разговор — самый короткий путь к ясности.",
      lead: "Расскажите, над чем вы работаете. Мы ответим в течение одного рабочего дня — и прямо скажем, можем ли помочь.",
      meta: "OPES · Тбилиси",
    },
    details: {
      heading: "Свяжитесь с командой напрямую.",
      lead: "Напишите, позвоните или зайдите. Каждое сообщение доходит до партнёра, а не до общего ящика.",
      channels: [
        { label: "Эл. почта", value: contactEmail, href: `mailto:${contactEmail}` },
        { label: "Телефон", value: contactPhone, href: contactPhoneHref },
      ],
      hoursLabel: "Часы работы",
      hours: "С понедельника по пятницу, 09:00 – 18:00 (GMT+4)",
      officeLabel: "Офис",
      officeCity: "Тбилиси, Грузия",
      officeNote: "Встречи по предварительной записи",
      socialLabel: "Следите за OPES",
    },
    form: {
      title: "Напишите нам",
      lead: "Для начала достаточно короткого письма. Поделитесь контекстом, который вы бы доверили коллеге.",
      fields: {
        name: "Имя и фамилия",
        email: "Эл. почта",
        company: "Компания",
        message: "Сообщение",
      },
      placeholders: {
        name: "Ваше имя",
        email: "you@company.com",
        company: "Название компании (необязательно)",
        message: "Что бы вы хотели обсудить?",
      },
      optional: "необязательно",
      submit: "Отправить сообщение",
      successTitle: "Спасибо — ваше сообщение у нас.",
      successText:
        "Партнёр ответит в течение одного рабочего дня. Если вопрос срочный, позвоните нам — мы найдём время сегодня.",
      sendAnother: "Отправить ещё одно сообщение",
      errors: {
        name: "Пожалуйста, укажите имя.",
        email: "Пожалуйста, укажите адрес эл. почты.",
        invalidEmail: "Пожалуйста, укажите корректный адрес эл. почты.",
        message: "Коротко расскажите, что вы хотели бы обсудить.",
      },
      note: "Ваше сообщение конфиденциально и доступно только команде OPES.",
    },
    cta: {
      eyebrow: "Предпочитаете встречу",
      title: "Забронируйте время, чтобы обсудить лично.",
      lead: "Выберите услугу и удобное время. Партнёр лично подтверждает встречу в течение одного рабочего дня.",
      primary: "Записаться на консультацию",
      note: "45 минут · без обязательств",
    },
  },
};
