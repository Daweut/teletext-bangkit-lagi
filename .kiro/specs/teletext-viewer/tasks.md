# Tasks — Teletext Viewer

## T1 — Project scaffold
- [ ] Create `index.html` with section containers: `#viewer`, `#editor` (editor hidden by default).
- [ ] Create empty `css/teletext.css`, `js/app.js`, `js/pages.js`, `js/editor.js`.
- [ ] Link all files from `index.html`. Add `<meta charset>`, `<meta viewport>`, title "TELETEXT BANGKIT".

## T2 — Teletext CSS grid + colors
- [ ] Style `body` and `.teletextScreen`: black background, full viewport, no scroll.
- [ ] Implement 40-column × 24-row grid using `grid-template-columns: repeat(40, 1ch)`.
- [ ] Add foreground color classes: `.fg-white`, `.fg-red`, `.fg-green`, `.fg-yellow`, `.fg-blue`, `.fg-magenta`, `.fg-cyan`.
- [ ] Add `.flash` animation (CSS `blink` keyframe, `step-end`).
- [ ] Style Fastext button strip (flex row, 4 buttons with respective background colors).

## T3 — Page data model + built-in pages (`pages.js`)
- [ ] Define and export a `BUILTIN_PAGES` Map.
- [ ] Author all 8 built-in pages (100, 101, 102, 200, 300, 301, 400, 888) with Bahasa Indonesia content.
- [ ] Each page fully specifies `number`, `title`, `lines`, and `fastext` object.

## T4 — Renderer (`app.js`)
- [ ] Implement `renderPage(page)`: build 40×24 DOM grid from page line segments with color classes.
- [ ] Implement header row: page number (left), "TELETEXT BANGKIT" (center), clock placeholder (right).
- [ ] Implement `startClock()`: `setInterval` updating only the clock span every second.
- [ ] Render Fastext footer row (row 23) from `page.fastext`.
- [ ] Update Fastext buttons below screen to reflect current page's `fastext` targets.

## T5 — Reveal animation
- [ ] Implement `reveal(rows)`: set all content rows to hidden; show each row sequentially with per-row delay.
- [ ] Ensure full reveal completes within 1.5 s regardless of line count.
- [ ] Cancel any in-progress reveal before starting a new one.

## T6 — Page loading + router
- [ ] Implement `loadPage(n)`: look up number in `BUILTIN_PAGES` then localStorage; fall back to PAGE NOT FOUND page.
- [ ] Implement PAGE NOT FOUND built-in: teletext-style, includes reference to page 100.
- [ ] Parse `?p=NNN` on startup; default to 100.
- [ ] Update `history.pushState` on each navigation; handle `popstate`.

## T7 — Keyboard digit navigation
- [ ] Listen for `keydown` digit events (0–9); accumulate `inputBuffer`.
- [ ] Show partial input in the header page-number area.
- [ ] On 3 digits: call `loadPage`; reset `inputBuffer`.
- [ ] 3-second timeout to cancel partial input.

## T8 — On-screen keypad
- [ ] Render a numeric keypad (0–9 + backspace) below the teletext screen.
- [ ] Wire keypad buttons to the same digit-input logic as keyboard.

## T9 — Fastext button navigation
- [ ] Wire each of the 4 Fastext buttons to call `loadPage` with the appropriate target number.
- [ ] Disable (visually + functionally) buttons with no target on the current page.

## T10 — Integration & manual test
- [ ] Open `index.html` from file:// and GitHub Pages; verify all 8 built-in pages render correctly.
- [ ] Test keyboard navigation, on-screen keypad, Fastext buttons, reveal timing, clock, ?p=NNN URL.
- [ ] Test unknown page number shows PAGE NOT FOUND and returns to 100.
