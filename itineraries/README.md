# Itinerary page template — how to build a new one

This folder holds **multi-day itinerary pages**. They reuse the existing
Expedition Yorkshire design system (`/assets/css/styles.css`) plus a small
itinerary-only stylesheet (`/assets/css/itinerary.css`) and the site's shared
JavaScript (`/assets/js/main.js`). **No framework, CMS or build step** is
involved — each itinerary is one self-contained HTML file.

The reference implementation is:

```
/itineraries/3-days-all-creatures-fans/index.html
```

To create a new itinerary page, **copy that file** into a new folder and
replace the marked content. Everything else is reusable as-is.

---

## 1. Create the folder

```
/itineraries/<url-slug>/index.html
```

e.g. `/itineraries/2-days-bronte-country/`. The slug becomes the URL.

Do **not** create `/itineraries/index.html` (a hub) unless asked — the
breadcrumb's "Itineraries" is intentionally plain text, not a link.

## 2. What is reusable verbatim (don't rewrite)

These blocks are identical to every tour page — copy them unchanged:

- The whole `<head>` boilerplate (fonts, favicon, theme-color, CSS links).
- The `<header class="site-header">` mega-menu nav.
- The `<footer class="site-footer">`.
- The `.mobile-drawer`, the `#enquiry-modal`, the `#booking-dock`, the
  `.consent` bar.
- The `<script src="/assets/js/main.js?v=8">` include and the small inline
  itinerary script at the bottom (jump-nav active state + gallery lightbox).
- `/assets/css/itinerary.css` — all itinerary components live here, so a
  styling change applies to every itinerary page at once. Bump the `?v=`
  query when you change it.

GTM, Consent Mode and Microsoft Clarity are injected automatically by
`functions/_middleware.js` + `main.js` — **nothing to add per page.**

### Container width — use `.itin-wrap`, not `.wrap`

Itinerary sections use **`.itin-wrap`** (max-width 1440, inline padding
`var(--itin-pad)` = 56px desktop / 20px mobile) **instead of the default
`.wrap`** (max 1200). This lines the content's outer edges up with the site
**header** (and footer), so the page reads full-width and premium rather than
boxed-in. The breadcrumb, gallery, two-column body, hero inner and final CTA
all use `.itin-wrap`, so they share one left/right edge. If you add a new
full-width itinerary section, wrap it in `.itin-wrap` too. `--itin-pad` mirrors
the header's own inset — don't invent a new max-width or padding.

### Page layout at a glance

1. **Hero** (`.itin-hero`, dark, full-bleed photo) — a two-column grid
   (`.itin-hero-grid`): the left column (`.itin-hero-main`) holds the title, the
   description and the key facts strip (`.itin-hero-facts`); the right column is
   a dedicated **price + enquiry card** (`.itin-hero-cta`) with the price, the
   Check-availability button and the no-deposit line. The inner uses `.itin-wrap`
   padding so the left edge lines up with the header. At ≤1024px the grid stacks
   and the price card drops below the content. The facts strip shows hairline
   dividers on one row (desktop) and switches to a clean gap when it wraps so no
   stray divider appears.
2. **Jump-nav** (`.itin-jumpnav`, sticky).
3. **Gallery** (`.itin-gallery`, full width — see §7 for image counts).
4. **Body** (`.itin-layout`) — a two-column grid: **one** content column
   (`.itin-main`) holding every content section as a `.itin-block`, and a
   **sticky sidebar** (`.itin-aside` → `.itin-sidecard`) with duration, group,
   price and a persistent Check-availability button. Consecutive `.itin-block`s
   are separated by a hairline divider (`border-top`) that spans the content
   column, giving consistent section rhythm. The content order is Overview →
   Day by day → Where to stay → Price → **Designed by Andrew → Guest review** →
   FAQs — designer and review are **blocks inside the column**, not separate
   full-width bands, so they get the same divider and the sidebar stays with
   them. The sidebar is desktop-only; at ≤1024px it is hidden and the
   `#booking-dock` (mobile/tablet sticky CTA) takes over, so there is never a
   duplicate CTA box. The dock is hidden on desktop by CSS.
5. **Final CTA** (`.cta-band`, full-width) — the only full-width band after the
   two-column body, before the footer.

## 3. What to populate per itinerary (the content zones)

Each zone is marked with an HTML comment (`<!-- ====== SUMMARY ====== -->` etc.):

| Zone | Replace |
|------|---------|
| `<title>`, meta description, canonical, OG tags | Page SEO metadata |
| JSON-LD (`TouristTrip`, `BreadcrumbList`, `FAQPage`) | Trip name, per-day `itemListElement`, FAQs |
| Breadcrumb | Current page name |
| Hero (`.itin-hero`) | Eyebrow, `<h1>`, sub, hero image (`preload` link too) |
| Hero facts (`.itin-hero-facts`) | Who it's for, duration, group, pace, best months (one `<li>` each) |
| Hero price/CTA (`.itin-hero-cta`) | Price (or `[ANDREW]`) + Check-availability |
| Sticky sidebar (`.itin-sidecard`) | Duration, group, price (or `[ANDREW]`) + Check-availability |
| Gallery (`.itin-gallery`) | 5–10 images, labelled by day (see §7 for counts) |
| Overview | Summary para, "this trip includes", highlight per day, right/less-good |
| Day-by-day (`.itin-day`) | One `<article class="itin-day">` per day |
| Where to stay (`.itin-hotel`) | Hotel cards: image + `[ANDREW]` name/details |
| Price section | Total, per-person maths, included/excluded cards |
| Designed by Andrew | Bio line + "based on a real trip" |
| Guest review | Real approved review (or `[ANDREW]` placeholder) |
| FAQs (`.faq`) | Questions + answers (sourced from the tour pages) |

