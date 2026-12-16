# hasancraft

The site for hasancraft, a one-person web workshop. Static HTML, CSS and a
single JavaScript file for the Arabic/English toggle. No build step, no
framework, no analytics, no cookies.

## Files

- `index.html` — both languages in one page; the toggle swaps which block shows.
- `styles.css` — all styling, logical properties throughout so RTL and LTR share one sheet.
- `app.js` — language toggle, remembers the choice in `localStorage`.
- `favicon.svg`
- `assets/` — sample screenshots, not used by the page.

## Language anchors

Every section exists twice, once per language, so the ids must stay unique:
the Arabic sections keep `#services` and `#contact`, the English ones are
`#services-en` and `#contact-en`. `app.js` maps an incoming hash to the id for
the active language. Adding a section means adding both ids and updating
`SECTION_IDS` in `app.js`.

## Still open before this goes in front of a buyer

1. **WhatsApp.** The button is in the markup, in both languages, as
   `<a class="btn btn-primary btn-wa" href="WHATSAPP_LINK" hidden>`. It goes
   live only when the exact link the owner's own phone produces is pasted in
   whole (for example `https://wa.me/<digits>`): replace `WHATSAPP_LINK` with
   that link and drop ` hidden`. Never construct the link from the number.
2. **Mailbox.** `contact@hasancraft.me` is a `mailto:` link, but the mailbox is
   still being set up (Zoho on the domain). Nothing on the page may say it is
   live or promise a reply time until mail actually arrives there.

## Deploy

GitHub Pages, `main` branch, repository root, repository
`hasancraft/hasancraft.github.io`. `CNAME` holds `hasancraft.me`. Apex and
`www` both serve over HTTPS and redirect to `https://hasancraft.me/`.
