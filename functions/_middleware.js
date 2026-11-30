/**
 * Cloudflare Pages middleware — Google Tag Manager container (GTM-T9NBZTF7).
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
 */

const GTM_ID = "GTM-T9NBZTF7";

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

  try {
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return response;

    return new HTMLRewriter()
      .on("head", {
        element(el) { el.append(CONSENT_DEFAULT + GTM_HEAD, { html: true }); }
      })
      .on("body", {
        element(el) { el.prepend(GTM_BODY, { html: true }); }
      })
      .transform(response);
  } catch (err) {
    // Never let tag injection break the page — serve the original response.
    return response;
  }
}
