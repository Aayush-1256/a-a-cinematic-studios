# A&A Cinematic Studios — Site Design

## Goals
- One-page static portfolio for the Instagram studio @aa_cinematic_studios (heroic, cinematic AI videos).
- Feel like a film title sequence: elegant, premium, dark, quiet confidence.
- Main action: **watch/follow on Instagram**. Second action: **get in touch to commission** (Instagram DM).
- Fully static for GitHub Pages: HTML/CSS/vanilla JS, relative URLs only (`./css/…`, `./assets/…`), no secrets, no build step.
- Everything readable without JS; JS only adds polish.

## Stack
Plain `index.html` + one stylesheet + one small optional script. No framework, no external CDNs at runtime.
Fonts self-hosted as woff2 with system fallbacks.

## File layout
```
index.html
404.html              same art direction, link back to ./
css/styles.css        tokens (custom properties) → base → layout → sections
js/main.js            optional: reveal-on-scroll, current-year, nav state
assets/fonts/         cormorant-garamond-500/600-italic.woff2, inter-var.woff2 (+ OFL license files)
assets/photos/        ai-*.jpg (see docs/images.md), plus ai-og.jpg 1200×630 for social cards
favicon.svg           "A&A" monogram
docs/design.md, docs/images.md
```
Note: at time of writing `assets/photos/` and `docs/images.md` are **not yet in the folder**. Expected names:
`ai-hero.jpg`, `ai-work-1…6.jpg`, `ai-craft.jpg`. Match to the real files when they arrive.

## Art direction — "Title Sequence"
- **Type pairing:** Cormorant Garamond (display, high-contrast serif, italic for emphasis) + Inter (UI/body).
  Fallbacks: `"Cormorant Garamond", "Iowan Old Style", Georgia, serif` / `Inter, system-ui, -apple-system, "Segoe UI", sans-serif`.
  Display set large, tight leading (1.0), slight negative tracking; small caps labels in Inter, 0.2em tracking, uppercase.
- **Palette** (restrained; gold is the only accent, ember used at most twice):
  - `--c-void: #0A0A0C` page background
  - `--c-night: #15151A` raised panels
  - `--c-line: #2A2A31` hairlines
  - `--c-bone: #EDE6D8` primary text
  - `--c-ash: #8F897D` secondary text (≥4.5:1 on void)
  - `--c-gold: #C9A45C` accent, links, focus ring
  - `--c-ember: #B5482B` rare highlight (e.g. "REC" dot)
- **Spacing scale:** `--s-1: 4px; --s-2: 8px; --s-3: 16px; --s-4: 24px; --s-5: 40px; --s-6: 64px; --s-7: 104px; --s-8: 168px`.
  Section padding `--s-7` mobile / `--s-8` desktop. Content max width `--w-text: 62ch`, `--w-wide: 1320px`.
- **Type scale:** `--t-xs .75rem; --t-sm .875rem; --t-md 1.0625rem; --t-lg 1.5rem; --t-xl clamp(2.25rem,5vw,4rem); --t-hero clamp(3.25rem,10vw,9rem)`.
- **Motion:** `--ease: cubic-bezier(.2,.7,.1,1); --dur: 700ms`. Fades + 12px rises, slow 1.04 image zoom on hover.
  All wrapped in `@media (prefers-reduced-motion: no-preference)`; content is visible by default (JS adds a `.js` class before hiding anything).
- **Signature element — the letterbox frame:** key images sit inside a 2.39:1 anamorphic frame with black bars,
  a thin gold corner-crop mark at each corner, and an Inter mono-style **timecode slate**
  (e.g. `SC 01 · TK 03 · 00:00:12:08`) as each section's label. On hover, the bars ease open slightly
  ("aperture" effect). Section numbers read as scene numbers throughout.
- Subtle film grain: tiny inline SVG noise overlay at 4% opacity (CSS only, `pointer-events:none`).

