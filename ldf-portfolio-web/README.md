# LIN WEIKAI — Community & Co-creation Portfolio (V4)

Interactive bilingual (**JP / EN**) editorial design-research portfolio built directly from the finalized Figma V4 design system.

## Stack & Structure
- **Zero-build static site**: pure HTML5, CSS3 (9-column desktop / 4-column mobile editorial grid + shared design tokens), and Vanilla ES6 JS.
- `index.html`: App shell, sticky architectural header, mobile drawer menu, Lightbox image viewer, CV modal, and footer.
- `styles.css`: Figma V4 tokens (`#F7F7F3` warm paper, `#2A7B62` accent teal, `#1F292B` ink, `#5D696B` slate, `#DDE2DE` hairline borders) and responsive rules (`1440px` / `1080px` / `390px`).
- `data.js`: Complete JP & EN bilingual copy and asset map grounded in the Research Plan and Figma V4.
- `script.js`: Hash routing (`#/`, `#/project/01`, `#/project/02`, `#/project/03`), live `JP / EN` switching (persisted in `localStorage`), responsive native SVG Double Diamond diagrams, interactive Lightbox gallery, and copy-to-clipboard email toast.
- `assets/`: All 38 exported Figma V4 visual assets (official ISA June 2026 charts, UI phone cutouts, unDraw SVG, beautified NFC studio photo, M+ Hong Kong fieldwork photo, workshop process boards, and `SK01–SK08` storyboards).

## Local Preview
```bash
python3 -m http.server 4173 --bind 127.0.0.1
```
Open `http://127.0.0.1:4173/` in any modern browser. Ready for direct deployment to GitHub Pages, Netlify, or Cloudflare Pages with zero build step.
