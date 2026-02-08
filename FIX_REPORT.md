# Prisma Client Initialization Fix

The `PrismaClientInitializationError` has been resolved.

## Root Cause
Prisma 7's new configuration system (`your_project/prisma.config.ts`) introduced a breaking change where `datasources` cannot be passed to the `PrismaClient` constructor in the same way, and the `url` property is no longer supported directly in `schema.prisma`.

## Changes Applied

1.  **Driver Adapter**: Switched to using the `@prisma/adapter-pg` driver adapter.
    -   Installed `pg` and `@prisma/adapter-pg`.
    -   Updated `src/prisma/prisma.service.ts` to instantiate `PrismaPg` with a `pg.Pool` and pass it to the verification.

2.  **Environment Config**: verified loading of `.env`.
    -   Installed `@nestjs/config`.
    -   Added `ConfigModule.forRoot({ isGlobal: true })` to `src/app.module.ts`.

## How to Run

1.  Ensure your database is running and `DATABASE_URL` is correct in `.env`.
2.  If you have database drift (schema mismatch), run:
    ```bash
    npx prisma migrate reset
    ```
3.  Start the app:
    ```bash
    npm run start:dev
    ```
