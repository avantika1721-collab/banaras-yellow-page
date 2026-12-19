# Banaras Yellow Page

Digital yellow pages for Banaras — search businesses by name, category, or neighbourhood, and list your shop on [banarasyellowpage.com](https://banarasyellowpage.com).

## Develop locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:3456. The listings desk is at `/manage`.

Without `DATABASE_URL`, the app uses an embedded PGlite database in development (data stays on your machine).

## Deploy on Vercel

This project is zero-config for Vercel: connect the GitHub repo and deploy. `npm run build` completes even when `DATABASE_URL` is not set.

| Environment | Behavior |
|-------------|----------|
| **`DATABASE_URL` set** | Listings are stored in Postgres. Migrations run automatically after `next build` via `scripts/migrate.mjs`. |
| **`DATABASE_URL` not set** | The site builds and runs. “List your business” submissions are validated and the user is prompted to send details on WhatsApp (+91 98386 17502) with business name, category, area, phone, and plan pre-filled. |

To enable persistent listings on Vercel, add a Postgres database (e.g. Vercel Postgres) and set `DATABASE_URL` (and optionally `DATABASE_URL_UNPOOLED` for migrations).

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build + conditional migrations
- `npm run start` — serve the production build