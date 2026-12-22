# Notion manuscript integration

This is an append-only companion integration for the original Gotham portfolio. It does not edit or replace the original `index.html`, `scripts.js`, or `scripts-01.js`–`scripts-04.js`.

## Files

- `youtube-english.js`: 11 international English documentary manuscripts
- `youtube-hinglish.js`: 7 Indian Hinglish documentary manuscripts
- `youtube-marathi.js`: 3 Marathi documentary manuscripts
- `editorial-english.js`: 5 English articles
- `editorial-marathi.js`: 5 Marathi articles
- `brand-campaigns.js`: 7 campaign manuscripts
- `film-screenplays.js`: 4 film manuscripts
- `loader.js`: normalizes Notion rich-text markup and places each body in the existing `window.SCRIPTS` registry

The import contains 42 individual Notion manuscripts. The bodies are preserved as exported from their Notion pages; the loader only converts Notion presentation tags into the simple Markdown format understood by the existing reader.

## How to enable without altering the original file

1. Keep the original six website files together.
2. Make a separate copy of the original HTML called `index-notion.html`.
3. In that copy only, add these script tags immediately after the existing `<script src="scripts.js"></script>` line, and before the inline `window.PORTFOLIO` data block:

```html
<script src="notion-manuscripts/youtube-english.js"></script>
<script src="notion-manuscripts/youtube-hinglish.js"></script>
<script src="notion-manuscripts/youtube-marathi.js"></script>
<script src="notion-manuscripts/editorial-english.js"></script>
<script src="notion-manuscripts/editorial-marathi.js"></script>
<script src="notion-manuscripts/brand-campaigns.js"></script>
<script src="notion-manuscripts/film-screenplays.js"></script>
<script src="notion-manuscripts/loader.js"></script>
```

4. Keep the `notion-manuscripts/` directory beside `index-notion.html`, and open the new copy. The original file remains unchanged.

## Not yet in Notion

The recent Trojan, Tubi and NFL ad concepts were not found as individual pages in the connected Notion archive during this export, so they are not fabricated or inserted here. Add their full scripts to Notion first, then they can be imported into this integration.

## Validation note

The export was built from the individual Notion manuscript page URLs linked by the portfolio archive. Review the separate entry point locally before replacing or deploying anything.