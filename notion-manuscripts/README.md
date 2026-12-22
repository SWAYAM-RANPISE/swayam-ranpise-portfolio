# Notion manuscript integration

Append-only companion files for the original Gotham portfolio. No existing HTML, CSS, or JavaScript file is modified.

## Imported manuscripts: 42

- 11 International English YouTube documentaries
- 7 Indian Hinglish YouTube documentaries
- 3 Indian Marathi YouTube documentaries
- 5 English editorial articles
- 5 Marathi editorial articles
- 7 brand campaign manuscripts
- 4 film screenplays

The manuscript bodies were exported from the individual Notion pages linked by the portfolio's archive pages. The loader converts Notion presentation tags to the lightweight Markdown format consumed by the existing reader.

## Enable without changing the original file

1. Keep the original six website files together.
2. Copy the original HTML and name the copy `index-notion.html`.
3. In that copy only, add this single line immediately after the existing `<script src="scripts.js"></script>` line:

```html
<script src="notion-manuscripts/loader.js"></script>
```

4. Keep the `notion-manuscripts/` folder beside `index-notion.html`.
5. Open `index-notion.html`. The loader imports the seven content batches in sequence, normalizes the manuscript formatting, and refreshes the current route after import.

The original HTML and original manuscript files remain untouched.

## Not yet in Notion

Trojan, Tubi and NFL were not found as individual manuscript pages in the connected Notion archive during this export. They are intentionally not fabricated or inserted. Once their full manuscripts exist in Notion, they can be added to this integration.

## Release status

This is a preview integration only. Test the separate entry point before merging or deploying.