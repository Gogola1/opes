# Project overview

## Repository layout

| Directory | Responsibility |
|---|---|
| `frontend/` | Next.js public website, admin UI, CMS proxy routes |
| `backend/` | Spring Boot API, domain model, services and security |
| `database/` | Database-related project assets |
| `screenshots/` | UI verification screenshots |

## Main technology boundaries

```mermaid
flowchart TB
    UI[frontend/app and frontend/components]
    Proxy[frontend/app/api and lib/cms]
    Controllers[backend web controllers]
    Services[backend admin/public/auth services]
    Domain[backend domain entities]
    Migrations[backend db migrations]
    DB[(Relational database)]
    UI --> Proxy
    Proxy --> Controllers
    Controllers --> Services
    Services --> Domain
    Domain --> DB
    Migrations --> DB
```

## Source of truth

- Routes are discovered from `frontend/app/**/page.tsx` and `route.ts`.
- API behavior is implemented under `backend/src/main/java/ge/opes/api/web`.
- Domain and persistence concepts are represented under `backend/src/main/java/ge/opes/api/domain`.
- Schema changes are represented by `backend/src/main/resources/db/migration`.
