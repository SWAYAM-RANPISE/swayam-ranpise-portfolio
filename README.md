# Swayam Ranpise — Interactive Portfolio Platform

A cinematic portfolio platform for documentary scripts, editorial writing, commercial campaigns and film projects.

## Portfolio structure

The public archive contains 42 complete manuscripts, grouped into four disciplines and nine subsections:

| Discipline | Subsections | Works |
| --- | --- | ---: |
| YouTube documentary scripts | International English (11), Indian Hinglish (7), Indian Marathi (3) | 21 |
| Brand advertising | International (4), Indian (3) | 7 |
| Editorial articles | English (5), Marathi (5) | 10 |
| Film scripts | Feature films (2), Short films (2) | 4 |

The homepage's **Selected Work** area contains only the four discipline entry points. Each subsection lists its complete works, and every title opens the full manuscript reader. Manuscript text and the seven source JSON batches are preserved without rewriting.

## Platform architecture
- **Frontend:** React 19 + Vite; cinematic archive, search, manuscript reader, storyboard lightbox and responsive navigation.
- **Backend:** Cloudflare Workers REST API (`src/worker.js`).
- **Database:** Cloudflare D1 / SQLite (`migrations/0001_initial.sql`).
- **Static assets:** Cloudflare Workers Static Assets, with the original storyboard assets and manuscript JSON used for first-run database seeding.
- **Analytics:** D1 page-view events and aggregate analytics endpoint.
- **Contact:** Validated inquiry endpoint; submissions are stored in D1.
- **Fallback:** GitHub Pages build continues to serve the original local JSON archive if the API is unavailable.

## API
- `GET /api/health` — API and database health.
- `GET /api/works` — searchable archive. On first request, the Worker imports the seven existing JSON batches into D1.
- `GET /api/works/:id` — single manuscript.
- `POST /api/events` — records a page-view event.
- `GET /api/analytics/summary` — aggregate views, visitors, daily views and popular pages.
- `POST /api/contact` — validates and stores a project inquiry.
- `GET /api/admin/messages` — private inbox; requires `Authorization: Bearer <ADMIN_TOKEN>`.

## Local development
```bash
npm install
npm run dev
```

The Vite dev server uses the original JSON archive fallback. To exercise the Worker and D1 locally, create a local D1 database and run the migrations:
```bash
npx wrangler d1 create swayam-portfolio-db --local
npm run db:migrate:local
npm run build
npx wrangler dev
```

## Cloudflare production setup
1. In Cloudflare Dashboard, open **Workers & Pages → D1 SQL Database** and create a database named `swayam-portfolio-db`.
2. Copy its database UUID into `wrangler.jsonc`, replacing `REPLACE_WITH_D1_DATABASE_ID`.
3. Apply the schema: `npm run db:migrate:remote`.
4. In the existing Worker build settings, set:
   - Root directory: `/`
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
5. In Worker Settings → Variables and Secrets, add a secret named `ADMIN_TOKEN` with a long random value. Keep it private; it protects the inquiry inbox.
6. Connect the GitHub repository and deploy the `emergent-visual-rebuild` branch as a preview first. Production should remain on the current live branch until desktop/mobile QA is complete.

The Worker serves the built frontend and handles `/api/*` on the same origin. Do not use `npx wrangler preview` as the production deploy command.

## GitHub Pages compatibility
The existing Pages workflow sets `GITHUB_PAGES=true` so the repository can continue to build at its project subpath. The Cloudflare build uses the root path.

## Database tables
- `works`: complete manuscript records, imported without rewriting their body text.
- `analytics_events`: page-view event history and session identifiers.
- `contact_messages`: validated inquiry submissions.

## Content integrity
The existing 42 works remain in the seven JSON batches and are used as the source of truth for the initial D1 import. The 28 storyboard assets remain in `public/storyboards`. The UI does not rewrite manuscript content.