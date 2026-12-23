# A&A Cinematic Studios

One-page static portfolio for the Instagram studio [@aa_cinematic_studios](https://www.instagram.com/aa_cinematic_studios/), which makes heroic, cinematic AI films. Dark, elegant "title sequence" look.

**Live:** https://aayush-1256.github.io/a-a-cinematic-studios/

## Run locally
No build step. Serve the folder with any static server, for example:

```
python3 -m http.server 8000
```

Then open http://localhost:8000/. Opening `index.html` directly also works, because all URLs are relative.

## Structure
```
index.html          the whole page (hero, manifesto, reel, craft, commission, footer)
404.html            not-found page (see docs/design.md)
css/styles.css      design tokens, base, layout, sections
js/main.js          optional polish: reveal on scroll, year, header state, hero timecode
assets/photos/      AI-generated illustrations (ai-*.jpg, plus -800 variants)
assets/fonts/       self-hosted woff2 fonts
favicon.svg         monogram
docs/               design.md, images.md, ARCHITECTURE.md, DEPLOY.md
```

The page works without JavaScript. Images are illustrative AI stills, not client work. The page says so in the hero, under the reel and in the footer.

## Placeholders the owner must fill in
- Real film titles and loglines. The reel uses working titles.
- A link to each individual Instagram post. Every "View on Instagram" currently points to the profile.
- Studio bio and the founders' names. The about text is draft copy.
- Services offered (brand films, tributes, music visuals, event openers are drafts).
- Process copy in the Craft section (draft).
- An email address or booking form, if wanted. Only the Instagram DM link exists now.
- Absolute `og:image` and `og:url` in `index.html`. Social scrapers ignore relative URLs.
- Pricing, testimonials, client logos and follower count are deliberately absent.

Not verified: whether `404.html`, `js/main.js`, the fonts and `ai-og.jpg` exist in the folder. I only read `index.html` and `docs/design.md`.
