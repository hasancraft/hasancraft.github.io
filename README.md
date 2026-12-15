# hasancraft

The site for hasancraft, a one-person web workshop. Static HTML, CSS and a
single JavaScript file for the Arabic/English toggle. No build step, no
framework, no analytics, no cookies.

## Files

- `index.html` — both languages in one page; the toggle swaps which block shows.
- `styles.css` — all styling, logical properties throughout so RTL and LTR share one sheet.
- `app.js` — language toggle, remembers the choice in `localStorage`.
- `favicon.svg`
- `assets/` — sample screenshots used on the page.

## Before this goes in front of a buyer

1. **Contact placeholders.** The WhatsApp number and the email address are
   marked `[ … يُضاف قبل النشر ]` / `[ … to be added ]` in `index.html`. Replace
   both, and turn them into real links:
   - `https://wa.me/<number digits only>`
   - `mailto:<address>`
2. **Domain.** `hasancraft.me` is currently served by another GitHub account's
   Pages site, so this repository does not carry a `CNAME` yet. Add one with
   `hasancraft.me` once the domain is free, then set the custom domain in
   Settings → Pages.

## Deploy

GitHub Pages, `main` branch, repository root. `strivinglearner.github.io`.
