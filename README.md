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

1. **Contact.** The email is set to `contact@hasancraft.me` as a `mailto:` link.
   The WhatsApp button is already styled and in the markup, in both languages,
   with `href="WHATSAPP_LINK" hidden` in `index.html`. To turn it on, replace
   that one line with the real link and drop ` hidden`, for example
   `href="https://wa.me/<digits>"`. Do not guess the link: use the one
   WhatsApp itself gives for the account.
2. **Domain.** `hasancraft.me` is currently served by another GitHub account's
   Pages site, so this repository does not carry a `CNAME` yet. Add one with
   `hasancraft.me` once the domain is free, then set the custom domain in
   Settings → Pages.

## Deploy

GitHub Pages, `main` branch, repository root. `strivinglearner.github.io`.
