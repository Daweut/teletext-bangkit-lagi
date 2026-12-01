# Structure

```
/
├── index.html          # single entry point: viewer + editor (sections toggled)
├── css/
│   └── teletext.css    # screen, grid, colors, font, fastext buttons, editor styles
├── js/
│   ├── app.js          # router + renderer: page lookup, reveal effect, clock, navigation
│   ├── pages.js        # built-in page data (100–888)
│   └── editor.js       # editor form, palette, live preview, localStorage, import/export
└── .kiro/
    ├── steering/       # product.md, tech.md, structure.md (this file)
    └── specs/
        ├── teletext-viewer/   # requirements.md, design.md, tasks.md
        └── page-editor/       # requirements.md, design.md, tasks.md
```

- Keep page data as data (`pages.js` and localStorage), rendering in `app.js`, editor concerns in `editor.js`.
- `BRIEF.md` and `LICENSE` remain at root.