Keep the facts/price in the **hero**, the **sidebar** and (if used) the
`#booking-dock` consistent — they describe the same trip.

## 4. Itinerary length is flexible

The day-by-day section is just a list of `.itin-day` articles. **Add or remove
`<article class="itin-day">` blocks** for a 2-day, 4-day, 5-day trip — the
layout alternates image side automatically (`:nth-child(even)`). Update:

- the hero facts (`.itin-hero-facts`) and the sidebar duration/group,
- the jump-nav (unchanged — same five anchors),
- the overview "one highlight per day" list,
- the JSON-LD `itemListElement` (one per day, `numberOfItems`).

The two-column body and sticky sidebar are length-agnostic — they work the
same for a 2-day or a 5-day trip with no layout changes.

## 5. Optional sections can be removed cleanly

Every content section — overview, day-by-day, where-to-stay, price, designed by
Andrew, guest review and FAQs — is a self-contained
`<section class="itin-block">…</section>` inside `.itin-main`. Delete any of
them (or the full-width gallery band) wholesale with **no layout breakage**: the
`.itin-block` hairline dividers re-flow automatically and the sidebar stays
sticky against whatever remains. The jump-nav links to `#overview`,
`#day-by-day`, `#where-to-stay`, `#price`, `#faqs` — if you drop a section,
remove its jump-nav `<a>` too (`#designer` / `#review` have no jump-nav link).

## 6. Enquiry identification (important)

Every enquiry CTA on the page uses:

```html
<button class="btn btn-primary" data-open-enquiry data-enquiry
        data-tour="<ITINERARY NAME> (itinerary)">Check availability</button>
```

`main.js` writes `data-tour` into the enquiry form's "Tour / interest" field
(adding the option if it isn't already there), so the itinerary is **identified
in the enquiry email with no backend change**. Also set the modal form's
`data-tour` and add a matching first `<option … selected>` in the tour `<select>`.
Keep the itinerary name consistent across all CTAs, the form, and the select.

## 7. Images

- Pull from `/assets/images/**` (already web-optimised `.webp`). Prefer tour
  folders matching the days (`all-creatures-tour`, `yorkshire-dales-castles`
  has none of its own — borrow from `multi-day-expeditions`, `whitby-moors-coast`).
- Always set explicit `width`/`height` (get them with
  `sips -g pixelWidth -g pixelHeight <file>`), descriptive `alt`, and
  `loading="lazy"` on everything **except** the hero (`loading="eager"
  fetchpriority="high"` + a `<link rel="preload">`).
- Where a needed photo doesn't exist, leave a highlighted `[ANDREW]`
  placeholder and list it for Andrew rather than inventing one.
- **Gallery:** the grid is uniform (4 columns on desktop/tablet, 2 on mobile),
  so it tiles cleanly with **no gaps**. It looks most balanced with a photo
  count that fills full rows — **8 is ideal** (two rows of four); 6 also works
  well. A short final row left-aligns and still reads fine.
- **Where-to-stay photos** are illustrative until Andrew confirms the hotels —
  keep the `.illus-tag` ("Illustrative photo") badge on each image and the
  `[ANDREW]` name/details below. The `<img>` inside `.itin-hotel-media` is
  **absolutely positioned** on purpose: that lets the container's `aspect-ratio`
  control the height so both cards render at exactly the same size regardless of
  the source image's own (often portrait) dimensions. Don't switch it back to an
  in-flow `height:100%` image — portrait sources then make the boxes unequal.

### CSS gotcha — spacing tokens

`styles.css` only defines the **even** spacing steps (`--s-1/2/4/6/8/12/16/24/32`).
The itinerary design also uses `--s-5/7/10/14/20`; these are defined at the top
of `itinerary.css`. If you move spacing rules elsewhere or see padding/gaps
collapse to zero, a missing `--s-*` token is the usual cause — an undefined CSS
variable makes the whole declaration invalid, so the property falls back to 0.

## 8. `[ANDREW]` placeholders

Use `<span class="andrew">[ANDREW — …]</span>` inline, or
`<p class="andrew-block">…</p>` for a block. Both render in loud amber with a
flag, so outstanding content is obvious in the demo. **Remove the class (and
fill the content) to go live.** Never invent prices, reviews or tour details.

## 9. SEO / structured data

- Keep the `TouristTrip` + `BreadcrumbList` + `FAQPage` JSON-LD in step with the
  visible page. Validate at https://validator.schema.org/.
- The `Offer` block is prepared as an HTML comment — drop it into `TouristTrip`
  and fill the GBP price **only once Andrew confirms it**. No unconfirmed price
  goes in structured data.

## 10. Before launch (currently noindex)

While in demo/preview the page carries `<meta name="robots" content="noindex,
nofollow">` and `/itineraries/*` has an `X-Robots-Tag: noindex` rule in
`_headers`. **To publish for real:** remove the robots meta, remove/adjust the
`_headers` rule, add the page to `sitemap.xml` and to the relevant navigation,
and (optionally) build an `/itineraries/` hub so the breadcrumb can link.
