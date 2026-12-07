# The Archive — Swayam Ranpise

A cinematic archive of ideas, stories, investigations and imagination.

## Experience

The site opens with an original cinematic title sequence, then reveals the archive homepage and five independent department rooms:

- **The Documentary Room** — 21 scripts: International English, Indian Hinglish and Indian Marathi.
- **The Editorial Room** — 10 articles: International English and Indian Marathi.
- **The Brand Studio** — 7 independent speculative campaign concepts: international and Indian brands.
- **The Feature Film Vault** — 2 feature-film development projects.
- **The Short Film Room** — 2 short-film projects.

The archive retains the line **“Not a portfolio. A world of work.”** and the **“Choose your entrance”** navigation.

## Local manuscript architecture

All 42 manuscript bodies are stored in the repository under `data/`. The browser loads a small manifest and seven JSON content batches. Manuscript reading is entirely on-site; Notion is the editorial source of record, not a runtime dependency.

- `data/manifest.json` — archive counts and content batch paths
- `data/manuscripts-01.json` … `data/manuscripts-07.json` — complete manuscript records
- `js/archive.js` — internal department routing and manuscript reader

Each manuscript record retains its source page ID and source URL as provenance metadata. Manuscripts are exported without editorial rewriting.

## Run locally

Open `index.html` in a browser or run:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Design and sound

The visual language is an original, dark, operatic cinematic treatment influenced by noir and large-scale thriller title design. It does not use Batman logos, film footage, or the copyrighted score from Christopher Nolan's trilogy. The opening is silent by default; an original ambient score can be enabled by the visitor.

## Representation

- Advertising concepts are independent speculative studies, not commissioned, endorsed or official brand campaigns.
- Feature-film entries are development dossiers, not completed shooting screenplays.
- Short-film entries are concepts and treatments.
- Manuscripts are rendered from local repository files; Notion is retained as provenance only.
