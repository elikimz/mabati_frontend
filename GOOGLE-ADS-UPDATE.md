# Google Ads update

## Recommended landing pages

Use `/` for broad searches such as `mabati prices in Kenya` and `/products` for `browse roofing products`. Use `/get-quote` for quotation-intent ad groups. Use `/contact` when the ad group focuses on calling, WhatsApp, location or enquiry details.

## Headlines (30 characters or fewer)

1. Mabati Prices in Kenya
2. Roofing Sheets in Kenya
3. Browse Mabati Products
4. Request a Quotation
5. Roofing & Building Materials
6. Check Current KSh Prices
7. Confirm Sheet Lengths
8. Mabati Product Catalogue
9. Get a Roofing Quote
10. Call Rolling Mills
11. Mabati for Your Project
12. Roofing Products in Kenya
13. Ask About Mabati Prices
14. Choose Your Sheet Length
15. Contact Rolling Mills

## Descriptions (90 characters or fewer)

1. Browse mabati and roofing products, then confirm current KSh prices and lengths.
2. Request a quotation with your product, measurements, quantity and location.
3. Contact Rolling Mills Mabati Factory by phone or WhatsApp about roofing products.
4. Browse roofing products in Kenya and confirm delivery or collection arrangements.

## Sitelinks

- Browse Products — See mabati and roofing products with listed KSh prices. — `https://mabati-frontend.vercel.app/products`
- Request a Quotation — Share product, measurements, quantity and location. — `https://mabati-frontend.vercel.app/get-quote`
- Contact Us — Call or WhatsApp the team about your roofing enquiry. — `https://mabati-frontend.vercel.app/contact`
- About Rolling Mills — Learn about the business and product catalogue. — `https://mabati-frontend.vercel.app/about`
- Mabati Prices — Browse current listed prices in Kenyan shillings. — `https://mabati-frontend.vercel.app/products`
- Roofing Materials — Explore roofing products and confirm specifications. — `https://mabati-frontend.vercel.app/products`

## Callouts

- Prices in KSh
- Confirm Sheet Lengths
- Request a Quotation
- Delivery or Collection Options
- Phone and WhatsApp Enquiries
- Roofing Products in Kenya

## Keyword suggestions

Phrase match: `"mabati prices in kenya"`, `"roofing sheets kenya"`, `"mabati roofing products"`, `"iron sheets kenya"`, `"roofing materials kenya"`, `"mabati quotation"`, `"roofing sheet prices"`, `"mabati near me"`

Exact match: `[mabati prices kenya]`, `[roofing sheets kenya]`, `[mabati quotation]`, `[roofing materials kenya]`, `[iron sheets kenya]`, `[mabati near me]`

Negative keywords to review: `jobs`, `careers`, `vacancy`, `course`, `training`, `used`, `free`, `second hand`, `how to make`, `manufacturing machine`, `pdf`, `definition`.

## Call asset

Add a call asset in Google Ads using **Assets → Calls → +**, then enter the business number in local or international format as requested by the Ads interface: **0788 873 611 / +254 788 873 611**. Use the call conversion action only after pasting the real Google Ads conversion ID and call label into the project.

## Conversion IDs

Paste the real values into the deployment environment as:

```env
VITE_GOOGLE_ADS_ID=AW-XXXXXXXXXX
VITE_GOOGLE_ADS_QUOTE_LABEL=QUOTE_CONVERSION_LABEL
VITE_GOOGLE_ADS_CALL_LABEL=CALL_CONVERSION_LABEL
```

The placeholder values are intentionally not conversions. The tag scaffold is in `index.html`; tel clicks are tracked centrally in `src/main.tsx`, and the quote conversion fires on `/thank-you`.
