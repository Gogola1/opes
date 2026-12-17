# Authentication and security

Authentication code is located under `backend/src/main/java/ge/opes/api/auth` and security helpers under `.../security`.

The frontend login route is `/admin/login`. The admin API must be treated as an authenticated boundary; every new admin endpoint must document its required role or permission and its unauthenticated response.

## Security checklist

- Never document or commit real credentials.
- Keep local configuration values out of public documentation.
- Document token/session lifecycle from the implementation.
- Add audit behavior for sensitive administrative operations.
- Verify authorization at the backend boundary, not only in the UI.
