# Security review

Scope: index.html, 404.html, css/, js/, favicon, assets. No package.json, so `npm audit` does not apply.

## Findings and fixes
| Finding | Status |
|---|---|
| No secrets/tokens in any file | None found |
| No Content-Security-Policy | Fixed: CSP `<meta>` on both pages. `default-src 'none'`; scripts/styles/fonts/images `'self'` only (+`data:` images for the noise texture and 404 favicon); no connect/frame/object/media; `base-uri 'none'`; `form-action 'none'`. No `upgrade-insecure-requests` (breaks local preview). |
| Inline `style=` attributes (needed `unsafe-inline`) | Fixed: moved to CSS classes (`.slate--full`, `.focus-*`); look unchanged |
| One inline script per page (`js` class flag; 404 home-link fix) and 404 inline `<style>` | Kept inline on purpose (404 must work at any path); allowed by SHA-256 hash, not `unsafe-inline` |
| Instagram links had `rel="noopener"` only | Fixed: `noopener noreferrer` on all |
| Referrer leakage | Added `referrer` meta `strict-origin-when-cross-origin` |
| Third-party scripts/fonts/forms | None used; no forms; no `innerHTML`; JS only writes `textContent` |
| Inline event handlers | None |

## Residual risks
- Meta CSP cannot set `frame-ancestors`, so clickjacking protection (framing) is not enforceable on GitHub Pages; the site has no sensitive actions, so impact is low.
- Meta CSP and headers like HSTS/`X-Content-Type-Options` are not controllable on GitHub Pages (HTTPS enforcement is a repo setting: enable "Enforce HTTPS").
- Editing an inline script/style without updating its hash will break it under the CSP.
- Not verified in a browser here: please load the pages once and check the console for CSP violations.
- Links go to Instagram, which is outside our control.
