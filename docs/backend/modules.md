# Controllers and services

## Public modules

Public controllers include page, service, team, news, blog, site and form controllers under `web/publicapi`.

## Admin modules

Admin controllers include users, team, settings, services, references, pages, news, media, inbox, blog and audit.

Each module should be documented with this contract:

```text
Controller -> DTO/request validation -> Service -> Domain/repository -> Database
```

Detailed endpoint contracts belong in `docs/api/`.
