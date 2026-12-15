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

This is deliberate and **confirmed by Andrew (Dec 2026): both offers remain enquiry-only for now**, until he confirms how he will accommodate the promotional prices in Bókun. At the time of build the Bókun day-tour products still price at **£985** (not the £795 offer), and **no Bókun product exists for the £545 Christmas half-day**. We do **not** send customers to a calendar that would charge the wrong price. See "Enabling direct booking" below.

## To remove / deactivate when the offers expire
Delete the three marked blocks in `index.html`:
- the `<style id="ey-seasonal-offers-css"> … </style>` block, and
- the `SEASONAL OFFERS BANNER` block, and
- the `SEASONAL OFFERS SECTION` block.

Each has a matching `/SEASONAL OFFERS …` closing comment, so each is easy to select and delete. Removing all three fully reverts the homepage. (To deactivate just one offer, delete only its `<article class="ey-so-card">` and, if you want, switch the grid to a single card.)

Then commit and let Cloudflare redeploy. Nothing else needs touching.

## Expiry dates (confirmed by Andrew, Dec 2026)
- **Both offers are valid until 28 February 2027, and the tours must be taken by this date.**
- At Andrew's specific request, the wording **"Must be taken by 28 February 2027."** is shown **in bold** on both promotional cards and in the homepage banner, to avoid any misunderstanding.

## Seasonal offers popup (homepage only)
A promotional popup was added to the homepage (`index.html`) to make the offers more prominent, **in addition to** the banner and cards. Like the rest, it is self-contained and removable. Three clearly-marked blocks:
1. **`<style id="ey-so-popup-css">`** — in `<head>`, all popup CSS (scoped under `#ey-so-popup`).
2. **Popup markup** (`<div id="ey-so-popup">`) — just before the `main.js` script near `</body>`.
3. **`<script id="ey-so-popup-js">`** — the behaviour, immediately after the markup. No shared files changed; no third-party library.

**Behaviour (all self-contained, no `main.js` change):**
- Homepage only (it only exists in `index.html`).
- Appears **5 seconds** after load, **only if** the cookie consent banner and any other modal/drawer are not open (it detects `#consent` without `.hide`, `#enquiry-modal.open`, and `body{overflow:hidden}`); if something is open at 5s it waits and shows once clear (≈60s cap).
- **Once per browser session** (`sessionStorage` key `ey-so-popup-seen`).
- Close button, backdrop click, and **Esc** all close it; focus is trapped while open and restored on close (`role="dialog"`, `aria-modal`).
- Each offer has its **own enquiry CTA** using the same `data-open-enquiry data-enquiry data-tour="…"` pattern as the cards, so it opens the existing enquiry form with the offer pre-selected. The popup **closes before** the enquiry opens (no overlapping modals). Still **enquiry-only** — no Bókun.
- **Auto-stops from 1 March 2027 (UK time)** — the script returns early once `Date.now() >= 2027-03-01T00:00:00Z` (UK is on GMT through February). No manual removal needed after that date, though you can delete the three blocks any time.

**To remove the popup:** delete the three marked blocks (`<style id="ey-so-popup-css">`, the `SEASONAL OFFERS POPUP` markup, and `<script id="ey-so-popup-js">`). The banner and cards are independent and unaffected.

## Follow-up actions — confirm with Andrew in January 2027
1. **Potential rename — Christmas → Valentine's half-day.** Andrew is considering renaming the "Christmas Helmsley & North York Moors" half-day to a **Valentine's half-day** at approximately **5 January 2027**. _Do not change the name or schedule any automatic change yet_ — this is recorded here only as a reminder to confirm with Andrew in January. If confirmed, update in `index.html`: the card kicker/heading, the `data-tour` value on its CTA (so the enquiry pre-selection matches), the banner text, **and the matching offer in the popup** (its `.ey-pop-kicker`, `.ey-pop-sub`, and the CTA `data-tour`/`aria-label`). Keep the `data-tour` strings identical across card, banner-less and popup so there is a single enquiry option per offer.
2. **Bókun promotional pricing.** Andrew will confirm how he wants to accommodate the £795 winter rate and the £545 Christmas half-day in Bókun. Until then both offers stay enquiry-only (see "Enabling direct booking" below).

## Enabling direct "Check availability and book" (optional, needs Andrew + Bókun)
If Andrew wants the offers bookable directly (not via enquiry), he would need to, in Bókun (we must not change Bókun ourselves):
- **Winter £795:** reflect the £795 winter rate on the day-tour experiences (or provide a discount/promo mechanism), then give us the experience id(s).
- **Christmas £545:** create a dedicated "Christmas Helmsley & North York Moors half-day" experience at £545 and give us its experience id.

Once an id exists, the card CTA can be switched from the enquiry pattern to the booking pattern used elsewhere on the site:
`<button class="btn btn-primary" data-open-enquiry data-tour="…" data-bokun-id="THE_ID">Check availability and book</button>`
