# გვერდის რედაქტორი — სრული მაგალითი

ეს დოკუმენტი ხსნის სურათზე ნაჩვენებ ადმინისტრაციულ გვერდს: **„გვერდები → კონკრეტული გვერდის რედაქტირება“**. მისი მიზანია, კოდის გახსნის გარეშე გაიგო:

- რას ცვლის ეს ეკრანი;
- სად ინახება თითოეული ველი;
- რა ხდება „შენახვის“ დაჭერისას;
- რომელ ადამიანს უნდა მისცე დავალება, თუ ფუნქციის შეცვლა გინდა.

> ეს არ არის ზოგადი აღწერა — ქვემოთ მოცემული ინფორმაცია აღებულია OPES-ის მიმდინარე frontend, backend და database კოდიდან.

## 1. რას მართავს ეს გვერდი

ეს არის CMS-ის რედაქტორი **საჯარო ვებგვერდის ერთ-ერთი გვერდისთვის** — მაგალითად `about`, `home` ან სხვა წინასწარ შექმნილი გვერდი.

ადმინისტრატორი აქედან მართავს:

1. გვერდის სტატუსს — გამოქვეყნებულია, draft-ია თუ არქივშია;
2. გვერდების დალაგების რიგს;
3. სოციალურ ქსელში გაზიარების preview სურათს (Open Graph image);
4. გვერდის სათაურს, URL-ს, ტექსტს და SEO მონაცემებს სამ ენაზე;
5. გვერდზე გამოსაჩენ სექციებსა და მათი შიგნით არსებულ პუნქტებს.

## 2. სად იხსნება

| საკითხი | მნიშვნელობა |
|---|---|
| ადმინისტრაციული URL | `/admin/pages/{id}` |
| მაგალითი | `/admin/pages/1` |
| გვერდების სია | `/admin/pages` |
| ვინ იყენებს | ავტორიზებული ადმინისტრატორი |
| საწყისი frontend ფაილი | `frontend/app/admin/(panel)/pages/[id]/page.tsx` |
| backend API | `/api/admin/pages/{id}` |

`{id}` არის ბაზაში არსებული გვერდის რიცხვითი იდენტიფიკატორი. მაგალითად, URL-ში `1` ნიშნავს `pages.id = 1` ჩანაწერს.

## 3. გვერდის სრული გზა — ეკრანიდან ბაზამდე

```mermaid
flowchart LR
    A[ადმინისტრატორი ხსნის<br/>/admin/pages/1] --> B[Next.js PageEditor]
    B -->|GET /api/admin/pages/1| C[AdminPageController]
    C --> D[AdminPageService]
    D --> E[(pages და დაკავშირებული ცხრილები)]
    E --> D --> C --> B
    B --> F[ფორმა ეკრანზე]
    F -->|შენახვა| B
    B -->|PUT /api/admin/pages/1| C
    C --> D
    D --> E
    D --> G[(audit_log)]
```

მარტივი ენით: ეკრანი იღებს გვერდის მთელ კონტენტს API-დან, აჩვენებს ფორმად და შენახვისას იმავე API-ს უბრუნებს შეცვლილ მონაცემებს.

## 4. რა ხდება გვერდის გახსნისას

როცა ადმინი ხსნის `/admin/pages/1`-ს, frontend აგზავნის ორ ნაბიჯად მუშაობას:

```mermaid
sequenceDiagram
    participant A as ადმინისტრატორი
    participant F as ადმინისტრაციული UI
    participant API as ადმინისტრაციული API
    participant S as AdminPageService
    participant DB as მონაცემთა ბაზა

    A->>F: ხსნის /admin/pages/1
    F->>API: GET /api/admin/pages/1
    API->>S: get(1)
    S->>DB: კითხულობს page, translations, sections, items
    DB-->>S: გვერდის სრული მოდელი
    S-->>API: PageView JSON
    API-->>F: 200 OK
    F-->>A: აჩვენებს შევსებულ ფორმას
```

თუ `id` არ არსებობს, backend აბრუნებს "Page not found" შეცდომას და ეკრანი აჩვენებს შეცდომის ბლოკს ხელახლა ცდის ღილაკით.

## 5. სქრინზე ნაჩვენები ველები

### 5.1 პარამეტრები

| ველი ეკრანზე | რას მართავს | სად ინახება | მნიშვნელოვანი წესი |
|---|---|---|---|
| **სტატუსი** | გვერდის მდგომარეობა | `pages.status` | დასაშვებია `draft`, `published`, `archived` |
| **დალაგების რიგი** | სიებში/მართვის პანელში თანმიმდევრობა | `pages.sort_order` | პატარა რიცხვი ადრე მოდის |
| **გამოქვეყნდა** | პირველად გამოქვეყნების დრო | `pages.published_at` | ეკრანზე მხოლოდ წასაკითხად ჩანს |
| **Open Graph სურათი** | Facebook/LinkedIn და სხვა გაზიარების preview სურათი | `pages.og_image_id → media.id` | სურათის წაშლისას კავშირი ხდება `NULL` |

