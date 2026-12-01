# Design — Page Editor

## Overview

The editor is a section of `index.html` (`#editor`), hidden by default and shown when the user opens it (from the viewer, e.g. page 400 or a header/toolbar link). It sits alongside a live preview panel that reuses the viewer's renderer.

```
┌────────────────────────────────┬──────────────────────┐
│  EDITOR FORM                   │  LIVE PREVIEW        │
│  ┌────────────────────────┐    │  ┌────────────────┐  │
│  │ Page number: [ 5 0 0 ] │    │  │ P500  TELETEXT │  │
│  │ Title:  [MY PAGE     ] │    │  │  BANGKIT  clock│  │
│  │ Line 1: [text] [color▾]│    │  │  ...40x24 grid.│  │
│  │ Line 2: [text] [color▾]│    │  │  (same renderer │  │
│  │  ... up to 20 lines    │    │  │   as viewer)    │  │
│  │ [+ Add line]            │    │  └────────────────┘  │
│  │ [Block palette: █▀▄▌▐░▒▓]│   │                      │
│  │ [Save] [Export] [Import] │    │                      │
│  └────────────────────────┘    │                      │
└────────────────────────────────┴──────────────────────┘
```

## Form → page data model

The editor builds the same page object the viewer consumes:

```js
{
  number: 500,                  // integer, 100–899
  title: "MY PAGE",
  lines: [                      // up to 20 line entries → rendered as one segment per line
    [ { text: "HALO DUNIA", color: "yellow" } ],
    [ { text: "█▀▄ TELETEXT █▀▄", color: "cyan" } ]
  ]
}
```

- Per-line color means each line is a single segment; this keeps the model identical to built-in pages while satisfying the editor's per-line color UI.
- Empty lines are stored as `[]`.
- Optional fastext links (advanced, collapsible): 4 selects for red/green/yellow/blue target page numbers, default inactive.

## Editor logic (`editor.js`)

- **State**: `formState` = array of 20 line objects `{ text, color }`; `activeLine` = index of last-focused text input (for palette insertion).
- **Preview**: on any input event, serialize form → page object → call `app.renderPage(page)` into the preview panel (no reveal animation in preview; rows shown instantly).
- **Save**:
  1. Validate number (100–899, integer) and non-empty title.
  2. If number is a built-in page number → block with warning.
  3. Write to localStorage: `localStorage.setItem("teletext.pages", JSON.stringify(map))` where map is `number → page`.
  4. Show confirmation + shareable link `?p=NNN` (absolute URL via `location.origin + location.pathname + "?p=" + number`).
- **Edit existing**: a "My pages" list (from localStorage) opens a saved page into the form pre-populated; saving overwrites.
- **Export**: build JSON from localStorage, `Blob` + `URL.createObjectURL`, trigger download of `teletext-pages.json`.
- **Import**: `<input type="file" accept=".json">`; `JSON.parse`; validate each entry has number/title/lines; reject if built-in number present in file or invalid; merge; report count.

## localStorage schema

Key: `teletext.pages`
Value: `{"500": {"number":500,"title":"...","lines":[...]}, "777": {...}}`

Built-in pages are never stored in localStorage; the lookup order is always: built-in first, then localStorage. (Storage never overrides built-ins.)

## Shared code with viewer

- `app.renderPage(page)` must be callable from the editor preview (expose via `window.teletext = { renderPage, loadPage }` or just rely on script order — both scripts are plain scripts, no modules needed for GitHub Pages compatibility... but ES modules also work on GH Pages; use plain scripts for maximum file:// compatibility).

## Styling

- Editor panel styled like a "modern" utility attached to a retro screen: plain dark panel, standard form controls; the preview panel is fully teletext-styled via the shared CSS.
- Color selects: swatch-style radio row per line (7 buttons colored with their teletext color).
- Palette buttons: monospace, large click target.

## Edge cases

- Import file contains a built-in page number → skip that entry with a warning (do not fail the whole import).
- Import JSON malformed → show error, no writes.
- Page number collision with an existing user page (non-built-in) → confirm overwrite before saving.
