# hasancraft

The site for hasancraft, a small web workshop. Static HTML, CSS and a
single JavaScript file for the Arabic/English toggle. No build step, no
framework, no analytics, no cookies.

## Files

- `index.html` — both languages in one page; the toggle swaps which block shows.
- `styles.css` — all styling, logical properties throughout so RTL and LTR share one sheet.
- `app.js` — language toggle, remembers the choice in `localStorage`.
- `favicon.svg`
- `assets/` — one screenshot per work item, 800x600, shown in the work section.

## Which language opens first

Order: `?lang=ar` or `?lang=en`, then the stored choice in `localStorage`,
then the browser's own language (Arabic for an Arabic browser, English for
anything else), then the served default, which is Arabic. The head runs a
small inline script that sets `data-lang`, `lang` and `dir` before first
paint, so an English visitor never sees Arabic and then a flip; `app.js`
reads the same order. The toggle writes `localStorage` as before and beats
the browser from then on. `app.js` carries `?v=` in `index.html`, so a cached
old copy cannot pair with new HTML; bump it when `app.js` changes.

The served HTML is still Arabic: `title`, `meta description`, `og:*` and the
canonical are Arabic in the source, and scripts cannot change what crawlers
and link previews read. That is a separate decision, not a bug in the toggle.

## The work section

The English side has a `#work-en` section listing what has actually been built:
Beit El-Ful, Elite Dental Clinic, Supermarket Al-Amal, the API behind it, Abeer
Al-Molouk, Daftari, Game Studio Idle, and the automation flows. Each item gives what it does, who it
is for, the one interesting part, and a link to the live thing. Arabic-only
projects say so in their tag. There is no screenshot for the automations, because
there is nothing public to show yet; that item spans the row instead.

Each item carries its live link and, where the repository is public, a code link
next to it. The API item has no screenshot, so it spans the row like the
automations item.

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

## The fix block

Under the four service cards sits `Three kinds of fix` / `ثلاثة أنواع من الإصلاح`,
built with the same `.bench` and `.roles` markup as the work-division block below
it: React, layout and forms, Rails, each with the symptoms and the list of what
gets fixed. It carries the detail that used to live on the old portfolio page
(me.strivinglearner.systems, retired 27 December 2026), which is the only part of
that page this site did not already have.

## Footer

The footer carries the one-line position: Rails and React, the fixes in between,
available for small clearly scoped jobs, and the code on github.com/hasancraft.
It is the only place the site names the stack as an identity rather than a service.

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