### სტატუსის რეალური ქცევა

```mermaid
stateDiagram-v2
    [*] --> draft
    draft --> published: ადმინისტრატორი ირჩევს „გამოქვეყნებული“ და ინახავს
    published --> draft: სტატუსის შეცვლა და შენახვა
    published --> archived: სტატუსის შეცვლა და შენახვა
    archived --> draft: სტატუსის შეცვლა და შენახვა
```

როცა გვერდი პირველად გადადის `published` მდგომარეობაში და `published_at` ცარიელია, backend ავტომატურად წერს მიმდინარე UTC დროს. UI-დან ეს თარიღი ხელით არ იცვლება: ველი disabled-ია და მხოლოდ ინფორმაციისთვისაა.

### 5.2 გვერდის ტექსტები

ტექსტები არსებობს სამ ენაზე: ქართული (`ka`), ინგლისური (`en`) და რუსული (`ru`). თითო ენას საკუთარი ჩანაწერი აქვს `page_translations` ცხრილში.

| ველი | დანიშნულება | სად ინახება |
|---|---|---|
| სათაური | გვერდის მთავარი სათაური | `page_translations.title` |
| URL სეგმენტი | მისამართის ბოლო ნაწილი, მაგალითად `about` | `page_translations.slug` |
| შესავალი ტექსტი | მოკლე intro ტექსტი | `page_translations.lead` |
| ძირითადი ტექსტი (HTML) | გვერდის მთავარი rich text შიგთავსი | `page_translations.body_html` |
| SEO სათაური | browser/search title-ის override | `page_translations.meta_title` |
| SEO აღწერა | search result/social description | `page_translations.meta_description` |

### URL სეგმენტი — რატომ არის მნიშვნელოვანი

თუ ქართულ ჩანართში URL სეგმენტია `about`, საჯარო მისამართი სავარაუდოდ იქნება:

```text
/ka/about
```

იგივე URL ერთ ენაში მხოლოდ ერთ გვერდს შეიძლება ჰქონდეს: ბაზაში არსებობს unique index `UX_page_translations_slug(locale_code, slug)`.

## 6. სექციები — რას ნიშნავს ქვედა ნაწილი

გვერდი მარტო ერთი ტექსტი არ არის. ის შედგება სექციებისგან: hero, ტექსტური ბლოკი, ბარათების სია, ციტატა და სხვ. მათი კონკრეტული ვიზუალური გამოყენება დამოკიდებულია საჯარო frontend-ის შესაბამის კომპონენტზე.

```mermaid
flowchart TB
    P[გვერდი] --> T[გვერდის ტექსტი<br/>სამ ენაზე]
    P --> S1[სექცია 1]
    P --> S2[სექცია 2]
    P --> SN[სექცია N]
    S1 --> ST[სექციის ტექსტი<br/>სამ ენაზე]
    S1 --> I1[პუნქტი 1]
    S1 --> I2[პუნქტი 2]
    I1 --> IT[პუნქტის ტექსტი<br/>სამ ენაზე]
```

### თითოეულ სექციაში

| ველი | დანიშნულება | ბაზის ველი |
|---|---|---|
| სექციის კოდი | ტექნიკური, უნიკალური სახელწოდება — მაგალითად `hero` | `page_sections.section_key` |
| სექციის ტიპი | frontend-ისთვის სექციის სახეობა — მაგალითად `text` | `page_sections.section_type` |
| ბმულის მისამართი | სექციის მოქმედების URL | `page_sections.link_path` |
| ხილვადი საიტზე | სექციის გამოჩენა/დამალვა | `page_sections.is_visible` |
| სექციის სურათი | კონკრეტული section-ის image | `page_sections.image_id → media.id` |
| სექციის ტექსტები | სათაური, ტექსტი, quote, alt ტექსტი და სხვა | `page_section_translations` |

სექციების `↑` და `↓` ღილაკები ცვლიან რიგს. შენახვისას frontend თავად ანიჭებს მათ `sortOrder`-ს: პირველი არის `0`, მეორე `1` და ასე შემდეგ.

### სექციის პუნქტები

პუნქტი არის სექციის ქვედა ელემენტი — მაგალითად ბარათი, სტატისტიკა, სერვისის მოკლე აღწერა ან ჩამონათვალის ერთეული.

