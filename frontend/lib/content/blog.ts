import type { Locale } from "../i18n";

export const blogSlugs = [
  "readiness-to-grow",
  "tax-planning-mid-sized-businesses",
  "hr-analytics-team-performance",
] as const;

export type BlogSlug = (typeof blogSlugs)[number];
export type BlogCategory = "strategy" | "finance" | "people";

export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: BlogSlug;
  categoryKey: BlogCategory;
  category: string;
  date: string;
  readingTime: string;
  title: string;
  excerpt: string;
  lead: string;
  image: string;
  imageAlt: string;
  author: { name: string; role: string; initials: string };
  quote: string;
  sections: BlogSection[];
}

export interface BlogContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; lead: string; meta: string };
  ui: {
    all: string;
    categories: Record<BlogCategory, string>;
    back: string;
    by: string;
    related: string;
    readMore: string;
    latest: string;
    noResults: string;
    filterLabel: string;
  };
  posts: Record<BlogSlug, BlogPost>;
  cta: { eyebrow: string; title: string; lead: string; primary: string; note: string };
}

export const blogContent: Record<Locale, BlogContent> = {
  en: {
    meta: {
      title: "Blog — OPES",
      description:
        "Practical perspectives on strategy, finance, accounting and people — written by the OPES team.",
    },
    hero: {
      eyebrow: "Blog",
      title: "Analysis that supports decisions.",
      lead: "Practical perspectives on strategy, finance, people and the decisions that connect them.",
      meta: "OPES · Editorial",
    },
    ui: {
      all: "All",
      categories: { strategy: "Strategy", finance: "Finance", people: "People" },
      back: "All articles",
      by: "By",
      related: "Related reading",
      readMore: "Read the article",
      latest: "Latest articles",
      noResults: "No articles in this category yet.",
      filterLabel: "Filter by category",
    },
    posts: {
      "readiness-to-grow": {
        slug: "readiness-to-grow",
        categoryKey: "strategy",
        category: "Strategy",
        date: "2026-11-12",
        readingTime: "6 min read",
        title: "How we assess a business’s readiness to grow",
        excerpt:
          "Growth rarely begins with new markets. It begins with clarity inside the organisation — in processes, numbers and people.",
        lead: "Growth rarely begins with new markets. It begins with clarity inside the organisation — in processes, numbers and people. Before a company commits capital and reputation to a growth plan, we test whether the existing business can carry more weight.",
        image: "/images/insight-stair.jpg",
        imageAlt: "A sculptural stone staircase with a brass handrail",
        author: { name: "Nino Beridze", role: "Managing Partner", initials: "NB" },
        quote:
          "Growth is not a decision to try harder. It is a decision to become a different, more capable organisation.",
        sections: [
          {
            heading: "The question behind the question",
            paragraphs: [
              "When a management team says it is ready to grow, the first question is rarely about markets. It is about whether the current business can absorb more volume, more complexity and more risk without breaking.",
              "In our experience, most growth plans fail not because the market opportunity was wrong, but because the organisation was not designed to carry it. Processes that worked at one scale become bottlenecks at another. Decision rights that were implicit become contested. Reporting that was sufficient becomes misleading.",
            ],
          },
          {
            heading: "Four tests we apply",
            paragraphs: [
              "We use a short, disciplined assessment. It is not a maturity questionnaire; it is a set of questions about whether the business can do more of what it already does, better and faster.",
            ],
            bullets: [
              "Financial capacity — can the business fund growth without exhausting its working capital or its covenant headroom?",
              "Operational headroom — where exactly will the next 30 percent of volume meet a constraint: people, systems, suppliers or space?",
              "Management bandwidth — does the leadership team have the time and the decision structure to run today’s business and build tomorrow’s at the same time?",
              "Decision quality — are decisions made with reliable numbers, at the right level, at the right speed?",
            ],
          },
          {
            heading: "What the assessment produces",
            paragraphs: [
              "The output is not a score. It is a short list of constraints, each with an owner and a cost. Sometimes the answer is to proceed with the growth plan, with two or three specific changes made first. Sometimes it is to delay a year and fix the foundation.",
              "That clarity is valuable in itself. A growth plan that is sequenced around real constraints is more likely to survive its first difficult quarter than one built on ambition alone.",
            ],
          },
          {
            heading: "A note on timing",
            paragraphs: [
              "The best moment to assess readiness is before the investment decision, not after. Once capital is committed, the organisation is under pressure to justify it — and honest assessment becomes harder.",
              "We therefore prefer to run the assessment as a standalone piece of work, with a clear scope and a short timeline. It is one of the highest-return exercises a mid-sized business can undertake.",
            ],
          },
        ],
      },
      "tax-planning-mid-sized-businesses": {
        slug: "tax-planning-mid-sized-businesses",
        categoryKey: "finance",
        category: "Finance",
        date: "2026-10-28",
        readingTime: "5 min read",
        title: "Tax planning for mid-sized businesses: where to start",
        excerpt:
          "Tax planning is not a year-end exercise. Done well, it begins with how the business is structured and how its decisions are documented.",
        lead: "Tax planning is not a year-end exercise. Done well, it begins with how the business is structured, how transactions are documented and how management thinks about risk — long before the return is prepared.",
        image: "/images/service-accounting.jpg",
        imageAlt: "A tidy desk with ledgers, a fountain pen and a brass desk lamp",
        author: {
          name: "Giorgi Kapanadze",
          role: "Head of Financial Advisory",
          initials: "GK",
        },
        quote:
          "Good tax planning is boring: it is the consistent consequence of clear structures and disciplined documentation.",
        sections: [
          {
            heading: "Start with the structure, not the return",
            paragraphs: [
              "Most tax problems we see are structural rather than computational. They arise from an entity structure that no longer matches the business, from transactions between related companies that were never properly documented, or from a mixture of personal and corporate flows that no one can fully reconstruct.",
              "Before optimising anything, it is worth asking a basic question: does the legal and ownership structure still reflect how the business actually operates? If not, the tax treatment is likely to be a series of exceptions rather than a coherent position.",
            ],
          },
          {
            heading: "Three areas that usually matter",
            paragraphs: [
              "For mid-sized businesses in this market, three areas tend to produce the largest difference between a defensible position and an exposed one.",
            ],
            bullets: [
              "Timing of income and costs — the year in which a transaction is recognised can matter as much as its amount, but only if the underlying documentation supports the timing.",
              "Related-party transactions — management fees, loans and service charges between group companies need contracts, pricing rationale and evidence of substance.",
              "Employment structures — how people are engaged, reimbursed and incentivised often carries more tax risk than the company expects.",
            ],
          },
          {
            heading: "What planning should not do",
            paragraphs: [
              "Tax planning should not depend on positions that cannot be explained to a bank, an auditor or a new owner. Aggressive structures tend to surface at exactly the moment a business can least afford them: during financing, due diligence or a change of ownership.",
              "A useful test is to ask whether the position would survive being described in plain language to an independent professional. If the explanation requires qualifications at every sentence, the position is probably not durable.",
            ],
          },
          {
            heading: "A practical first step",
            paragraphs: [
              "The place to begin is a documented tax position: a short paper that sets out the structure, the main flows, the positions taken and the evidence supporting them. It does not need to be long, but it needs to be honest.",
              "From there, planning becomes a series of specific decisions rather than a year-end negotiation with the return. That is a better use of management time, and a considerably better position to defend.",
            ],
          },
        ],
      },
      "hr-analytics-team-performance": {
        slug: "hr-analytics-team-performance",
        categoryKey: "people",
        category: "People",
        date: "2026-10-15",
        readingTime: "5 min read",
        title: "HR analytics: turning people data into team performance",
        excerpt:
          "Most companies already hold enough people data to make better decisions. The gap is rarely technology — it is the question being asked.",
        lead: "Most companies already hold enough people data to make better decisions. The gap is rarely technology. It is the question being asked, and the willingness to act on the answer.",
        image: "/images/service-hr.jpg",
        imageAlt: "An empty modern meeting space with warm wood chairs and soft window light",
        author: { name: "Ana Tsiklauri", role: "HR Advisory Lead", initials: "AT" },
        quote:
          "The purpose of people analytics is not to describe the workforce. It is to improve the decisions managers make about it.",
        sections: [
          {
            heading: "From reporting to decisions",
            paragraphs: [
              "Many HR teams produce monthly reports that nobody uses. Headcount, turnover, cost — the numbers are accurate and largely irrelevant to the decisions management is actually making. The problem is not the data. It is that the reporting was designed to describe, not to support a choice.",
              "A useful people metric is connected to a decision. It changes what someone does on Monday morning. If a measure cannot pass that test, it belongs in an appendix, not a dashboard.",
            ],
          },
          {
            heading: "Four measures that earn their place",
            paragraphs: [
              "These are not the only useful measures, but in mid-sized organisations they tend to produce the most actionable conversations.",
            ],
            bullets: [
              "Attrition in critical roles — overall turnover can look stable while the roles that matter most are quietly emptying.",
              "Time to productivity — how long a new hire takes to perform at the expected level, and where that time is lost.",
              "Manager span and support — how many people each manager leads, and whether they have the time and capability to develop them.",
              "Internal mobility — the share of key roles filled from inside, which is one of the clearest signals of whether the organisation develops people.",
            ],
          },
          {
            heading: "The trap of false precision",
            paragraphs: [
              "People data is noisy. Engagement scores move for reasons that have little to do with management, and a single quarter rarely tells a story. Presenting such numbers with false precision undermines trust in the whole exercise.",
              "We prefer ranges, trends and explicit uncertainty. A statement such as “attrition in the engineering team is likely to rise over the next two quarters, based on current engagement and market conditions” is more useful than a precise percentage that implies a confidence the data does not support.",
            ],
          },
          {
            heading: "Where to begin",
            paragraphs: [
              "Start with one decision the business is about to make — a reorganisation, a hiring plan, a retention risk. Ask what evidence would change the decision, and whether the organisation holds it.",
              "Then build the smallest possible analysis that answers the question. The discipline of linking data to a real decision is worth more than any dashboard, and it tends to earn the credibility that further analytics needs.",
            ],
          },
        ],
      },
    },
    cta: {
      eyebrow: "Start a conversation",
      title: "Have a question this article did not answer?",
      lead: "Our team is happy to discuss how these issues apply to your business.",
      primary: "Contact us",
      note: "Confidentiality guaranteed",
    },
  },

  ka: {
    meta: {
      title: "ბლოგი — OPES",
      description:
        "პრაქტიკული შეხედულებები სტრატეგიაზე, ფინანსებზე, ბუღალტერიასა და ადამიანურ რესურსებზე — OPES-ის გუნდისგან.",
    },
    hero: {
      eyebrow: "ბლოგი",
      title: "ანალიზი, რომელიც გადაწყვეტილებებს ეხმარება.",
      lead: "პრაქტიკული შეხედულებები სტრატეგიაზე, ფინანსებზე, ადამიანებსა და გადაწყვეტილებებზე, რომლებიც მათ აკავშირებს.",
      meta: "OPES · რედაქცია",
    },
    ui: {
      all: "ყველა",
      categories: { strategy: "სტრატეგია", finance: "ფინანსები", people: "ადამიანები" },
      back: "ყველა სტატია",
      by: "ავტორი",
      related: "დაკავშირებული სტატიები",
      readMore: "სტატიის კითხვა",
      latest: "უახლესი სტატიები",
      noResults: "ამ კატეგორიაში სტატიები ჯერ არ არის.",
      filterLabel: "ფილტრი კატეგორიის მიხედვით",
    },
    posts: {
      "readiness-to-grow": {
        slug: "readiness-to-grow",
        categoryKey: "strategy",
        category: "სტრატეგია",
        date: "2026-11-12",
        readingTime: "6 წთ კითხვა",
        title: "როგორ ვაფასებთ ბიზნესის მზაობას ზრდისთვის",
        excerpt:
          "ზრდა იშვიათად იწყება ახალი ბაზრებით. ის იწყება ორგანიზაციის შიგნით სიცხადით — პროცესებში, ციფრებში და ადამიანებში.",
        lead: "ზრდა იშვიათად იწყება ახალი ბაზრებით. ის იწყება ორგანიზაციის შიგნით სიცხადით — პროცესებში, ციფრებში და ადამიანებში. სანამ კომპანია კაპიტალსა და რეპუტაციას ზრდის გეგმას დაუთმობს, ჩვენ ვამოწმებთ, შეუძლია თუ არა არსებულ ბიზნესს მეტი ტვირთის ტარება.",
        image: "/images/insight-stair.jpg",
        imageAlt: "ქვის კიბე ბრასის მოაჯირით",
        author: { name: "ნინო ბერიძე", role: "მმართველი პარტნიორი", initials: "ნბ" },
        quote:
          "ზრდა არ არის გადაწყვეტილება მეტი ძალისხმევის შესახებ. ეს გადაწყვეტილებაა, გავხდეთ სხვა — უფრო შესაძლებლიანი ორგანიზაცია.",
        sections: [
          {
            heading: "კითხვა კითხვის მიღმა",
            paragraphs: [
              "როცა მენეჯმენტი ამბობს, რომ ზრდისთვის მზადაა, პირველი კითხვა იშვიათად ბაზრებს ეხება. ის ეხება იმას, შეუძლია თუ არა არსებულ ბიზნესს მეტი მოცულობის, მეტი სირთულისა და მეტი რისკის გადატანა დაშლის გარეშე.",
              "ჩვენი გამოცდილებით, ზრდის გეგმების უმეტესობა იშლება არა იმიტომ, რომ ბაზრის შესაძლებლობა არასწორი იყო, არამედ იმიტომ, რომ ორგანიზაცია მის საზიდად არ იყო აწყობილი. პროცესები, რომლებიც ერთ მასშტაბზე მუშაობდა, სხვა მასშტაბზე ბარიერად იქცევა. გადაწყვეტილების უფლებები, რომლებიც თავისთავად ნაგულისხმევი იყო, სადავო ხდება. ანგარიშგება, რომელიც საკმარისი იყო, შეცდომაში შემყვანი ხდება.",
            ],
          },
          {
            heading: "ოთხი ტესტი, რომელსაც ვიყენებთ",
            paragraphs: [
              "ვიყენებთ მოკლე, დისციპლინირებულ შეფასებას. ეს არ არის სიმწიფის კითხვარი — ეს არის კითხვების ნაკრები იმაზე, შეუძლია თუ არა ბიზნესს იმის მეტის, უკეთ და სწრაფად კეთება, რასაც უკვე აკეთებს.",
            ],
            bullets: [
              "ფინანსური შესაძლებლობა — შეუძლია თუ არა ბიზნესს ზრდის დაფინანსება სამუშაო კაპიტალისა და საკრედიტო ლიმიტების ამოწურვის გარეშე?",
              "ოპერაციული რეზერვი — სად შეხვდება მოცულობის შემდეგი 30 პროცენტი შეზღუდვას: ადამიანებში, სისტემებში, მომწოდებლებში თუ სივრცეში?",
              "მენეჯმენტის რესურსი — აქვს თუ არა ხელმძღვანელობას დრო და გადაწყვეტილების სტრუქტურა, რომ ერთდროულად მართოს დღევანდელი ბიზნესი და ააშენოს ხვალინდელი?",
              "გადაწყვეტილების ხარისხი — მიიღება თუ არა გადაწყვეტილებები სანდო ციფრებით, სწორ დონეზე და სწორი სისწრაფით?",
            ],
          },
          {
            heading: "რას იძლევა შეფასება",
            paragraphs: [
              "შედეგი არ არის ქულა. ეს არის შეზღუდვების მოკლე სია, თითოეულს თავისი პასუხისმგებელი და ღირებულება აქვს. ზოგჯერ პასუხია ზრდის გეგმის გაგრძელება ორი-სამი კონკრეტული ცვლილების შემდეგ. ზოგჯერ — ერთი წლით გადავადება და საფუძვლის გამაგრება.",
              "ეს სიცხადე თავისთავად ღირებულია. ზრდის გეგმა, რომელიც რეალური შეზღუდვების გარშემოა დალაგებული, უფრო სავარაუდოდ გადაურჩება პირველ რთულ კვარტალს, ვიდრე მხოლოდ ამბიციაზე აგებული.",
            ],
          },
          {
            heading: "შენიშვნა დროზე",
            paragraphs: [
              "მზაობის შეფასების საუკეთესო დრო ინვესტიციის გადაწყვეტილებამდეა და არა შემდეგ. როცა კაპიტალი უკვე ჩადებულია, ორგანიზაცია მის გამართლებაზე ზეწოლის ქვეშაა — და პატიოსანი შეფასება უფრო რთული ხდება.",
              "ამიტომ გვირჩევნია შეფასება ცალკე სამუშაოდ ჩავატაროთ, მკაფიო მოცულობითა და მოკლე ვადით. ეს ერთ-ერთი ყველაზე მაღალშემოსავლიანი სავარჯიშოა საშუალო ბიზნესისთვის.",
            ],
          },
        ],
      },
      "tax-planning-mid-sized-businesses": {
        slug: "tax-planning-mid-sized-businesses",
        categoryKey: "finance",
        category: "ფინანსები",
        date: "2026-10-28",
        readingTime: "5 წთ კითხვა",
        title: "საგადასახადო დაგეგმვა საშუალო ბიზნესისთვის: საიდან დავიწყოთ",
        excerpt:
          "საგადასახადო დაგეგმვა წლის ბოლოს სავარჯიშო არ არის. კარგად გაკეთებული, ის იწყება იმით, თუ როგორ არის ბიზნესი სტრუქტურირებული და როგორ დოკუმენტირდება მისი გადაწყვეტილებები.",
        lead: "საგადასახადო დაგეგმვა წლის ბოლოს სავარჯიშო არ არის. კარგად გაკეთებული, ის იწყება იმით, თუ როგორ არის ბიზნესი სტრუქტურირებული, როგორ დოკუმენტირდება ტრანზაქციები და როგორ ფიქრობს მენეჯმენტი რისკზე — დეკლარაციის მომზადებამდე დიდი ხნით ადრე.",
        image: "/images/service-accounting.jpg",
        imageAlt: "მოწესრიგებული მაგიდა რეესტრებით, კალმით და ბრასის სანათით",
        author: {
          name: "გიორგი კაპანაძე",
          role: "ფინანსური მრჩეველის ხელმძღვანელი",
          initials: "გკ",
        },
        quote:
          "კარგი საგადასახადო დაგეგმვა მოსაწყენია: ის მკაფიო სტრუქტურებისა და დისციპლინირებული დოკუმენტაციის თანმიმდევრული შედეგია.",
        sections: [
          {
            heading: "დაიწყეთ სტრუქტურით და არა დეკლარაციით",
            paragraphs: [
              "საგადასახადო პრობლემების უმეტესობა, რასაც ვხედავთ, სტრუქტურულია და არა გამოთვლითი. ისინი წარმოიქმნება სტრუქტურიდან, რომელიც ბიზნესს აღარ შეესაბამება, დაკავშირებულ კომპანიებს შორის ტრანზაქციებიდან, რომლებიც სათანადოდ არ დოკუმენტირდა, ან პირადი და კორპორატიული ნაკადების შერევიდან, რომელთა სრულად აღდგენა აღარავის შეუძლია.",
              "სანამ რაიმეს ოპტიმიზაციას დაიწყებთ, ღირს ძირითადი კითხვის დასმა: ასახავს თუ არა იურიდიული და საკუთრების სტრუქტურა კვლავ იმას, როგორც ბიზნესი რეალურად მუშაობს? თუ არა, საგადასახადო მოპყრობა, სავარაუდოდ, გამონაკლისების სერია იქნება და არა თანმიმდევრული პოზიცია.",
            ],
          },
          {
            heading: "სამი სფერო, რომელიც ჩვეულებრივ მნიშვნელოვანია",
            paragraphs: [
              "ამ ბაზარზე საშუალო ბიზნესებისთვის სამი სფერო ქმნის ყველაზე დიდ განსხვავებას დასაცავ პოზიციასა და დაუცველ პოზიციას შორის.",
            ],
            bullets: [
              "შემოსავლისა და ხარჯების დრო — რომელ წელს აღიარდება ტრანზაქცია, შეიძლება ისეთივე მნიშვნელოვანი იყოს, როგორც მისი თანხა, მაგრამ მხოლოდ მაშინ, თუ საბაზისო დოკუმენტაცია ამ დროს ამართლებს.",
              "დაკავშირებულ მხარეებს შორის ტრანზაქციები — მართვის მოსაკრებლები, სესხები და მომსახურების გადასახადები ჯგუფის კომპანიებს შორის საჭიროებს ხელშეკრულებებს, ფასწარმოქმნის დასაბუთებასა და არსებობის მტკიცებულებას.",
              "დასაქმების სტრუქტურები — როგორ არიან ადამიანები ჩართული, ანაზღაურებული და წახალისებული, ხშირად უფრო მეტ საგადასახადო რისკს ატარებს, ვიდრე კომპანია მოელის.",
            ],
          },
          {
            heading: "რა არ უნდა აკეთოს დაგეგმვამ",
            paragraphs: [
              "საგადასახადო დაგეგმვა არ უნდა დაეყრდნოს პოზიციებს, რომელთა ახსნა ბანკისთვის, აუდიტორისთვის ან ახალი მფლობელისთვის შეუძლებელია. აგრესიული სტრუქტურები ზედაპირზე სწორედ მაშინ ამოდის, როცა ბიზნესს ამის ნაკლებად შეუძლია: დაფინანსების, დიუ-დილიგენსის ან მესაკუთრის შეცვლის დროს.",
              "სასარგებლო ტესტია კითხვა: გადაურჩებოდა თუ არა ეს პოზიცია იმას, რომ ის მარტივი ენით აღეწეროს დამოუკიდებელი პროფესიონალისთვის? თუ ახსნა ყოველ წინადადებაში დათქმებს მოითხოვს, პოზიცია, სავარაუდოდ, მდგრადი არ არის.",
            ],
          },
          {
            heading: "პრაქტიკული პირველი ნაბიჯი",
            paragraphs: [
              "დასაწყისია დოკუმენტირებული საგადასახადო პოზიცია: მოკლე დოკუმენტი, რომელიც აღწერს სტრუქტურას, ძირითად ნაკადებს, მიღებულ პოზიციებსა და მათ დამადასტურებელ მტკიცებულებებს. ის გრძელი არ უნდა იყოს, მაგრამ პატიოსანი უნდა იყოს.",
              "იქიდან დაგეგმვა კონკრეტული გადაწყვეტილებების სერიად იქცევა და არა დეკლარაციასთან წლის ბოლოს მოლაპარაკებად. ეს მენეჯმენტის დროის უკეთ გამოყენებაა და გაცილებით უკეთესი პოზიცია დასაცავად.",
            ],
          },
        ],
      },
      "hr-analytics-team-performance": {
        slug: "hr-analytics-team-performance",
        categoryKey: "people",
        category: "ადამიანები",
        date: "2026-10-15",
        readingTime: "5 წთ კითხვა",
        title: "HR ანალიტიკა: როგორ გადავაქციოთ მონაცემები გუნდის შედეგად",
        excerpt:
          "კომპანიების უმეტესობას უკვე აქვს საკმარისი ადამიანური მონაცემები უკეთესი გადაწყვეტილებებისთვის. ხარვეზი იშვიათად ტექნოლოგიაა — ხარვეზი დასმული კითხვაა.",
        lead: "კომპანიების უმეტესობას უკვე აქვს საკმარისი ადამიანური მონაცემები უკეთესი გადაწყვეტილებებისთვის. ხარვეზი იშვიათად ტექნოლოგიაა. ხარვეზი დასმული კითხვაა — და მზაობა ვიმოქმედოთ პასუხის მიხედვით.",
        image: "/images/service-hr.jpg",
        imageAlt: "ცარიელი თანამედროვე შეხვედრების სივრცე თბილი ხის სკამებითა და რბილი შუქით",
        author: { name: "ანა წიკლაური", role: "HR მრჩეველის ხელმძღვანელი", initials: "ან" },
        quote:
          "HR ანალიტიკის მიზანი არ არის სამუშაო ძალის აღწერა. მიზანია მენეჯერების გადაწყვეტილებების გაუმჯობესება.",
        sections: [
          {
            heading: "ანგარიშგებიდან გადაწყვეტილებებამდე",
            paragraphs: [
              "HR გუნდების დიდი ნაწილი აწარმოებს ყოველთვიურ ანგარიშებს, რომლებსაც არავინ იყენებს. თანამშრომლების რაოდენობა, ცვლადობა, ხარჯი — ციფრები ზუსტია და დიდწილად არარელევანტური მენეჯმენტის რეალური გადაწყვეტილებებისთვის. პრობლემა მონაცემები არ არის. პრობლემა ისაა, რომ ანგარიშგება აღწერისთვის შეიქმნა და არა არჩევანის მხარდასაჭერად.",
              "სასარგებლო ადამიანური მეტრიკა გადაწყვეტილებასთან არის დაკავშირებული. ის ცვლის იმას, რასაც ვინმე ორშაბათ დილით აკეთებს. თუ მაჩვენებელი ამ ტესტს ვერ გადის, ის დანართში უნდა იყოს და არა დაფაზე.",
            ],
          },
          {
            heading: "ოთხი მაჩვენებელი, რომელიც თავის ადგილს იმსახურებს",
            paragraphs: [
              "ეს არ არის ერთადერთი სასარგებლო მაჩვენებლები, მაგრამ საშუალო ზომის ორგანიზაციებში ისინი ყველაზე მოქმედ საუბრებს წარმოქმნიან.",
            ],
            bullets: [
              "ცვლადობა კრიტიკულ როლებში — საერთო ცვლადობა სტაბილურად შეიძლება გამოიყურებოდეს, მაშინ როცა ყველაზე მნიშვნელოვანი როლები ჩუმად ცარიელდება.",
              "პროდუქტიულობამდე დრო — რამდენ ხანს სჭირდება ახალ თანამშრომელს მოსალოდნელ დონეზე მუშაობა და სად იკარგება ეს დრო.",
              "მენეჯერის დატვირთვა და მხარდაჭერა — რამდენ ადამიანს უძღვება თითოეული მენეჯერი და აქვს თუ არა დრო და უნარი მათი განვითარებისთვის.",
              "შიდა მობილობა — საკვანძო როლების რა წილი ივსება შიგნიდან, რაც ერთ-ერთი ყველაზე მკაფიო სიგნალია იმისა, ავითარებს თუ არა ორგანიზაცია ადამიანებს.",
            ],
          },
          {
            heading: "ცრუ სიზუსტის ხაფანგი",
            paragraphs: [
              "ადამიანური მონაცემები ხმაურიანია. ჩართულობის ქულები იცვლება მიზეზებით, რომლებსაც მენეჯმენტთან ცოტა კავშირი აქვთ და ერთი კვარტალი იშვიათად ყვება ამბავს. ასეთი ციფრების ცრუ სიზუსტით წარდგენა ნდობას უნდება მთელ სავარჯიშოს.",
              "გვირჩევნია დიაპაზონები, ტენდენციები და ღიად გამოხატული გაურკვევლობა. დებულება, როგორიცაა „ინჟინერიის გუნდში ცვლადობა, სავარაუდოდ, მომდევნო ორ კვარტალში გაიზრდება, მიმდინარე ჩართულობისა და ბაზრის პირობების მიხედვით“, უფრო სასარგებლოა, ვიდრე ზუსტი პროცენტი, რომელიც იმაზე მეტ თავდაჯერებას გამოხატავს, ვიდრე მონაცემები იძლევა.",
            ],
          },
          {
            heading: "საიდან დავიწყოთ",
            paragraphs: [
              "დაიწყეთ ერთი გადაწყვეტილებით, რომლის მიღებასაც ბიზნესი აპირებს — რეორგანიზაცია, დაქირავების გეგმა, შენარჩუნების რისკი. ჰკითხეთ, რა მტკიცებულება შეცვლიდა ამ გადაწყვეტილებას და აქვს თუ არა ორგანიზაციას ის.",
              "შემდეგ ააგეთ უმცირესი შესაძლო ანალიზი, რომელიც კითხვას პასუხობს. მონაცემების რეალურ გადაწყვეტილებასთან დაკავშირების დისციპლინა უფრო ღირებულია, ვიდრე ნებისმიერი დაფა, და ის ქმნის იმ ნდობას, რომელიც შემდგომ ანალიტიკას სჭირდება.",
            ],
          },
        ],
      },
    },
    cta: {
      eyebrow: "დაიწყეთ საუბარი",
      title: "გაქვთ კითხვა, რომელზეც სტატიამ არ უპასუხა?",
      lead: "ჩვენი გუნდი მზადაა განიხილოს, როგორ ეხება ეს საკითხები თქვენს ბიზნესს.",
      primary: "დაგვიკავშირდით",
      note: "კონფიდენციალურობა გარანტირებულია",
    },
  },

  ru: {
    meta: {
      title: "Блог — OPES",
      description:
        "Практические взгляды на стратегию, финансы, учёт и людей — от команды OPES.",
    },
    hero: {
      eyebrow: "Блог",
      title: "Аналитика, которая помогает решениям.",
      lead: "Практические взгляды на стратегию, финансы, людей и решения, которые их связывают.",
      meta: "OPES · Редакция",
    },
    ui: {
      all: "Все",
      categories: { strategy: "Стратегия", finance: "Финансы", people: "Люди" },
      back: "Все статьи",
      by: "Автор",
      related: "Связанные материалы",
      readMore: "Читать статью",
      latest: "Последние статьи",
      noResults: "В этой категории пока нет статей.",
      filterLabel: "Фильтр по категории",
    },
    posts: {
      "readiness-to-grow": {
        slug: "readiness-to-grow",
        categoryKey: "strategy",
        category: "Стратегия",
        date: "2026-11-12",
        readingTime: "6 мин чтения",
        title: "Как мы оцениваем готовность бизнеса к росту",
        excerpt:
          "Рост редко начинается с новых рынков. Он начинается с ясности внутри организации — в процессах, цифрах и людях.",
        lead: "Рост редко начинается с новых рынков. Он начинается с ясности внутри организации — в процессах, цифрах и людях. Прежде чем компания вкладывает капитал и репутацию в план роста, мы проверяем, выдержит ли существующий бизнес дополнительную нагрузку.",
        image: "/images/insight-stair.jpg",
        imageAlt: "Каменная лестница с латунными перилами",
        author: { name: "Нино Беридзе", role: "Управляющий партнёр", initials: "НБ" },
        quote:
          "Рост — это не решение стараться сильнее. Это решение стать другой, более способной организацией.",
        sections: [
          {
            heading: "Вопрос за вопросом",
            paragraphs: [
              "Когда менеджмент говорит, что готов к росту, первый вопрос редко касается рынков. Он касается того, выдержит ли текущий бизнес больше объёма, сложности и риска, не сломавшись.",
              "По нашему опыту, большинство планов роста проваливаются не потому, что рыночная возможность была неверной, а потому, что организация не была спроектирована, чтобы её вынести. Процессы, работавшие в одном масштабе, становятся узкими местами в другом. Права решений, которые были неявными, становятся спорными. Отчётность, которой было достаточно, становится вводящей в заблуждение.",
            ],
          },
          {
            heading: "Четыре теста, которые мы применяем",
            paragraphs: [
              "Мы используем короткую дисциплинированную оценку. Это не анкета зрелости, а набор вопросов о том, может ли бизнес делать больше того, что уже делает, — лучше и быстрее.",
            ],
            bullets: [
              "Финансовая способность — может ли бизнес финансировать рост, не исчерпав оборотный капитал и кредитные лимиты?",
              "Операционный запас — где именно следующие 30 процентов объёма встретят ограничение: люди, системы, поставщики или пространство?",
              "Ресурс менеджмента — есть ли у руководства время и структура решений, чтобы одновременно вести сегодняшний бизнес и строить завтрашний?",
              "Качество решений — принимаются ли решения на основе надёжных цифр, на нужном уровне и с нужной скоростью?",
            ],
          },
          {
            heading: "Что даёт оценка",
            paragraphs: [
              "Результат — не балл. Это короткий список ограничений, у каждого из которых есть ответственный и цена. Иногда ответ — продолжать план роста после двух-трёх конкретных изменений. Иногда — отложить на год и укрепить фундамент.",
              "Эта ясность ценна сама по себе. План роста, выстроенный вокруг реальных ограничений, с большей вероятностью переживёт первый трудный квартал, чем план, построенный только на амбициях.",
            ],
          },
          {
            heading: "Замечание о времени",
            paragraphs: [
              "Лучший момент для оценки готовности — до инвестиционного решения, а не после. Когда капитал вложен, организация под давлением должна его оправдать, и честная оценка становится сложнее.",
              "Поэтому мы предпочитаем проводить оценку как отдельную работу с ясным объёмом и коротким сроком. Это одно из самых полезных упражнений для среднего бизнеса.",
            ],
          },
        ],
      },
      "tax-planning-mid-sized-businesses": {
        slug: "tax-planning-mid-sized-businesses",
        categoryKey: "finance",
        category: "Финансы",
        date: "2026-10-28",
        readingTime: "5 мин чтения",
        title: "Налоговое планирование для среднего бизнеса: с чего начать",
        excerpt:
          "Налоговое планирование — не упражнение конца года. Если делать его хорошо, оно начинается со структуры бизнеса и документирования решений.",
        lead: "Налоговое планирование — не упражнение конца года. Если делать его хорошо, оно начинается со структуры бизнеса, документирования сделок и того, как менеджмент думает о риске, — задолго до подготовки декларации.",
        image: "/images/service-accounting.jpg",
        imageAlt: "Аккуратный стол с реестрами, перьевой ручкой и латунной лампой",
        author: {
          name: "Гиорги Капанадзе",
          role: "Руководитель финансового консалтинга",
          initials: "ГК",
        },
        quote:
          "Хорошее налоговое планирование скучно: это последовательный результат ясных структур и дисциплинированной документации.",
        sections: [
          {
            heading: "Начните со структуры, а не с декларации",
            paragraphs: [
              "Большинство налоговых проблем, которые мы видим, структурные, а не вычислительные. Они возникают из структуры, которая больше не соответствует бизнесу, из сделок между связанными компаниями, которые не были должным образом задокументированы, или из смешения личных и корпоративных потоков, которое уже невозможно полностью восстановить.",
              "Прежде чем что-либо оптимизировать, стоит задать базовый вопрос: отражает ли юридическая структура и структура собственности то, как бизнес реально работает? Если нет, налоговый режим, вероятно, будет набором исключений, а не связной позицией.",
            ],
          },
          {
            heading: "Три области, которые обычно важны",
            paragraphs: [
              "Для среднего бизнеса на этом рынке три области создают наибольшую разницу между защищённой позицией и уязвимой.",
            ],
            bullets: [
              "Время признания доходов и расходов — год, в котором признаётся сделка, может быть так же важен, как её сумма, но только если документация поддерживает это время.",
              "Сделки со связанными сторонами — управленческие вознаграждения, займы и сервисные платежи между компаниями группы требуют договоров, обоснования цены и доказательств содержания.",
              "Структуры занятости — то, как люди привлекаются, компенсируются и стимулируются, часто несёт больше налогового риска, чем компания ожидает.",
            ],
          },
          {
            heading: "Чего планирование делать не должно",
            paragraphs: [
              "Налоговое планирование не должно зависеть от позиций, которые невозможно объяснить банку, аудитору или новому владельцу. Агрессивные структуры всплывают именно тогда, когда бизнес меньше всего может себе это позволить: при финансировании, due diligence или смене собственника.",
              "Полезный тест — спросить, выдержит ли позиция описание простым языком для независимого профессионала. Если объяснение требует оговорок в каждом предложении, позиция, вероятно, недолговечна.",
            ],
          },
          {
            heading: "Практический первый шаг",
            paragraphs: [
              "Начинать стоит с документированной налоговой позиции: короткого документа, описывающего структуру, основные потоки, занятые позиции и подтверждающие доказательства. Он не должен быть длинным, но должен быть честным.",
              "Дальше планирование становится серией конкретных решений, а не переговорами с декларацией в конце года. Это лучшее использование времени менеджмента и гораздо лучшая позиция для защиты.",
            ],
          },
        ],
      },
      "hr-analytics-team-performance": {
        slug: "hr-analytics-team-performance",
        categoryKey: "people",
        category: "Люди",
        date: "2026-10-15",
        readingTime: "5 мин чтения",
        title: "HR-аналитика: как превратить данные в результат команды",
        excerpt:
          "У большинства компаний уже достаточно данных о людях для лучших решений. Пробел редко в технологиях — он в заданном вопросе.",
        lead: "У большинства компаний уже достаточно данных о людях для лучших решений. Пробел редко в технологиях. Он в заданном вопросе — и готовности действовать по ответу.",
        image: "/images/service-hr.jpg",
        imageAlt: "Пустое современное пространство для встреч с тёплыми деревянными стульями и мягким светом",
        author: {
          name: "Ана Циклаури",
          role: "Руководитель HR-направления",
          initials: "АЦ",
        },
        quote:
          "Цель аналитики людей — не описать рабочую силу. Цель — улучшить решения, которые менеджеры о ней принимают.",
        sections: [
          {
            heading: "От отчётности к решениям",
            paragraphs: [
              "Многие HR-команды готовят ежемесячные отчёты, которыми никто не пользуется. Численность, текучесть, затраты — цифры точны и в значительной мере нерелевантны решениям, которые реально принимает менеджмент. Проблема не в данных. Проблема в том, что отчётность создавалась, чтобы описывать, а не поддерживать выбор.",
              "Полезная метрика о людях связана с решением. Она меняет то, что кто-то делает в понедельник утром. Если показатель не проходит этот тест, ему место в приложении, а не на дашборде.",
            ],
          },
          {
            heading: "Четыре показателя, которые заслуживают места",
            paragraphs: [
              "Это не единственные полезные показатели, но в средних организациях они чаще всего порождают действенные разговоры.",
            ],
            bullets: [
              "Текучесть в критических ролях — общая текучесть может выглядеть стабильной, пока самые важные роли тихо пустеют.",
              "Время до продуктивности — сколько времени новому сотруднику нужно, чтобы работать на ожидаемом уровне, и где это время теряется.",
              "Нагрузка и поддержка менеджера — сколько людей ведёт каждый менеджер и есть ли у него время и способности для их развития.",
              "Внутренняя мобильность — доля ключевых ролей, заполняемых изнутри, — один из самых ясных сигналов того, развивает ли организация людей.",
            ],
          },
          {
            heading: "Ловушка ложной точности",
            paragraphs: [
              "Данные о людях шумные. Оценки вовлечённости меняются по причинам, мало связанным с управлением, и один квартал редко рассказывает историю. Представление таких цифр с ложной точностью подрывает доверие ко всему упражнению.",
              "Мы предпочитаем диапазоны, тренды и явно выраженную неопределённость. Утверждение «текучесть в инженерной команде, вероятно, вырастет в следующие два квартала, исходя из текущей вовлечённости и рыночных условий» полезнее точного процента, который подразумевает уверенность, не поддерживаемую данными.",
            ],
          },
          {
            heading: "С чего начать",
            paragraphs: [
              "Начните с одного решения, которое бизнес собирается принять, — реорганизация, план найма, риск удержания. Спросите, какие данные изменили бы решение и есть ли они у организации.",
              "Затем постройте минимально возможный анализ, отвечающий на вопрос. Дисциплина связывать данные с реальным решением ценнее любого дашборда и создаёт доверие, необходимое для дальнейшей аналитики.",
            ],
          },
        ],
      },
    },
    cta: {
      eyebrow: "Начнём разговор",
      title: "Остался вопрос, на который статья не ответила?",
      lead: "Наша команда готова обсудить, как эти вопросы применимы к вашему бизнесу.",
      primary: "Связаться с нами",
      note: "Конфиденциальность гарантирована",
    },
  },
};
