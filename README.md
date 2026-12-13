# Akshata’s Portfolio

Run `npm install`, then `npm run dev` to preview the site. Use `npm run build` to generate the static site in `dist/`.

Edit `src/content/landing.json` for the homepage. The order of `portfolio.folders` controls the order of the grid. Folder labels come from the `title` in each folder’s JSON file in the same directory.

Each folder opens its own page. Add an optional `summary` and entries to its JSON file. For example, an entry can be written as `{"title": "Event name", "description": "What I did and what I learned."}`. No database is required. Rebuild the site after editing content on a static host.

On the Leadership page, each entry in `src/content/leadership.json` becomes an expandable book. Set its `title`, optional decorative `symbol`, and `description`. Use `"tie"` for the illustrated tie or a character such as `"♥"` for a text icon. Empty descriptions display `emptyMessage`.
