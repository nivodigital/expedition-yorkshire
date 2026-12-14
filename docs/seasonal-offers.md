# Seasonal offers (Winter + Christmas) — how to manage & remove

Added for Andrew's winter/Christmas promotion. All changes are confined to the **homepage** (`index.html`) and are self-contained so they can be removed in minutes with no effect on the rest of the site.

## What was added (all in `index.html`)
Three clearly-marked blocks, each wrapped in `<!-- ====== SEASONAL OFFERS … ====== -->` comments:
1. **`<style id="ey-seasonal-offers-css">`** — in `<head>`, all the offer/banner CSS (scoped with `.ey-so-*` / `#seasonal-offers`).
2. **Seasonal banner** (`<aside class="ey-so-banner">`) — the slim strip just below the hero, links to `#seasonal-offers`.
3. **Offers section** (`<section id="seasonal-offers">`) — the two offer cards, placed after "Featured tours".

No shared files (`styles.css`, `main.js`) were changed, so there is **no cache-version bump** to manage and nothing to undo elsewhere.

## Booking behaviour (important)
Both offer CTAs are **"Ask a question"** and open the **enquiry form** (not a Bókun calendar), with the offer pre-selected in the enquiry's "Which tour or interest" field:
- Winter → `Winter Day Tour Offer (£795)`
- Christmas → `Christmas Half-Day – Helmsley & North York Moors (£545)`

This is deliberate: at the time of build the Bókun day-tour products still price at **£985** (not the £795 offer), and **no Bókun product exists for the £545 Christmas half-day**. Per the brief, we do **not** send customers to a calendar that would charge the wrong price. See "Enabling direct booking" below.

## To remove / deactivate when the offers expire
Delete the three marked blocks in `index.html`:
- the `<style id="ey-seasonal-offers-css"> … </style>` block, and
- the `SEASONAL OFFERS BANNER` block, and
- the `SEASONAL OFFERS SECTION` block.

Each has a matching `/SEASONAL OFFERS …` closing comment, so each is easy to select and delete. Removing all three fully reverts the homepage. (To deactivate just one offer, delete only its `<article class="ey-so-card">` and, if you want, switch the grid to a single card.)

Then commit and let Cloudflare redeploy. Nothing else needs touching.

## Expiry dates
- **Winter offer:** must be purchased and taken **before 28 February 2027** (stated on the card).
- **Christmas half-day:** Andrew has **not** confirmed an expiry — none is stated on the card or assumed. Add one here and on the card if/when he confirms.

## Enabling direct "Check availability and book" (optional, needs Andrew + Bókun)
If Andrew wants the offers bookable directly (not via enquiry), he would need to, in Bókun (we must not change Bókun ourselves):
- **Winter £795:** reflect the £795 winter rate on the day-tour experiences (or provide a discount/promo mechanism), then give us the experience id(s).
- **Christmas £545:** create a dedicated "Christmas Helmsley & North York Moors half-day" experience at £545 and give us its experience id.

Once an id exists, the card CTA can be switched from the enquiry pattern to the booking pattern used elsewhere on the site:
`<button class="btn btn-primary" data-open-enquiry data-tour="…" data-bokun-id="THE_ID">Check availability and book</button>`
