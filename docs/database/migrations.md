# Migrations

Flyway migration files are executed in version order. Any schema change must be introduced through a new migration; existing applied migrations should not be edited without an explicit recovery plan.

Before merging a migration, document:

- affected tables;
- new or changed constraints;
- data backfill or seed behavior;
- rollback/recovery considerations;
- corresponding backend and frontend changes.
