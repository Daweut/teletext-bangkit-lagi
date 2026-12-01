# Brief for Kiro sessions — "Teletext Bangkit Lagi" (Kiroween 2026, Resurrection category)

## Concept
A web app that resurrects 1990s TV teletext as a full-screen experience, plus the
modern twist the Resurrection category demands: a page editor so anyone can
publish their own teletext "broadcast" and share it by page number / link.

## The teletext screen (authenticity is the design score)
- Full-screen teletext display: black background, bright primary colors
  (red, green, yellow, blue, magenta, cyan, white) on black.
- Blocky pixel/bitmap font feel, fixed 40-column character grid, 24 rows.
- Flashing text support, double-height header row look, classic reveal effect:
  when a page loads, its rows appear sequentially top-to-bottom like an old
  teletext decoder catching the page.
- Header line on every page: page number, service name "TELETEXT BANGKIT",
  a live clock/date on the right (like real teletext headers).
- Navigation exactly like the real thing: type a 3-digit page number
  (on-screen number pad AND physical keyboard digits), plus the four Fastext
  colored buttons (red/green/yellow/blue) under the screen that jump to the
  linked pages shown in the page's own colored footer links.
- Unknown page number: show a "PAGE NOT FOUND" teletext-style page that
  points back to page 100.

## Built-in pages (content in Bahasa Indonesia, static sample data)
- 100 Index — master menu of all sections with colored links
- 101 News headlines
- 102 A full news story
- 200 Weather — Indonesian cities, classic weather-page styling
- 300 Football — league table + latest results
- 301 A football story
- 400 About the editor / how to publish your own page
- 888 Project credits (classic teletext easter-egg page number)

## Page editor (the modern twist)
- Simple form: free choice of page number, page title, and up to 20 content
  lines; each line has text + a color choice; a block-character palette
  (e.g. █ ▀ ▄ ▌ ▐ ░ ▒ ▓) to draw crude pixel art.
- Live preview of the page in the teletext screen style while editing.
- Save: the page becomes reachable by its number and by a shareable
  link `?p=NNN`. Storage is browser localStorage only (no backend).
- Export / import the user's pages as a JSON file.
- Built-in pages cannot be overwritten; editor warns on number clashes.

## Tech constraints
- ONE static site: plain HTML, CSS, vanilla JavaScript. No build step,
  no framework, no backend. Must run from GitHub Pages as-is.
- Suggested structure: index.html, css/teletext.css, js/app.js (router +
  renderer), js/pages.js (built-in page data), js/editor.js (editor logic).
- Pages are data: each page = number, title, array of lines; each line =
  array of segments {text, color, flash?}. The renderer draws lines onto the
  40x24 grid. Keep this page-data model identical for built-in and user pages.
- MIT license. Repo must keep the `.kiro` folder at root.

## Process requirements (hackathon judging)
- Steering files in `.kiro/steering/` (product.md, tech.md, structure.md).
- Specs in `.kiro/specs/<feature>/` with requirements.md, design.md, tasks.md.
- Implementation happens in later sessions, following the tasks files.
