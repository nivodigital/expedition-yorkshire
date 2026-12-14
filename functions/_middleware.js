/**
 * Cloudflare Pages middleware — Google Tag Manager container (GTM-T9NBZTF7)
 * and host-aware noindex for non-production hosts.
 *
 * Runs on every request. For HTML responses only, it injects the two GTM
 * snippets at Google's recommended positions, using HTMLRewriter:
 *   - the GTM <script> is appended as the last child of <head>
 *     (i.e. immediately before </head>);
 *   - the GTM <noscript> is prepended as the first child of <body>
 *     (i.e. immediately after the opening <body> tag).
 *
 * Everything else (API JSON, CSS, JS, images, etc.) passes through untouched.
 * The transform is wrapped so that any failure falls back to the original
 * response — a fault here can never break page delivery. Because injection
 * happens once per response at a single choke point, exactly one GTM instance
 * loads per page. Existing Microsoft Clarity (in main.js) and the Google
 * Search Console meta tag are left completely untouched.
 *
 * NOINDEX SAFEGUARD (host-aware): every response served on a host that is NOT
 * one of the production custom domains below gets `X-Robots-Tag: noindex,
 * nofollow`. This covers the project's own *.pages.dev hostname, every branch
 * preview alias and every deployment-hash URL — so no preview/staging surface
 * can be indexed — while the live production domains stay fully indexable.
 * The check is on the request host, so it can NEVER apply to production, and
 * it is safe by default: any unknown host (e.g. a new preview surface) is
 * treated as non-production and noindexed. If a NEW production custom domain
 * is added, add it to PROD_HOSTS.
 */

const GTM_ID = "GTM-T9NBZTF7";

// Production hosts that MUST stay indexable. Everything else is noindexed.
const PROD_HOSTS = new Set([
  "www.expeditionyorkshire.com",
  "expeditionyorkshire.com",
]);

// Google Consent Mode v2 (advanced) — defaults MUST run before GTM loads.
// All four signals default to 'denied' so GA4 / Google Ads send only
// cookieless consent-mode signals (no non-essential cookies) until the
// visitor accepts. ads_data_redaction tightens ad data while denied.
// Returning visitors who accepted (versioned key) are upgraded immediately
// so no hits are lost. Accept/Decline updates are sent from main.js.
const CONSENT_DEFAULT =
  "<!-- Consent Mode v2 defaults -->\n" +
  "<script>(function(){window.dataLayer=window.dataLayer||[];" +
  "function gtag(){dataLayer.push(arguments);}window.gtag=window.gtag||gtag;" +
  "gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied'," +
  "ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});" +
  "gtag('set','ads_data_redaction',true);" +
  "try{if(localStorage.getItem('ey.consent.v2')==='accepted'){" +
  "gtag('consent','update',{ad_storage:'granted',analytics_storage:'granted'," +
  "ad_user_data:'granted',ad_personalization:'granted'});}}catch(e){}" +
  "})();</script>\n" +
  "<!-- End Consent Mode v2 defaults -->\n";

const GTM_HEAD =
  "<!-- Google Tag Manager -->\n" +
  "<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':\n" +
  "new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],\n" +
  "j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=\n" +
  "'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);\n" +
  "})(window,document,'script','dataLayer','" + GTM_ID + "');</script>\n" +
  "<!-- End Google Tag Manager -->";

const GTM_BODY =
  "<!-- Google Tag Manager (noscript) -->\n" +
  '<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=' + GTM_ID + '"\n' +
  'height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>\n' +
  "<!-- End Google Tag Manager (noscript) -->\n";

export async function onRequest(context) {
  const response = await context.next();

  // Host-aware noindex. Apply to every response whose host is not a known
  // production domain, BEFORE the HTML-only GTM transform, so non-HTML assets
  // on preview hosts are covered too. Wrapped so a fault can never break
  // delivery.
  let out = response;
  try {
    const host = new URL(context.request.url).hostname.toLowerCase();
    if (!PROD_HOSTS.has(host)) {
      out = new Response(response.body, response);
      out.headers.set("X-Robots-Tag", "noindex, nofollow");
    }
  } catch (err) {
    out = response;
  }

  try {
    const contentType = out.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return out;

    return new HTMLRewriter()
      .on("head", {
        element(el) { el.append(CONSENT_DEFAULT + GTM_HEAD, { html: true }); }
      })
      .on("body", {
        element(el) { el.prepend(GTM_BODY, { html: true }); }
      })
      .transform(out);
  } catch (err) {
    // Never let tag injection break the page — serve the response as-is.
    return out;
  }
}
