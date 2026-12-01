# Design — Teletext Viewer

## Screen layout

```
┌──────────────────────────────────────────┐  ← row 0: header (always rendered separately)
│ P100   TELETEXT BANGKIT      12:34:56    │
├──────────────────────────────────────────┤
│  row 1 …                                 │  ← rows 1–22: page content
│  …                                       │
│  row 22                                  │
├──────────────────────────────────────────┤
│ [RED: 101]  [GRN: 200]  [YLW: 300]  [BLU: 888] │  ← row 23: Fastext footer (data-driven)
└──────────────────────────────────────────┘
     [ on-screen keypad: 0–9 ]                ← below screen, outside the grid
     Fastext buttons: same 4 colors           ← below screen
```

## Page data model

```js
{
  number: 100,            // integer 100–899
  title: "INDEX",
  lines: [                // array of exactly 22 content line objects (rows 1–22)
    [                     // each line = array of segments
      { text: "some text", color: "white" },
      { text: "more",      color: "yellow", flash: true }
    ]
  ],
  fastext: {              // optional; null values = inactive button
    red:    101,
    green:  200,
    yellow: 300,
    blue:   888
  }
}
```

- Segments are rendered left-to-right; the renderer pads lines to exactly 40 characters.
- `color` values: `"white"`, `"red"`, `"green"`, `"yellow"`, `"blue"`, `"magenta"`, `"cyan"`.
- `flash: true` applies a CSS blink animation.

## Component responsibilities

### `app.js` — router + renderer
- **State**: `currentPage` (number), `inputBuffer` (string of 0–2 digits), `revealTimer`.
- **`loadPage(n)`**: look up page in built-in registry then localStorage; run reveal animation; update URL `?p=NNN`.
- **`renderPage(page)`**: build 40×24 DOM grid; apply colors and flash via CSS classes.
- **`reveal()`**: show rows sequentially using `setTimeout`; header row is always shown immediately.
- **`startClock()`**: `setInterval` updating only the clock `<span>` in the header every second.
- **`handleDigit(d)`**: append to `inputBuffer`; at 3 digits call `loadPage`; start 3s timeout to cancel.
- **Fastext buttons**: bound to `page.fastext`; call `loadPage` on click.

### `pages.js` — built-in data
- Exports a `Map<number, Page>` of the 8 built-in pages.
- All text in Bahasa Indonesia.
- Each page fully specifies its `fastext` links.

### `css/teletext.css`
- Root font: `font-family: "Courier New", Courier, monospace` or a bitmap font loaded from a local file (no CDN).
- `.teletextScreen`: `background: black; display: grid; grid-template-columns: repeat(40, 1ch)`.
- Color classes: `.fg-red`, `.fg-green`, etc.; no background color classes needed (default black).
- `.flash`: `animation: blink 1s step-end infinite`.
- Fastext button strip: flex row, each button styled with its teletext color.

## Navigation flow

```
Digit key / keypad
       │
       ▼
  inputBuffer += d
  display partial in header
       │ (3 digits)
       ▼
  loadPage(NNN) ──► page exists? ──no──► loadPage("404")
                                │
                               yes
                                ▼
                          renderPage()
                          reveal()
                          updateURL()
                          updateFastext()
```

## Reveal animation

- Row delay: `Math.max(50, 1500 / lineCount)` ms per row (caps full reveal at ~1.5s).
- Each row `<div>` starts with `visibility: hidden`; reveal sets it to `visible`.
- Clock and header always visible.

## URL management

- On load: read `location.search` for `?p=NNN`; default to `100`.
- On navigate: `history.pushState(null, "", "?p=" + n)`.
- On `popstate`: call `loadPage` with the URL's `p` parameter.
