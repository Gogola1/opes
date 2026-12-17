# Pages map

## Public route families

Public pages use the `[locale]` route segment.

| Route | Source |
|---|---|
| `/{locale}` | `frontend/app/[locale]/page.tsx` |
| `/{locale}/about` | `frontend/app/[locale]/about/page.tsx` |
| `/{locale}/team` | `frontend/app/[locale]/team/page.tsx` |
| `/{locale}/services` | `frontend/app/[locale]/services/page.tsx` |
| `/{locale}/services/{slug}` | `frontend/app/[locale]/services/[slug]/page.tsx` |
| `/{locale}/news` | `frontend/app/[locale]/news/page.tsx` |
| `/{locale}/news/{slug}` | `frontend/app/[locale]/news/[slug]/page.tsx` |
| `/{locale}/blog` | `frontend/app/[locale]/blog/page.tsx` |
| `/{locale}/blog/{slug}` | `frontend/app/[locale]/blog/[slug]/page.tsx` |
| `/{locale}/contact` | `frontend/app/[locale]/contact/page.tsx` |
| `/{locale}/consultation` | `frontend/app/[locale]/consultation/page.tsx` |

## Admin route families

| Area | Routes |
|---|---|
| Authentication | `/admin/login` |
| Dashboard | `/admin` |
| Content | `/admin/pages`, `/admin/services`, `/admin/news`, `/admin/blog`, `/admin/team` |
| Operations | `/admin/inbox`, `/admin/media`, `/admin/audit` |
| Settings | `/admin/settings`, `/admin/profile`, `/admin/translations`, `/admin/users` |

Detailed page-by-page notes live in [public pages](pages/public.md) and [admin panel](pages/admin-panel.md).
