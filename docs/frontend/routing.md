# Routing and locales

Public content routes are nested under `[locale]`, while admin routes are under `app/admin` and are not locale-prefixed.

The route inventory is maintained in [Pages map](../02-pages-map.md).

## Route-handler boundary

Frontend route handlers include:

- `app/api/cms/[...path]/route.ts`
- `app/api/cms/auth/login/route.ts`
- `app/api/cms/auth/logout/route.ts`
- `app/api/public/media/[...path]/route.ts`

These handlers form the browser-facing boundary to CMS and media operations.
