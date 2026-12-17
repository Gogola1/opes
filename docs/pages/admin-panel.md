# Admin panel

The admin panel is under `frontend/app/admin/(panel)` and uses CMS components under `frontend/components/cms`.

## Functional areas

| Area | UI source | Backend area |
|---|---|---|
| Pages | `components/cms/pages` | `AdminPageController`, `AdminPageService` |
| Services | `components/cms/services` | `AdminServiceController`, `AdminServiceOfferingService` |
| News | `components/cms/news` | `AdminNewsController`, `AdminNewsService` |
| Blog | `components/cms/blog` | `AdminBlogController`, `AdminBlogService` |
| Team | `components/cms/team` | `AdminTeamController`, `AdminTeamService` |
| Inbox | admin inbox page | `AdminInboxController`, `AdminInboxService` |
| Media | `ImagePicker`, media page | `AdminMediaController`, `MediaService` |
| Audit | audit page | `AdminAuditController`, `AdminAuditService` |
| Settings | settings components | `AdminSettingsController`, `AdminSettingsService` |

## Access boundary

Login is implemented at `/admin/login`. Authentication and authorization details are documented in [backend security](../backend/security.md).

## სასწავლო მაგალითი

თუ გინდა გაიგო როგორ იშლება ერთი ადმინისტრაციული გვერდი frontend-იდან ბაზამდე, წაიკითხე [გვერდის რედაქტორი](admin-page-editor.md). ეს არის ამ პანელიდან აღებული რეალური, სრული მაგალითი.
