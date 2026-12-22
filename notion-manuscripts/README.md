# Notion manuscript integration

Append-only companion files for the original Gotham portfolio. No existing HTML, CSS, or JavaScript file is modified.

## Imported manuscripts: 42

- 11 International English YouTube documentaries
- 7 Indian Hinglish YouTube documentaries
- 3 Indian Marathi YouTube documentaries
- 5 English editorial articles
- 5 Marathi editorial articles
- 7 Notion brand campaign manuscripts
- 4 user-supplied 30-second campaign shooting scripts (Durex India, NFL, Tubi and Trojan)
- 4 film screenplays

The manuscript bodies were exported from the individual Notion pages linked by the portfolio's archive pages. The loader converts Notion presentation tags to the lightweight Markdown format consumed by the existing reader.

## Separate preview entry point

A separate `index-notion.html` preview page is included. It uses the recovered beige editorial portfolio source as its base and adds a complete searchable manuscript archive with category filters and an in-page reader. The original source file is not modified.

The preview requires these companion files at the repository root: `styles.css` and `script.js`. The manuscript loader is referenced by `index-notion.html` and loads the eight content batches from `notion-manuscripts/` in sequence.

Open `index-notion.html` to test the separate archive experience. The original `index.html` entry point remains untouched.

## Not yet in Notion

The four 30-second shooting scripts supplied directly by the user are included in `brand-campaigns-30s-dec-2026.js`. The new Durex India script replaces the older Durex content under the existing project key; it is not a second Durex listing. NFL, Tubi and Trojan use the existing archive project keys. These four scripts are user-supplied portfolio manuscripts and are not represented as Notion exports.

## Release status

This is a preview integration only. Test the separate entry point before merging or deploying.