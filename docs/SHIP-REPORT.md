# Ship report

**Live URL:** https://aayush-1256.github.io/a-a-cinematic-studios/
**Repo:** https://github.com/Aayush-1256/a-a-cinematic-studios

## What was built
A static, build-free site for A&A Cinematic Studios (heroic cinematic AI films): `index.html`, `404.html`, `css/`, `js/`, `assets/`, favicon, and docs.

## Security review headlines
- No secrets or tokens found in any file.
- Strict CSP via meta tag (`default-src 'none'`, self-only resources, inline scripts allowed by SHA-256 hash only).
- Inline styles moved to CSS classes. Links use `noopener noreferrer`. Referrer policy is set.
- No third-party scripts, forms, `innerHTML` or inline event handlers.
- Residual: `frame-ancestors` and HSTS can't be set on GitHub Pages. Editing an inline script without updating its hash breaks it. Pages haven't been checked in a browser for CSP violations.

## Tests
`node tests/smoke.mjs`: PASS, 49 checks.

## Deploy
Pages enabled from `main` at `/`. The build was not awaited, so it may take a few minutes to go live.
