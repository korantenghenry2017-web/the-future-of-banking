# Dating App Starter

This repo is a Next.js (App Router) + TypeScript + Tailwind starter with NextAuth and Prisma (PostgreSQL).

## Quickstart

1. Copy envs and edit values:

```bash
cp .env.example .env
```

2. Start Postgres locally:

```bash
docker compose up -d db
```

3. Generate Prisma client and run migrations:

```bash
pnpm prisma migrate dev --name init
```

4. Start the dev server:

```bash
pnpm dev
```

Visit http://localhost:3000

## Notes
- NextAuth providers are conditionally enabled based on env vars (Email, GitHub, Google).
- Prisma client is generated to `src/generated/prisma` and ignored by git.
