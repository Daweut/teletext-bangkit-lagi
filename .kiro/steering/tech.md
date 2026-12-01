# Tech

- ONE static site: plain HTML, CSS, vanilla JavaScript. No build step, no framework, no backend. Must run from GitHub Pages as-is.
- MIT license. The `.kiro/` folder stays at the repo root.

## Page data model (identical for built-in and user pages)
- Page = `{ number, title, lines }`; line = array of segments; segment = `{ text, color, flash? }`.
- Renderer draws lines onto the 40×24 grid.

## Storage
- User pages live in browser localStorage only (no backend). Key: one JSON object mapping page number → page data.
- `?p=NNN` query parameter addresses a page (built-in or user).
- Export/import: user pages serialized as a JSON file.

## Behavior
- Rendering and navigation are client-side; the "router" is the page number state, updated by keypad, keyboard digits, Fastext buttons, and `?p=NNN`.
- Live clock updates in the header row without re-rendering the whole page.

## Constraints
- No external dependencies, CDNs, or fonts that would break offline/GitHub Pages use.
