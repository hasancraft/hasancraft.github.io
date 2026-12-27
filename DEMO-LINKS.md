# Work links

These are also listed in the English work section of the site (`#work-en`). Each
line says what the page actually does, so a link can be sent with one honest
sentence.

## Restaurant menu, Arabic RTL

- Live: https://hasancraft.me/beit-elful-demo/
- Code: https://github.com/hasancraft/beit-elful-demo
- What it does: a fuul and ta'meya menu where every dish has a quantity
  stepper, and the whole order leaves as one prepared WhatsApp message with
  names, quantities and prices. No login, no cart on a server.

## Clinic booking, Arabic RTL

- Live: https://hasancraft.me/clinic-booking-site/
- Code: https://github.com/hasancraft/clinic-booking-site
- What it does: the visitor picks a service, then a day and a time, then leaves
  their details. Each step checks its own input before the next one opens.

## Supermarket price search and barcode, Arabic RTL

- Live: https://hasancraft.me/shop-scanner-app/
- Code: https://github.com/hasancraft/shop-scanner-app
- API: https://github.com/hasancraft/shop-scanner-api
- What it does: search a price list by name, or point the camera at a barcode
  and get the product, price and stock back. Scanning runs in the browser with
  no app install; a Rails and PostgreSQL API behind it feeds the prices.

## The API behind the supermarket, Rails and PostgreSQL

- Live: https://shop-scanner-api.onrender.com/api/products?q=
- Code: https://github.com/hasancraft/shop-scanner-api
- What it does: a read-only JSON API for products and barcodes, plus a
  password-protected admin dashboard for adding and editing stock. Postgres in
  production; free hosting tier, so the first request after a quiet spell can
  take a few seconds.

## Two more, if the first three do not fit the brief

- Perfume brand page: https://hasancraft.me/abeer-perfume-demo/
  (https://github.com/hasancraft/abeer-perfume-demo)
- Product landing page: https://hasancraft.me/daftari-landing/
  (https://github.com/hasancraft/daftari-landing)

Screenshots for every item except the API and the automations are in `assets/`
and are shown in the work section.
