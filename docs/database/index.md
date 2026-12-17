# Database

Database schema evolution is represented by Flyway migrations under `backend/src/main/resources/db/migration`.

Current migration sequence:

- `V1__schema.sql`
- `V2__reference_seed.sql`
- `V3__content_fields.sql`
- `V4__content_seed.sql`
- `V5__ui_seed.sql`

See [schema](schema.md) and [migrations](migrations.md).
