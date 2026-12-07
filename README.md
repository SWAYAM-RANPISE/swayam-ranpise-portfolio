# The Archive — Swayam Ranpise

A cinematic archive of ideas, stories, investigations and imagination.

## Concept

Five departments. Five different worlds. One creative archive.

- **The Documentary Room** — investigative, intelligence-archive visual language for 21 documentary scripts across English, Hinglish and Marathi.
- **The Editorial Room** — newspaper and journal-inspired presentation for 10 English and Marathi articles.
- **The Brand Studio** — campaign-board presentation for 7 speculative brand concepts.
- **The Feature Film Vault** — dark theatrical presentation for 2 feature-film development dossiers.
- **The Short Film Room** — independent-cinema presentation for 2 short-film concepts and treatments.

Each department has its own palette, typography, composition and archive layout while sharing a common cinematic identity.

## Technical

- Static website: HTML, CSS and vanilla JavaScript
- Responsive layout
- Client-side search and language filters in the first three departments
- No backend or build step required
- Original manuscripts open from their Notion source pages; the site currently presents catalogue entries and department-specific archive experiences, not full manuscript text embedded locally.

## Local preview

Open `index.html` in a browser, or run:

```sh
python3 -m http.server 8000
```

## Cloudflare

The repository is intended to deploy from the `main` branch. The current Cloudflare endpoint was created as a Workers project using the Git repository integration. A commit to `main` should trigger a new deployment when that integration is active.

## Portfolio status and representation

- Advertising concepts are independent speculative studies, not commissioned, endorsed or official brand campaigns.
- The two feature-film entries are development dossiers, not completed shooting screenplays.
- The two short-film entries are concepts and treatments.
- Original manuscripts remain hosted in Notion and are opened from the archive links.
