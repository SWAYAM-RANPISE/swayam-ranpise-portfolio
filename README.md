# Swayam Ranpise — Portfolio

A responsive, static writing portfolio built with HTML, CSS and vanilla JavaScript.

## Included
- Single-page editorial portfolio with responsive layout
- Searchable and filterable archive of 42 work entries
- Direct links to original Notion manuscripts
- Clear labelling for speculative advertising concepts and film development stages
- Contact links and LinkedIn profile

## Local preview
Open `index.html` in a browser, or run `python3 -m http.server 8000`.

## Cloudflare Pages (Git integration)
1. In Cloudflare, open Workers & Pages → Create application → Pages → Connect to Git.
2. Select `SWAYAM-RANPISE/swayam-ranpise-portfolio` and branch `main`.
3. Framework preset: None. Build command: leave blank. Build output directory: `/` (or `.`, depending on dashboard validation).
4. Save and deploy. Future pushes to `main` trigger deployments.

The portfolio links to source manuscripts hosted in Notion; those pages must remain publicly accessible for visitors.
