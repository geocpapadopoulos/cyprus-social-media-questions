# Cyprus Social Media Questions

Live: https://geocpapadopoulos.github.io/cyprus-social-media-questions/
Repo: github.com/geocpapadopoulos/cyprus-social-media-questions, branch gh-pages (public, open to everyone, no login).

## Layout
- site/                 the published static site (index.html, styles.css, app.js, data/topics.js, .nojekyll)
- source/               copies of the verified inputs (cyone-questions-data.json, cyone-research-summary.md)
- build_data.py         rebuilds site/data/topics.js for Topic #1 from source/cyone-questions-data.json
- check.mjs             headless Chrome check at 1280px and 390px (status, console errors, failed requests, overflow, sections, dashes)
- screens/              screenshots from the checks

## Data model (multi-topic)
site/data/topics.js defines `window.TOPICS_DATA = { "topics": [ ... ] }`.
The header topic switcher lists every entry in `topics`. Each topic object has:
id, number, status, short_name, metadata (incl. labels FACT / ESTIMATE / JUDGEMENT),
official_initiative, methodology_and_limits, corpus_counts, platform_breakdown,
top_questions (ranked categories, with title_en and title_el), questions (all collected questions, anonymised),
demographics, context_from_media, sentiment_note, sources (numbered in display order).

## Adding Topic #2
1. Save the new verified dataset, e.g. source/<topic>-questions-data.json, in the same shape as cyone-questions-data.json.
2. Extend build_data.py (or add a small script) to append a second object to `topics` with "number": 2 and its own "id" and "short_name".
   Before publishing: remove internal tooling, preparer and spend notes, drop per-comment profile attributes, and confirm no commenter names, emails or handles are present.
3. Run: python3 build_data.py
4. Check locally: python3 -m http.server 8765 --directory site, then node check.mjs http://localhost:8765/
5. Check dashes: grep -cP '[\x{2010}-\x{2015}\x{2212}]' site/index.html site/styles.css site/app.js site/data/topics.js  (must be 0)
6. Publish: push site/index.html, site/styles.css, site/app.js, site/data/topics.js and site/.nojekyll to the gh-pages branch.

## Publishing rules
- Only figures, quotes and URLs from the verified dataset.
- No em dashes or en dashes anywhere.
- No private commenter names or handles; gender only in aggregate.
- No Turkish sources. No mention of internal tooling, and never cite the CYSTAT data terminal.

## Pages
GitHub Pages serves the gh-pages branch from / (legacy build). .github/workflows/enable-pages.yml on main checks the Pages configuration.
