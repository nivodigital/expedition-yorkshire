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
  styling change applies to every itinerary page at once.

GTM, Consent Mode and Microsoft Clarity are injected automatically by
`functions/_middleware.js` + `main.js` — **nothing to add per page.**

## 3. What to populate per itinerary (the content zones)

Each zone is marked with an HTML comment (`<!-- ====== SUMMARY ====== -->` etc.):

| Zone | Replace |
|------|---------|
| `<title>`, meta description, canonical, OG tags | Page SEO metadata |
| JSON-LD (`TouristTrip`, `BreadcrumbList`, `FAQPage`) | Trip name, per-day `itemListElement`, FAQs |
| Breadcrumb | Current page name |
| Hero | Eyebrow, `<h1>`, sub, hero image (`preload` link too) |
| Summary (`.itin-facts`) | Who it's for, length, group, pace, best months, base |
| Price card (`.itin-cta-card`) | Price (or `[ANDREW]` placeholder) |
| Gallery (`.itin-gallery`) | 5–10 images, labelled by day |
| Overview | Summary para, "this trip includes", highlight per day, right/less-good |
| Day-by-day (`.itin-day`) | One `<article class="itin-day">` per day |
| Where to stay (`.itin-hotel`) | Hotel cards (or `[ANDREW]` placeholders) |
| Price section | Total, per-person maths, included/excluded |
| Designed by Andrew | Bio line + "based on a real trip" |
| Guest review | Real approved review (or `[ANDREW]` placeholder) |
| FAQs (`.faq`) | Questions + answers (sourced from the tour pages) |

## 4. Itinerary length is flexible

The day-by-day section is just a list of `.itin-day` articles. **Add or remove
`<article class="itin-day">` blocks** for a 2-day, 4-day, 5-day trip — the
layout alternates image side automatically (`:nth-child(even)`). Update:

- the hero "3 days / 3 nights" facts,
- the jump-nav (unchanged — same five anchors),
- the overview "one highlight per day" list,
- the JSON-LD `itemListElement` (one per day, `numberOfItems`).

## 5. Optional sections can be removed cleanly

Each section is a self-contained `<section>…</section>`. Delete any of these
wholesale with **no layout breakage**: gallery, "designed by Andrew", guest
review, where-to-stay. The jump-nav links to `#overview`, `#day-by-day`,
`#where-to-stay`, `#price`, `#faqs` — if you drop a section, remove its
jump-nav `<a>` too.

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
