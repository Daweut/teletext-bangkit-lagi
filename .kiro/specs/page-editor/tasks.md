# Tasks — Page Editor

## E1 — Editor section markup (`index.html`)
- [ ] Add `#editor` section (hidden by default) with form container, palette, action buttons, and preview panel.
- [ ] Add a way to switch between viewer and editor (link/button, e.g. from page 400 or a corner toggle).

## E2 — Form structure & behavior (`editor.js`)
- [ ] Build the form: page number input, title input (max 32 chars).
- [ ] Render 20 line editors: text input + per-line color selector (7 teletext colors, swatch-style).
- [ ] Implement add/remove line (up to 20 lines).
- [ ] Track `activeLine` (last-focused text input) for palette insertion.

## E3 — Block-character palette
- [ ] Render clickable palette buttons: █ ▀ ▄ ▌ ▐ ░ ▒ ▓.
- [ ] On click, insert the character at cursor position in the active line's text input.
- [ ] Keep palette visible/sticky while editing lines.

## E4 — Live preview
- [ ] Serialize form to a page object on every input event.
- [ ] Call the shared `renderPage` into the preview panel (instant, no reveal animation).
- [ ] Show header row (page number, TELETEXT BANGKIT, clock) in the preview.

## E5 — Validation & save to localStorage
- [ ] Validate page number: integer 100–899; inline error if invalid.
- [ ] Validate title non-empty; inline error if empty.
- [ ] Block saving on built-in page numbers with a prominent warning.
- [ ] Confirm before overwriting an existing user page with the same number.
- [ ] Save to `localStorage["teletext.pages"]` as `{ number: page }` map.
- [ ] After save: show confirmation and the shareable `?p=NNN` link.

## E6 — Save → viewer integration
- [ ] After save, make the page immediately navigable by its number (viewer lookup: built-in then localStorage).
- [ ] Verify `?p=NNN` loads the user page in a fresh page load.

## E7 — Edit existing user page
- [ ] Implement "My pages" list from localStorage (number + title).
- [ ] "Edit" opens the page pre-populated in the form; save overwrites.

## E8 — JSON export
- [ ] Collect all user pages from localStorage into an array of page objects.
- [ ] Trigger download of `teletext-pages.json` (Blob + object URL, cleanup after).

## E9 — JSON import
- [ ] File input accepting `.json`; read and `JSON.parse`.
- [ ] Validate structure (number 100–899, non-empty title, lines array of segment arrays).
- [ ] Skip entries that clash with built-in page numbers (with warning).
- [ ] Merge valid entries into localStorage; report imported count.
- [ ] On malformed input: show error, write nothing.

## E10 — Manual test
- [ ] Create, preview, save, navigate, share a user page.
- [ ] Test all validations (bad number, empty title, built-in clash, overwrite confirm).
- [ ] Export → clear storage → import → verify pages restored.
- [ ] Test on GitHub Pages (and file://) with no console errors.
