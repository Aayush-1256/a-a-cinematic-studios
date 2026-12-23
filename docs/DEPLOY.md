# Deploy to GitHub Pages

Target URL: https://aayush-1256.github.io/a-a-cinematic-studios/

The site is static, so there is nothing to build.

## Steps
1. Create a GitHub repository named `a-a-cinematic-studios` under the `aayush-1256` account.
2. Push the project folder contents to the `main` branch. `index.html` must sit at the repo root.
3. In the repo, open **Settings → Pages**.
4. Under **Build and deployment**, set Source to **Deploy from a branch**. Pick `main` and `/ (root)`, then save.
5. Wait a minute or two, then open the live URL.

## Before going live
- Make `og:image` and `og:url` in `index.html` absolute, for example `https://aayush-1256.github.io/a-a-cinematic-studios/assets/photos/ai-og.jpg`.
- Replace the placeholders listed in `README.md`.
- Check that every file referenced in `index.html` exists. Missing files appear as broken images or 404s: `assets/photos/ai-*.jpg` and the `-800` variants, `ai-og.jpg`, `css/styles.css`, `js/main.js`, `favicon.svg`, the fonts and `404.html`.
- If you edit the inline `<script>` in `<head>`, recompute its SHA-256 hash and update the CSP meta tag. Otherwise the browser blocks it.
- Check that no URL starts with `/`. Under a sub-path it would point at the wrong place.

## Updating
Commit and push to `main`. Pages redeploys automatically.

## Custom domain (optional)
Set it in Settings → Pages and add a DNS record as GitHub instructs. Relative URLs keep working.
