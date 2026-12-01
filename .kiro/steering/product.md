# Product

Teletext Bangkit Lagi — a web app that resurrects 1990s TV teletext as a full-screen experience (Kiroween 2026, Resurrection category), plus a page editor so anyone can publish and share their own teletext "broadcast" by page number or link.

## Users
- Viewers: browse built-in pages by typing page numbers or using Fastext buttons.
- Creators: build custom teletext pages in the editor, save them locally, share them via `?p=NNN` links.

## Experience
- Authenticity is the design score: black background, bright teletext primaries (red, green, yellow, blue, magenta, cyan, white), blocky bitmap-style font, fixed 40-column × 24-row grid.
- Classic reveal effect: on page load, rows appear sequentially top-to-bottom like an old teletext decoder.
- Header row on every page: page number, service name "TELETEXT BANGKIT", live clock/date on the right.
- Navigation like the real thing: 3-digit page number entry (on-screen keypad and physical keyboard) plus four colored Fastext buttons linked from each page's footer.
- Unknown page → teletext-style "PAGE NOT FOUND" page pointing back to 100.

## Built-in pages (content in Bahasa Indonesia, static sample data)
- 100 Index (master menu), 101 News headlines, 102 Full news story
- 200 Weather (Indonesian cities, classic weather styling)
- 300 Football (league table + results), 301 Football story
- 400 About the editor / how to publish, 888 Credits (easter-egg page)

## Editor
- Form: page number, title, up to 20 content lines; per-line text + color; block-character palette (█ ▀ ▄ ▌ ▐ ░ ▒ ▓) for pixel art.
- Live teletext-style preview; save to localStorage only (no backend); shareable `?p=NNN` links; JSON export/import.
- Built-in pages cannot be overwritten; the editor warns on number clashes.

## Non-goals
No backend, no accounts, no real broadcasting, no subpage/carousel rotation beyond what the brief requires.
