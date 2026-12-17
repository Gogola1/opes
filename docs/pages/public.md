# Public pages

Public pages are rendered from `frontend/app/[locale]`. Content is consumed through the content helpers and CMS/API integration under `frontend/lib/content` and `frontend/lib/cms`.

## Page groups

- Home: composed sections in `frontend/components/home/`.
- About and team: company and team content.
- Services: listing and slug detail pages.
- News and blog: listing and slug detail pages.
- Contact and consultation: public forms.

## Investigation template

For every public page, document:

1. route and locale behavior;
2. page component and child components;
3. data source and API call;
4. loading, empty and error behavior;
5. SEO metadata;
6. form validation and submission behavior;
7. backend endpoint and database tables.
