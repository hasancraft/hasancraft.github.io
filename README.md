# hasancraft

The site for hasancraft, a small web workshop. Static HTML, CSS and a
single JavaScript file for the Arabic/English toggle. No build step, no
framework, no analytics, no cookies.

## Files

- `index.html` — both languages in one page; the toggle swaps which block shows.
- `styles.css` — all styling, logical properties throughout so RTL and LTR share one sheet.
- `app.js` — language toggle, remembers the choice in `localStorage`.
- `favicon.svg`
- `assets/` — sample screenshots, not used by the page.

## The work section

The English side has a `#work-en` section listing what has actually been built:
Beit El-Ful, Elite Dental Clinic, Supermarket Al-Amal, Abeer Al-Molouk, Daftari,
Game Studio Idle, and the automation flows. Each item gives what it does, who it
is for, the one interesting part, and a link to the live thing. Arabic-only
projects say so in their tag. There is no screenshot for the automations, because
there is nothing public to show yet; that item spans the row instead.

Rules for this section: never call anything a demo in visible copy, never imply a
client commissioned it, and never list something that is not live. Screenshots
live in `assets/work-*.jpg` at 800x600.

The Arabic side carries the same seven items as `#work`, written in his register
rather than translated line for line: `ما بنته الورشة`. Both navs link to their
own language's section (`#work` and `#work-en`), so nobody is sent to the other
language to see the work.

## Language anchors

Every section exists twice, once per language, so the ids must stay unique:
the Arabic sections keep `#services`, `#work` and `#contact`, the English ones
are `#services-en`, `#work-en` and `#contact-en`. `app.js` maps an incoming hash to the id for
the active language. Adding a section means adding both ids and updating
`SECTION_IDS` in `app.js`.

## Contact

- **WhatsApp** is the primary route: `https://wa.me/message/7Q2MDLDMYDEUH1`,
  the button above the email row in both languages. The link came from the
  owner, whole; never rebuild it from a number. It opens a chat with the
  account named "Hasan Craft" and does not show the number, which is normal
  for this form of link.
- **Email** is the second route: `contact@hasancraft.me` as a `mailto:` link.
  The mailbox is still being set up (Zoho on the domain), so nothing on the page
  may say it is live or promise a reply time until mail actually arrives there.
- Nothing on the page says who answers, or how many people are behind the name.
  Keep it that way: no headcount, no team claim, no "one person" line.

## Deploy

GitHub Pages, `main` branch, repository root, repository
`hasancraft/hasancraft.github.io`. `CNAME` holds `hasancraft.me`. Apex and
`www` both serve over HTTPS and redirect to `https://hasancraft.me/`.
