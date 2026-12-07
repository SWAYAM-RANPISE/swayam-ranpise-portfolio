# The Archive — Swayam Ranpise

A React-powered cinematic archive of documentary scripts, editorial writing, advertising concepts and film projects.

## Experience

The homepage is one continuous scroll: an animated, silent cinematic title sequence flows into the manifesto and then the single **Choose your entrance** directory. There are no intro buttons, sound controls, repeated department indexes or duplicate department lists.

Each entrance opens its own internal collection page. Documentary scripts and editorial articles are grouped by language; brand concepts are grouped by market; film projects are presented in their own rooms. Every manuscript opens in the on-site cinematic reader.

## Stack

- React 19
- Vite
- DOMPurify + Marked for safe manuscript rendering
- Local JSON manuscript batches — no Notion runtime dependency
- GitHub Actions + GitHub Pages deployment

## Manuscript data

The 42 source manuscripts remain in data/ and are copied to public/data/ for the Vite build. Their contents are not rewritten by the UI.

## Local development

    npm install
    npm run dev

## Production build

    npm run build
    npm run preview

## Deploy

GitHub Pages must use **GitHub Actions** as its publishing source. The workflow at .github/workflows/pages.yml builds the React app and deploys dist/.

## Art direction

Original Gotham-noir visual language: rain, architectural silhouettes, steel-blue shadows, deep blacks, restrained rust-red accents, cinematic typography, animated light sweeps and atmospheric manuscript reading. This is an original homage to urban noir cinema; it does not use Batman logos, film footage or the copyrighted trilogy soundtrack. The website is intentionally silent.