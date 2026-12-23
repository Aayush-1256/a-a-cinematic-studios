# Architecture

Fully static site: one HTML page, one stylesheet, one small script. No framework, no build, no server code, no secrets, no runtime CDNs.

## Page flow (`index.html`)
| Scene | Section | Notes |
|---|---|---|
| SC 00 | Hero | `ai-hero.jpg` in a 2.39:1 letterbox frame, headline "Legends, rendered.", CTAs |
| SC 01 | Manifesto | Pull quote and draft studio notes |
| SC 02 | `#work` The reel | One wide feature, a tall + wide pair, then a scroll-snap filmstrip of 3 more |
| SC 03 | `#craft` | Four-step numbered process with `ai-craft.jpg` |
| SC 04 | `#commission` | Services list, DM link to Instagram |
| Footer | | Instagram link, year, illustrative-images disclaimer |

## Design system
Defined in `css/styles.css` as custom properties (see `docs/design.md`):
- Fonts: Cormorant Garamond (display) and Inter (UI), self-hosted, with system fallbacks.
- Palette: void `#0A0A0C`, bone `#EDE6D8`, ash `#8F897D`, gold `#C9A45C` (the accent), ember `#B5482B` (rare).
- Signature element: the letterbox frame with gold corner marks and a timecode "slate" label per section.

## Progressive enhancement
- Content is visible without JS. An inline script adds a `js` class to `<html>` before CSS hides anything for reveal animations.
- `js/main.js` (deferred) handles reveal-on-scroll, the footer year (`.js-year`), the hero timecode (`.js-timecode`) and the header state.
- Motion sits behind `prefers-reduced-motion: no-preference`.

## Security
A `<meta>` Content-Security-Policy allows only same-origin scripts, styles, images and fonts. One inline script is allowed by SHA-256 hash. If you edit that inline script, update the hash in the CSP. No connections, frames or media are allowed. The referrer policy is `strict-origin-when-cross-origin`. Instagram is linked, never embedded. External links use `rel="noopener noreferrer"`.

## Images
Each image has a full-size file and an `-800` variant, used through `srcset`. Width and height are set to avoid layout shift. Only the hero loads eagerly, with a preload and `fetchpriority="high"`. Everything else uses `loading="lazy"`. All alt text says "AI illustration".

## Paths
Every URL is relative (`./css/…`, `./assets/…`), so the site works under the `/a-a-cinematic-studios/` sub-path on GitHub Pages.