პუნქტს აქვს:

- ნომერი/label;
- ხილვადობის სტატუსი;
- ბმული;
- სამენოვანი სათაური, ტექსტი, ბმულის წარწერა და ტეგები.

სექციის წაშლა ნიშნავს: შესაბამისი სექცია და მისი ყველა პუნქტი გაქრება გვერდიდან შენახვის მომენტში.

> გაფრთხილება: კოდში `orphanRemoval = true` გამოიყენება. ამიტომ როცა შენახვისას სექცია ან პუნქტი payload-ში აღარ იგზავნება, JPA მას ბაზიდანაც შლის. ეს მოქმედება აღსადგენი არ არის, თუ ბექაფი/ვერსია არ გაქვთ.

## 7. „შენახვა“ — ზუსტად რა ხდება

შენახვის ღილაკი აქტიური ხდება მხოლოდ მაშინ, როცა ფორმაში რამე შეიცვალა. გვერდიდან გასვლისას, შეუნახავი ცვლილებების შემთხვევაში, browser გაფრთხილებას აჩვენებს.

```mermaid
sequenceDiagram
    participant A as ადმინისტრატორი
    participant UI as PageEditor
    participant API as PUT /api/admin/pages/{id}
    participant S as AdminPageService
    participant DB as DB
    participant L as audit_log

    A->>UI: ცვლის ველებს და აჭერს შენახვას
    UI->>API: PageUpsert JSON
    API->>S: update(id, request)
    S->>S: ამოწმებს სტატუსს და სექციებს
    S->>DB: ანახლებს page + translations
    S->>DB: ამატებს/აახლებს/შლის sections და items
    S->>L: წერს page.updated audit event-ს
    DB-->>S: შენახული გვერდი
    S-->>UI: 200 OK + განახლებული მონაცემი
    UI-->>A: „გვერდი შენახულია“
```

### მოთხოვნის რეალური ფორმა

Frontend ამ სტრუქტურას აგზავნის. ეს არის შემოკლებული, გასაგები მაგალითი:

```json
{
  "status": "published",
  "sortOrder": 1,
  "ogImageId": 12,
  "translations": {
    "ka": {
      "title": "სტრატეგია, რომელიც სტაბილურ ზრდამდე მიგიყვანს",
      "slug": "about",
      "lead": "მოკლე შესავალი",
      "bodyHtml": "<p>ძირითადი ტექსტი</p>",
      "metaTitle": "OPES — ჩვენს შესახებ",
      "metaDescription": "კომპანიის მოკლე SEO აღწერა"
    }
  },
  "sections": [
    {
      "id": 8,
      "sectionKey": "hero",
      "sectionType": "text",
      "sortOrder": 0,
      "visible": true,
      "imageId": 15,
      "linkPath": "/ka/services",
      "translations": { "ka": { "title": "..." } },
      "items": []
    }
  ]
}
```

API მოთხოვნა არის:

```http
PUT /api/admin/pages/{id}
Content-Type: application/json
```

## 8. Backend-ის გადაწყვეტილებები და ბიზნეს-წესები

| წესი | სად სრულდება | შედეგი |
|---|---|---|
| უცნობი გვერდის id | `AdminPageService.load` | 404 / "Page not found" |
| არასწორი სტატუსი | `AdminSupport.parseEnum` | მიმდინარე სტატუსი ნარჩუნდება ან backend validation-ის წესით მუშავდება |
| ახალი section `id`-ის გარეშე | `applySections` | იქმნება ახალი სექცია |
| არსებული section `id`-ით | `applySections` | განახლდება შესაბამისი სექცია |
| payload-დან გამქრალი section | `orphanRemoval` | წაიშლება section და მისი შვილები |
| უცნობი section id | `applySections` | 400 / "Unknown section" |
| გვერდის განახლება | `AuditService` | `audit_log`-ში იწერება `page.updated` |

## 9. მონაცემთა ბაზის რუკა

```mermaid
erDiagram
    PAGES ||--o{ PAGE_TRANSLATIONS : "აქვს ენები"
    PAGES ||--o{ PAGE_SECTIONS : "შეიცავს"
    MEDIA o|--o{ PAGES : "არის OG სურათი"
    PAGE_SECTIONS ||--o{ PAGE_SECTION_TRANSLATIONS : "აქვს ენები"
    PAGE_SECTIONS ||--o{ PAGE_SECTION_ITEMS : "შეიცავს"
    MEDIA o|--o{ PAGE_SECTIONS : "არის სექციის სურათი"
    PAGE_SECTION_ITEMS ||--o{ PAGE_SECTION_ITEM_TRANSLATIONS : "აქვს ენები"
    LOCALES ||--o{ PAGE_TRANSLATIONS : "განსაზღვრავს ენას"
    LOCALES ||--o{ PAGE_SECTION_TRANSLATIONS : "განსაზღვრავს ენას"
    LOCALES ||--o{ PAGE_SECTION_ITEM_TRANSLATIONS : "განსაზღვრავს ენას"
```