## Sections and content outline
1. **Header** — "A&A" monogram left; links: Work, Craft, Commission; "Instagram ↗" button right. Sticky, transparent → `--c-void` on scroll (JS); plain static header without JS.
2. **Hero (full viewport)** — `ai-hero.jpg` in the letterbox frame, full bleed.
   Slate: `SC 00 · A&A CINEMATIC STUDIOS`. Headline: *"Legends, rendered."*
   Sub: "Heroic, cinematic AI films. Made frame by frame for the feed and beyond."
   CTAs: "Watch on Instagram" (primary, gold outline) · "Commission a film" (text link).
3. **Manifesto (text only)** — huge serif pull quote on void, lots of whitespace:
   "We make the moment before the battle, the slow turn toward the light, the hero you remember after the scroll."
   Two-column small print beside it about the studio (draft copy, owner to confirm).
4. **Selected Work — "The Reel"** — asymmetric editorial layout, *not* a card grid: one wide 2.39:1 frame,
   then a tall 4:5 frame offset beside a 16:9 frame, then a horizontal filmstrip (scroll-snap) of the rest.
   Each item: scene number, working title, one-line logline, "View on Instagram ↗".
   Titles/loglines are **placeholders** until the owner supplies real post names and links.
5. **Craft — "How a scene is made"** — numbered vertical timeline, four steps with hairline rules:
   01 Story & mood → 02 Look development → 03 Generation & shot selection → 04 Edit, score & grade.
   `ai-craft.jpg` pinned beside it on desktop, stacked on mobile.
6. **Commission** — centred, letterbox-bar band: "Have a legend that needs telling?"
   Copy: brand films, tributes, music visuals, event openers (owner to confirm offered services).
   CTA: "Message us on Instagram" → `https://www.instagram.com/aa_cinematic_studios`. Email button only if owner provides one.
7. **Footer** — monogram, Instagram link, © year, "Images are illustrative — AI-generated stills, not frames from client work."
   The same "Images are illustrative" note also appears as a small caption under the Reel.

## Placeholders (owner must supply / confirm)
- Real video titles, loglines and individual Instagram post URLs for the Reel.
- Studio bio, founders' names (who are "A&A"?), location/city — none invented.
- Services offered and whether commissions are accepted; pricing (none shown).
- Contact email / booking form (none shown; DM link only).
- Follower count, testimonials, client logos, press — omitted entirely, not faked.
- Final AI images and `docs/images.md` (not yet present).
Instagram content could not be fetched while designing; all copy above is draft based on the brief.

## Accessibility
- Semantic landmarks (`header`, `nav`, `main`, `section` with headings, `footer`); one `h1`; skip link to main.
- Contrast: bone on void ≈ 15:1, ash on void ≈ 5.6:1, gold on void ≈ 8:1. Never put text over images without a ≥60% scrim.
- Focus: 2px `--c-gold` outline + 3px offset on every interactive element; hover states also visible on focus.
- Descriptive `alt` for every image, each noting it is an AI illustration; decorative bars/grain are `aria-hidden`.
- Filmstrip is keyboard scrollable (`tabindex="0"`, labelled region); no autoplay video, no carousels that move on their own.
- External links: `rel="noopener"` and a visually-hidden "(opens Instagram)" hint.
- `prefers-reduced-motion`: no reveals, zoom or aperture animation. Works at 320px wide and at 200% zoom.
- `lang="en"`, meta description, Open Graph tags with relative-safe `og:image`.

## Performance
- Images: responsive `srcset` (800/1600w), `loading="lazy"` except hero (`fetchpriority="high"`), width/height set.
- Two font files preloaded, `font-display: swap`. Target: under 1 MB first load, Lighthouse 95+ across the board.

## Risks
- **Missing assets:** no images or images.md yet; layout depends on 2.39:1 and 4:5 crops, so use `object-fit: cover` with focal-point custom properties.
- **Thin real content:** without real post titles the Reel reads generic; mark clearly and swap fast.
- **Embedding Instagram** needs third-party scripts and cookies, so link out instead of embedding.
- **AI imagery perception:** keep the "illustrative" disclaimer visible; don't call stills "client work".
- **Sub-path hosting:** any leading `/` breaks under `/<repo>/`; check every URL is relative, including `404.html`.
- **Dark-theme legibility** on cheap screens: keep body text ≥17px, ash used only for secondary copy.
