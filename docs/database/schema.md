# Tables and relations

The domain model is under `backend/src/main/java/ge/opes/api/domain`. Current domain concepts include users, roles, refresh tokens, password reset tokens, pages, services, team members, news, blog posts, site settings, redirects, consultation requests and audit logs.

The authoritative column-level schema is the SQL in `backend/src/main/resources/db/migration/V1__schema.sql` and subsequent migrations. This page will be expanded from those files so that no inferred columns are presented as facts.

```mermaid
erDiagram
    APP_USER ||--o{ AUDIT_LOG : creates
    APP_USER ||--o{ REFRESH_TOKEN : owns
    APP_USER }o--o{ ROLE : has
    PAGE ||--o{ PAGE_TRANSLATION : has
    SERVICE_OFFERING ||--o{ SERVICE_TRANSLATION : has
```

The diagram is intentionally partial until every relationship is verified against the migrations.