მთავარი ცხრილები:

| ცხრილი | რას ინახავს |
|---|---|
| `pages` | გვერდის ტექნიკური ინფორმაცია, სტატუსი, რიგი, გამოქვეყნების დრო, OG სურათი |
| `page_translations` | გვერდის სათაური, slug, ტექსტი და SEO თითო ენაზე |
| `page_sections` | გვერდის შემადგენელი სექციები |
| `page_section_translations` | სექციების ტექსტები თითო ენაზე |
| `page_section_items` | სექციაში არსებული პუნქტები |
| `page_section_item_translations` | პუნქტების ტექსტები თითო ენაზე |
| `media` | ატვირთული სურათების ჩანაწერები |
| `audit_log` | ვინ და როდის შეცვალა გვერდი |

## 10. ვის რა დავალება უნდა მისცე

| სურვილი | პასუხისმგებელი მხარე | რა უნდა შეიცვალოს |
|---|---|---|
| გვერდის სათაურის ან ტექსტის შეცვლა | კონტენტ მენეჯერი | ამ ეკრანის ენობრივ ჩანართებში |
| ახალი სექციის დამატება უკვე მხარდაჭერილი ტიპით | კონტენტ მენეჯერი | „+ სექცია“, ტექნიკური key/type შეთანხმებით |
| ახალი ვიზუალური ტიპის სექცია | frontend + backend ანალიტიკოსი | `sectionType`-ის მნიშვნელობა, საჯარო renderer და მონაცემის კონტრაქტი |
| ახალი ენის დამატება | backend + frontend | `locales`, CMS locale list, ფორმები და public routing |
| გამოქვეყნების თარიღის ხელით მართვა | backend + frontend | UI-ში editable field და payload-ში `publishedAt` |
| გვერდის წაშლის ფუნქცია | backend + frontend + ანალიტიკოსი | ამ editor-ს delete endpoint/ღილაკი არ აქვს; საჭიროა ბიზნეს-წესების განსაზღვრა |
| SEO ველების გაფართოება | frontend + backend + SEO | translations DTO/entity/schema და metadata rendering |

## 11. მოკლე ინსტრუქცია არატექნიკური მომხმარებლისთვის

1. გახსენი **გვერდები** და აირჩიე სასურველი გვერდი.
2. ჯერ აირჩიე ენა: ქართული, English ან Русский.
3. შეცვალე სათაური, URL სეგმენტი და ტექსტი.
4. თუ გინდა გვერდი გამოჩნდეს, სტატუსად მიუთითე **გამოქვეყნებული**.
5. თუ ცვლი სექციებს, არ წაშალო სექცია დაუფიქრებლად — შენახვის შემდეგ ის და მისი პუნქტები ბაზიდანაც წაიშლება.
6. დააჭირე **„ცვლილებების შენახვას“**.
7. შეამოწმე შესაბამისი საჯარო URL თითოეულ ენაზე.

## 12. კოდის საწყისი წერტილები დეველოპერისთვის

- Frontend editor: `frontend/app/admin/(panel)/pages/[id]/page.tsx`
- Section UI: `frontend/components/cms/pages/SectionEditor.tsx`
- Field definitions: `frontend/components/cms/pages/model.ts`
- API controller: `backend/src/main/java/ge/opes/api/web/admin/AdminPageController.java`
- ბიზნეს-ლოგიკა: `backend/src/main/java/ge/opes/api/admin/AdminPageService.java`
- Domain model: `backend/src/main/java/ge/opes/api/domain/Page.java`
- Schema: `backend/src/main/resources/db/migration/V1__schema.sql`

## 13. შემოწმების checklist ცვლილების შემდეგ

- [ ] ყველა საჭირო ენის title და slug შევსებულია.
- [ ] სტატუსი სწორია (`draft`/`published`/`archived`).
- [ ] შესაბამისი OG სურათი არჩეულია.
- [ ] სექციების რიგი სწორია.
- [ ] დამალული სექციები შემთხვევით არ არის მონიშნული როგორც visible.
- [ ] საჯარო გვერდი სამივე ენაზე მუშაობს.
- [ ] ახალი ან შეცვლილი URL სხვა გვერდს არ ემთხვევა იმავე ენაში.
- [ ] audit log-ში ჩანს ცვლილება.
