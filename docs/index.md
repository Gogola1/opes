# OPES Technical Documentation

ეს არის OPES პროექტის ერთიანი ტექნიკური ცოდნის ბაზა. დოკუმენტაცია აერთიანებს frontend-ს, backend-ს, API-ს, ადმინისტრაციულ პანელს, მონაცემთა ბაზას და ბიზნეს-პროცესებს.

## სწრაფი ნავიგაცია

| მიმართულება | რას იპოვი |
|---|---|
| [Pages](02-pages-map.md) | ყველა public და admin გვერდის რუკა |
| [Frontend](frontend/index.md) | Next.js routing, კომპონენტები და მონაცემთა მიღება |
| [Backend](backend/index.md) | Spring Boot controllers, services და security |
| [API](api/index.md) | endpoint-ები და request/response კონტრაქტები |
| [Database](database/index.md) | ცხრილები, კავშირები და migrations |
| [Architecture](architecture/system.md) | სისტემის სრული არქიტექტურა და flow-ები |

## სისტემის მოკლე სურათი

```mermaid
flowchart LR
    Browser[Browser] --> Frontend[Next.js frontend]
    Frontend --> PublicRoutes[Public routes]
    Frontend --> AdminPanel[Admin CMS panel]
    Frontend --> ApiProxy[Next.js API proxy]
    ApiProxy --> Backend[Spring Boot backend]
    Backend --> DB[(Database)]
    Backend --> Audit[Audit log]
```

## მიმდინარე მდგომარეობა

- Frontend: Next.js აპლიკაცია locale-aware public pages-ით და admin CMS-ით.
- Backend: Spring Boot API, authentication, admin modules და public content API.
- Database: Flyway migrations `V1`-დან `V5`-მდე.
- დოკუმენტაციის სტატუსი: საწყისი inventory შექმნილია; დეტალური კოდი-დონეზე აღწერები დაემატება მოდულების გავლისას.

## დოკუმენტაციის წესები

კოდის ცვლილებისას შესაბამისი დოკუმენტაციაც უნდა განახლდეს. ახალი გვერდი ემატება `docs/pages/`-ში, ახალი endpoint — `docs/api/`-ში, ხოლო ახალი ცხრილი — `docs/database/`-ში.

`Unknown` ნიშნავს, რომ ფაქტი კოდიდან ჯერ ვერ დადგინდა; ასეთი ადგილი TODO-დ უნდა დარჩეს და ვარაუდად არ უნდა ჩაიწეროს.
