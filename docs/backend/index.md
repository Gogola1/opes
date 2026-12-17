# Backend

The backend is a Spring Boot application under `backend/`.

## Main packages

- `web/publicapi`: public content and form controllers.
- `web/admin`: authenticated CMS controllers.
- `auth`: authentication and bootstrap behavior.
- `admin`: domain services used by the admin API.
- `domain`: entities, enums and persistence concepts.
- `error`: API exception types and global handling.
- `security`: security helpers.
- `audit`: audit logging.

The application entry point is `ge.opes.api.OpesApiApplication`.
