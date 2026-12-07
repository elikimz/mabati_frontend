# Roof Solutions growth guide

The public site uses **https://www.rollingmills.online** as its canonical host. The non-`www` host currently redirects to it. The published sitemap is **https://www.rollingmills.online/sitemap.xml**. Keep all business and catalogue details consistent with what Roof Solutions can verify.

## 1. Add the site to Google Search Console

1. Sign in to the Google account that should own Search Console and add `https://www.rollingmills.online/` as a URL-prefix property. A Domain property can cover both host variants, but its verification may require a DNS record; this rebuild did not touch DNS. Use a verification method already available to you, such as the existing HTML verification file, if it is associated with your account.
2. In Search Console, open **Sitemaps** and submit `https://www.rollingmills.online/sitemap.xml`.
3. Check **Pages / Indexing** for excluded and indexed URLs. The `/thank-you` page is intentionally `noindex`; normal shop, product, category and information pages are intended to be indexable.
4. Use **URL inspection** on the home page, shop, a product page, `/get-quote`, and `/contact`. Check Google's crawl result, then request indexing after the live deployment if needed. Allow time for recrawling; submission is not a ranking guarantee.

## 2. Create or verify a Google Business Profile

1. Create or claim the profile only if Roof Solutions is eligible under Google's current business-profile rules.
2. Enter the real business name, phone, hours, service area and website. The public website states that there is a Nairobi office and delivery across Kenya, but does not publish a verified street address. Do not invent an address or imply a staffed public shop unless that is accurate.
3. Verify the profile using the method Google offers for the actual business. Add only genuine business photos you own or are authorized to use, with accurate captions.
4. Link the profile to `https://www.rollingmills.online/` and keep its phone, hours and delivery wording aligned with the website.

## 3. Ask for genuine customer reviews

Invite real customers to leave an honest Google review after a genuine transaction or service interaction. Share the Google review link neutrally; do not offer incentives, ask only satisfied customers, write reviews on customers' behalf, or publish fabricated testimonials. Reply courteously and do not reveal private order details in a public response.

## 4. Set up GA4 and Google Ads conversions

The site currently contains an **Ads conversion-tag template only**. It does not include a supplied Ads ID/labels or a GA4 Measurement ID. Before enabling measurement, create or confirm the appropriate Google Ads conversion actions and GA4 property, then provide their identifiers to whoever maintains the site.

In `index.html`, replace these exact placeholders and preserve the surrounding quotes:

```js
const adsId = "AW-XXXXXXXXXX";
const labels = {
  call: "PASTE_CALL_LABEL",
  whatsapp: "PASTE_WHATSAPP_LABEL",
  quote: "PASTE_QUOTE_LABEL"
};
```

Use the actual Google Ads conversion ID (format `AW-…`) and the matching conversion labels from Google Ads. The tag is configured with `send_page_view: false`. It records contact-link clicks and a quote-form handoff to `/thank-you`; it does not send form-field values as conversion parameters. Do not add names, phone numbers, email addresses, message contents or other personal data to analytics events. Quote tracking records the website's handoff to WhatsApp, **not** whether the visitor presses Send in WhatsApp.

For GA4, create or select the correct property, obtain its `G-…` Measurement ID, and add it through your approved tag setup (for example, Google Tag Manager). Configure only the events and consent handling that match your privacy notice and business needs. Mark a GA4 event as a key event only if it is a meaningful completed business action; do not treat page views as quote conversions. Avoid counting both a GA4-imported event and a native Google Ads conversion for the same action as separate primary conversions.

### Test using Google Tag Assistant

1. Install/open Google Tag Assistant and connect it to `https://www.rollingmills.online/` after the verified IDs and labels have been deployed.
2. Confirm the Google tag loads with the expected Ads ID and that ordinary page visits do not fire a conversion.
3. Click the phone link and WhatsApp link separately; confirm the matching call and WhatsApp conversion events use the intended labels and contain no personal data.
4. Submit a test quote using non-personal test values. Confirm the WhatsApp compose page opens, `/thank-you` loads, and the quote conversion fires once after the handoff. The site cannot observe whether the WhatsApp message is actually sent.
5. Remove test records/messages from the test device as appropriate. Do not use real customer data for tag testing.

## 5. Update Google Search campaigns

Use the ready-to-paste headlines, descriptions, sitelinks, callouts and keyword lists in [`GOOGLE-ADS-COPY.md`](./GOOGLE-ADS-COPY.md). Recommended landing-page matches are:

- General Kenya roofing-material searches: `/` or `/shop`.
- Box profile intent: `/category/box-profile`.
- Corrugated-sheet intent: `/products/mrm-galsheet-corrugated` (the displayed product name comes from the catalogue; do not add another company's name to ad text or keyword targeting without approval).
- Roman tile intent: `/products/roman-tile`.
- Quote-intent searches: `/get-quote`.
- Contact-intent searches: `/contact`.

Before enabling an ad group, open its final URL on a phone and confirm the page title/product H1, current KSh price where available, quote action and call/WhatsApp controls are visible and working. Keep ad claims limited to statements actually present on the landing page. Add the required negative keywords from the copy sheet and review search terms regularly.

## 6. Appeal “Unsupported language” after the live site is checked

Once the English pages are live and readable to a normal visitor and Google AdsBot, open the disapproved ad or policy notice in Google Ads and use **Appeal** / **Dispute decision** (the interface label can vary). Select or enter the reason **“Made changes to comply with policy”** and submit the appeal. Do not appeal before verifying the served landing-page HTML and redirects. A review may take time and an appeal does not guarantee approval.

## 7. Weekly checks

- Review Search Console indexing, crawl errors, sitemap status and the URL inspection of any changed landing pages.
- Review Google Ads search terms, spend, clicks, conversion diagnostics, final URLs and policy status; add irrelevant queries as negatives.
- Check that call, WhatsApp and quote-handoff events fire once each and that no personal data is present in analytics.
- Confirm product names, KSh prices, units and availability against the current catalogue; correct or remove stale claims promptly.
- Check phone/email/WhatsApp links, business hours and delivery wording against current business facts.
- Review mobile loading and accessibility after significant content or asset changes; replace branded image slots only with approved, real site photos.
