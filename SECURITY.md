# Security Policy

A&A Cinematic Studios is a fully static site (HTML/CSS/JS on GitHub Pages). It has no server code, forms, cookies, accounts or secrets.

## Reporting a vulnerability
Please report privately: use GitHub's "Report a vulnerability" (Security tab) on this repository, or send a direct message to [@aa_cinematic_studios](https://www.instagram.com/aa_cinematic_studios/) on Instagram. Don't open public issues for security problems. We aim to acknowledge within 7 days.

## Rules for contributors
- No secrets, tokens or API keys in the repo (everything shipped is public).
- No third-party scripts unless pinned with Subresource Integrity and added to the CSP.
- External links use `rel="noopener noreferrer"`; never post forms to `http://`.
- Never write user input with `innerHTML`; no inline `style=`/`on*=` attributes.
- If you edit an inline script/style in `index.html` or `404.html`, recompute its CSP `sha256` hash.
