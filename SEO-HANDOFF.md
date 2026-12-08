# SEO and phone handoff

## Verified in the repository

- Business: Rolling Mills Mabati Factory
- Phone: 0788 800 540; international tel link: `tel:+254788800540`
- WhatsApp: the same number, `254788800540`
- Email: sales@rollingmillsmabatifactory.site
- Address: Eastern Bypass, Mombasa Road, Kenya
- Canonical site URL: https://www.rollingmill.site (the apex domain redirects to `www`)

## One list of missing information

1. Real Google Ads conversion ID and labels for quote and phone actions.
2. Confirmation of true opening hours; none were added because the current site did not state any.
3. Confirmation that the current address is the preferred public address and, if available, a more precise pin or postal address.
4. Additional real product photos supplied by the business. The implementation uses the existing supplied images and the existing delivery photo; no stock photography was added.
5. Product category URLs and category-specific copy, if the business wants separate landing pages beyond the current catalogue.
6. A final check of which product names appear in the active Google Ads account; the repository does not contain the Ads account or campaign text.

## Deployment and rollback

The working branch is `phone-seo-improvements`. The rollback branch `archive-before-phone-seo` points at the repository state before these changes. To roll back locally, switch to the archive branch or reset the deployment to that branch. Do not delete the archive branch until the live deployment has been checked.

## Verification still required on the live deployment

Run `curl -sS https://www.rollingmill.site/`, `/products`, `/get-quote`, and `/contact` and confirm the expected visible body text, local phone number, canonical URL, and JSON-LD are present in the response. Check `/robots.txt`, `/sitemap.xml`, and an unknown URL for a real 404 status. Test at mobile width with browser DevTools and run Lighthouse after the preview is deployed. The repository build passes; a live Lighthouse score cannot be honestly reported until the preview/live deployment is available.
