# Engineering and documentation guide

## Run locally

From the project root:

```powershell
cd C:\Projects\OPES
mkdocs serve
```

Open `http://127.0.0.1:8000`.

## Update rules

- New route: update `docs/02-pages-map.md` and the relevant page document.
- New API endpoint: update `docs/api/` and link it from the owning module.
- New database table or migration: update `docs/database/`.
- New architecture decision: add a file under `docs/decisions/`.
- Completed work: update `docs/changelog/`.

## Validation

Use `mkdocs build --strict` before publishing or merging documentation changes.
