import fs from "node:fs/promises";
import fsSync from "node:fs";
import path from "node:path";

const OUT = path.resolve("dist");
const SITE = "https://www.rollingmills.online";
const API = process.env.PRERENDER_API_URL || "https://mabati-tt8z.onrender.com";
const TODAY = new Date().toISOString().slice(0, 10);
const PHONE_DISPLAY = "+254 788 873 611";
const PHONE_LINK = "+254788873611";
const WHATSAPP = "254788873611";
const EMAIL = "info@rollingmills.online";
const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
const slugify = (value = "") => String(value).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const price = (value) => value == null || value === "" ? null : `KSh ${Number(value).toLocaleString("en-KE", { maximumFractionDigits: 2 })}`;
const unitLabel = (value = "") => ({ meter: "m", metre: "m", meters: "m", metres: "m", millimeter: "mm", millimetre: "mm", kilogram: "kg", kilograms: "kg" })[String(value).toLowerCase()] || value;
const itemPrice = (item) => {
  const from = price(item.price_from), to = price(item.price_to);
  return from && to ? `${from}–${to}` : from || to || null;
};
const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

async function getJson(resource) {
  const response = await fetch(`${API}${resource}`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`Catalog request ${resource} failed: HTTP ${response.status}`);
  return response.json();
}

function localSource(stem, extensions = ["avif", "webp", "jpg", "jpeg", "png"]) {
  for (const ext of extensions) if (fsSync.existsSync(path.join(OUT, "images", `${stem}.${ext}`))) return `/images/${stem}.${ext}`;
  return null;
}
async function pickPhoto(stem) { return localSource(stem); }

function responsiveSrcset(stem, ext) {
  const entries = [480, 960, 1440].filter((width) => fsSync.existsSync(path.join(OUT, "images", `${stem}-${width}.${ext}`))).map((width) => `/images/${stem}-${width}.${ext} ${width}w`);
  if (fsSync.existsSync(path.join(OUT, "images", `${stem}.${ext}`))) entries.push(`/images/${stem}.${ext} 1200w`);
  return entries.join(", ");
}
function slot(name, label, source, { priority = false } = {}) {
  if (source) {
    const filename = path.basename(source);
    const stem = filename.replace(/\.(avif|webp|jpe?g|png)$/i, "").replace(/-(480|960|1440)$/, "");
    const avif = responsiveSrcset(stem, "avif");
    const webp = responsiveSrcset(stem, "webp");
    const jpeg = responsiveSrcset(stem, "jpg") || responsiveSrcset(stem, "jpeg");
    const fallback = localSource(stem, ["jpg", "jpeg"]) || source;
    const pictureSources = `${avif ? `<source type="image/avif" srcset="${escapeHtml(avif)}" sizes="(max-width: 760px) 100vw, 50vw">` : ""}${webp ? `<source type="image/webp" srcset="${escapeHtml(webp)}" sizes="(max-width: 760px) 100vw, 50vw">` : ""}`;
    const fallbackSrcset = jpeg ? `srcset="${escapeHtml(jpeg)}" sizes="(max-width: 760px) 100vw, 50vw"` : "";
    return `<figure class="photo-slot"><picture>${pictureSources}<img src="${escapeHtml(fallback)}" ${fallbackSrcset} alt="${escapeHtml(label)}" width="1200" height="800" loading="${priority ? "eager" : "lazy"}" decoding="async"${priority ? ' fetchpriority="high"' : ""}></picture></figure>`;
  }
  return `<div class="photo-slot photo-slot--empty" role="img" aria-label="${escapeHtml(label)} photo not yet supplied"><span>${escapeHtml(label)} photo slot</span></div>`;
}

function nav() {
  return `<a class="skip-link" href="#main">Skip to content</a><header class="site-header"><a class="brand" href="/" aria-label="Roof Solutions home"><img src="/roof-solutions-logo.webp" width="2304" height="1536" alt="Roof Solutions"></a><nav aria-label="Main navigation"><a href="/">Home</a><a href="/shop">Shop</a><a href="/about">About</a><a href="/contact">Contact</a><a class="button button--small" href="/get-quote">Request a quote</a></nav></header>`;
}
function quickContact() {
  return `<aside class="contact-bar" aria-label="Call or WhatsApp Roof Solutions"><a href="tel:${PHONE_LINK}" data-contact="call">Call ${PHONE_DISPLAY}</a><a href="${wa("Hello Roof Solutions, I would like to ask about roofing products.")}" data-contact="whatsapp" target="_blank" rel="noopener noreferrer">WhatsApp</a></aside>`;
}
function footer() {
  return `<footer class="site-footer"><div><a href="/" class="footer-brand"><img src="/roof-solutions-logo.webp" width="2304" height="1536" alt="Roof Solutions" loading="lazy" decoding="async"></a><p>Independent supplier of roofing materials in Kenya.</p><p><a href="tel:${PHONE_LINK}" data-contact="call">${PHONE_DISPLAY}</a> · <a href="mailto:${EMAIL}">${EMAIL}</a></p></div><nav aria-label="Footer"><a href="/shop">Shop</a><a href="/get-quote">Request a quote</a><a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms</a></nav><p class="copyright">© ${new Date().getFullYear()} Roof Solutions</p></footer>`;
}
function productCard(item) {
  const slug = item.slug || slugify(item.name);
  const priceText = itemPrice(item);
  const img = localSource(`product-${slug}`); // Approved site photos only; never use API/CDN fallbacks.
  return `<article class="product-card"><a class="product-card__visual" href="/products/${encodeURIComponent(slug)}">${slot(slug, item.name, img)}</a><div class="product-card__body"><h2><a href="/products/${encodeURIComponent(slug)}">${escapeHtml(item.name)}</a></h2>${priceText ? `<p class="price">${priceText}${item.variations?.[0]?.unit ? ` <small>per ${escapeHtml(unitLabel(item.variations[0].unit))}</small>` : ""}</p>` : ""}<p>View the current listed price and product options. Confirm availability and delivery details when requesting a quote.</p><a class="text-link" href="/products/${encodeURIComponent(slug)}">Product details</a></div></article>`;
}
function priceStrip(items) {
  const priced = items.map((item) => ({ item, value: itemPrice(item) })).filter((entry) => entry.value).slice(0, 3);
  if (!priced.length) return "";
  return `<ul class="price-strip" aria-label="Current listed catalogue prices">${priced.map(({ item, value }) => `<li><a href="/products/${encodeURIComponent(item.slug || slugify(item.name))}"><span>${escapeHtml(item.name)}</span><strong>${escapeHtml(value)}</strong></a></li>`).join("")}</ul>`;
}
function breadcrumbSchema(title, canonicalPath) {
  const parts = canonicalPath.split("/").filter(Boolean);
  const crumbs = [{ name: "Home", item: `${SITE}/` }];
  if (parts[0] === "products" && parts.length > 1) {
    crumbs.push({ name: "Shop", item: `${SITE}/shop` });
    crumbs.push({ name: title.replace(/ price Kenya \| Roof Solutions$/, ""), item: `${SITE}${canonicalPath}` });
  } else if (parts[0] === "category" && parts.length > 1) {
    crumbs.push({ name: "Shop", item: `${SITE}/shop` });
    crumbs.push({ name: parts[1].replace(/-/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase()), item: `${SITE}${canonicalPath}` });
  } else if (canonicalPath !== "/") {
    const name = parts.length === 1 && parts[0] === "shop" ? "Shop" : title.split(" | ")[0];
    crumbs.push({ name, item: `${SITE}${canonicalPath}` });
  }
  return { "@type": "BreadcrumbList", itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: crumb.item })) };
}
function staticPage(title, description, canonicalPath, content, { noindex = false, jsonLd = [], heroImage = null } = {}) {
  const canonical = `${SITE}${canonicalPath}`;
  const meta = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}">`,
    `<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">`,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    `<link rel="alternate" hreflang="en-KE" href="${escapeHtml(canonical)}">`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonical)}">`,
    `<meta http-equiv="content-language" content="en-KE">`,
    `<meta property="og:type" content="website"><meta property="og:url" content="${escapeHtml(canonical)}"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:site_name" content="Roof Solutions"><meta property="og:locale" content="en_KE"><meta property="og:image" content="${SITE}/open-graph.png">`,
    `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(title)}"><meta name="twitter:description" content="${escapeHtml(description)}"><meta name="twitter:image" content="${SITE}/open-graph.png">`,
    ...[...jsonLd, breadcrumbSchema(title, canonicalPath)].map((entry) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...entry }).replace(/</g, "\\u003c")}</script>`),
  ].join("\n    ");
  return { meta, content, title, canonical, noindex, heroImage };
}

const homeCopy = `<section class="hero"><div class="hero__copy"><p class="eyebrow">Roofing materials · Kenya</p><h1>Roofing sheets and mabati in Kenya</h1><p>Browse roofing products and their listed prices in Kenyan shillings. Ask Roof Solutions to confirm current availability, specifications and delivery for your project.</p>{{FEATURED_PRICES}}<div class="actions"><a class="button" href="/get-quote">Request a quote</a><a class="button button--outline" href="tel:${PHONE_LINK}" data-contact="call">Call ${PHONE_DISPLAY}</a></div></div>${slot("hero-kenya", "Roofing project photo", await pickPhoto("hero-kenya"), { priority: true })}</section><section class="section"><div class="section-heading"><div><p class="eyebrow">Browse the catalogue</p><h2>Roofing products and accessories</h2></div><a class="text-link" href="/shop">View all products</a></div><div class="product-grid">{{PRODUCTS}}</div></section><section class="section section--plain"><h2>How to request a roofing quote</h2><ol class="steps"><li>Choose a product and review its listed price and any available options.</li><li>Use the product or quote link to open WhatsApp with your enquiry.</li><li>Send your message and confirm availability, final pricing and delivery details directly with Roof Solutions.</li></ol><p>Product availability and delivery coordination are confirmed for each project. Product names and prices shown here are taken from the current catalogue API.</p><a class="button" href="/get-quote">Start a quote request</a></section><section class="section" id="gallery"><p class="eyebrow">Roof Solutions gallery</p><h2>Project and product photos</h2><p>These image spaces will show approved photos supplied for this site. No illustrative or stock photos are used as project examples.</p><div class="product-grid">${slot("factory-exterior", "Approved site photo", await pickPhoto("factory-exterior"))}${slot("steel-coils-stock", "Roofing materials photo", await pickPhoto("steel-coils-stock"))}${slot("installed-roof-kenya", "Completed roofing project photo", await pickPhoto("installed-roof-kenya"))}</div><a class="text-link" href="/gallery">View photo gallery</a></section><section class="section"><h2>Why customers choose Roof Solutions</h2><ul class="steps"><li>Product listings show current catalogue names and KSh prices.</li><li>Gauge, size and unit options are shown when they are available in the catalogue.</li><li>Customers can ask about availability and delivery by phone or WhatsApp.</li><li>Delivery coordination across Kenya is stated by the business; confirm details for your destination.</li></ul></section><section class="section section--contact"><h2>Contact Roof Solutions in Kenya</h2><p>For roofing sheets, mabati, accessories or product questions, contact the supplier directly by phone or WhatsApp.</p><p><a href="tel:${PHONE_LINK}" data-contact="call">${PHONE_DISPLAY}</a> · <a href="mailto:${EMAIL}">${EMAIL}</a></p><a class="button button--outline" href="/contact">Contact details and hours</a></section>`;

const shopCopy = (products, categories) => `<main id="main"><section class="page-hero"><p class="eyebrow">Roof Solutions · Kenya</p><h1>Roofing sheets and mabati prices in Kenya</h1><p>Browse products with current listed prices in KSh. Ask about product options, availability and delivery before ordering.</p>${priceStrip(products)}<a class="button" href="/get-quote">Request a quote</a></section><section class="section"><h2>Browse by product category</h2><ul class="steps">${categories.map((c) => `<li><a href="/category/${slugify(c.name)}">${escapeHtml(c.name)} products</a></li>`).join("")}</ul><h2>Shop roofing products</h2><p>Products and listed prices below are loaded from the catalogue. Where a price range is listed, the product page shows available options when the catalogue provides them.</p><div class="product-grid">${products.map(productCard).join("")}</div><p class="small-note">Please confirm current availability, final quotation and delivery with Roof Solutions.</p></section></main>`;

const formPage = `<main id="main"><section class="page-hero"><p class="eyebrow">Roof Solutions · Kenya</p><h1>Request a roofing quote</h1><p>Tell us which product you are enquiring about and where it is needed. This form prepares a message in WhatsApp; review it and press Send there to deliver your enquiry.</p>{{PRICE_STRIP}}</section><section class="section content-grid"><section><h2>Send your enquiry via WhatsApp</h2><form id="quote-form" class="quote-form"><label>Your name <input name="name" autocomplete="name" required></label><label>Phone number <input name="phone" type="tel" autocomplete="tel" required></label><label>Product or roofing type <input name="product" required></label><label>Quantity or project details <textarea name="details" rows="4" required></textarea></label><label>Delivery location <input name="location" autocomplete="address-level2"></label><button class="button" type="submit">Continue to WhatsApp</button><p class="small-note">The site does not submit or store this form. It opens WhatsApp with your message; it is sent only if you press Send in WhatsApp.</p></form><h2>Preparing your request</h2><p>Use the catalogue product name where possible. If the product page shows a price range or options, mention the option you need and ask for the current price to be confirmed. Include the quantity and delivery location so the supplier can respond about the correct order. Do not rely on a specification that is not listed on the product page.</p><p>After the WhatsApp handoff, review the message before sending it. The website cannot verify message delivery or completion. No online payment or checkout is handled by this form.</p></section><aside class="contact-card"><h2>Contact details</h2><p><a href="tel:${PHONE_LINK}" data-contact="call">${PHONE_DISPLAY}</a></p><p><a href="https://wa.me/${WHATSAPP}" data-contact="whatsapp" target="_blank" rel="noopener noreferrer">WhatsApp Roof Solutions</a></p><p><a href="mailto:${EMAIL}">${EMAIL}</a></p><p>Nairobi office · Delivery across Kenya</p></aside></section></main>`;

const aboutCopy = `<section class="page-hero"><p class="eyebrow">About Roof Solutions</p><h1>Roofing materials supplier in Kenya</h1><p>Roof Solutions is an independent supplier of roofing materials and accessories. The site provides product information, listed prices and a way to ask about availability and delivery.</p>${slot("about", "Approved company photo", await pickPhoto("about"))}</section><section id="main" class="section prose"><h2>Products and quote enquiries</h2><p>The catalogue includes roofing sheets and related items such as box profile, corrugated sheets, tile-profile products, ridges, nails and washers where currently listed. Product details and available options are presented on individual product pages.</p><p>Customers can review the current listed price, then contact Roof Solutions to confirm the product, specification, current availability and delivery arrangements for their project.</p><p>The business identifies Nairobi as its office location and states that delivery is coordinated across Kenya. Specific delivery availability is confirmed for each enquiry.</p><p>Catalogue information is provided to help customers identify products and ask informed questions. If you are comparing alternatives, use the exact product names and options shown on the site when you contact the team. Ask about the specification that matters to your project rather than relying on details that are not listed.</p><h2>How to contact the supplier</h2><p>Use the quote form to prepare a WhatsApp message, or contact the listed phone number and email address. The site focuses on product information and direct enquiries. The quote form prepares a WhatsApp message for review; it does not tell the website whether you pressed Send. The phone and email links can be used if you prefer to contact the supplier directly.</p><p>The business publishes weekday, Saturday and Sunday hours on this page. Use those hours as a guide for contacting the Nairobi office, and confirm current availability and delivery details for your particular order.</p><a class="button" href="/get-quote">Request a quote</a></section>`;

const contactCopy = `<section class="page-hero"><p class="eyebrow">Contact Roof Solutions</p><h1>Contact a roofing sheets supplier in Nairobi</h1><p>Ask about mabati products, listed prices, specifications, availability and delivery coordination.</p></section><section id="main" class="section"><div class="contact-grid"><article class="contact-card"><h2>Phone and WhatsApp</h2><p><a href="tel:${PHONE_LINK}" data-contact="call">${PHONE_DISPLAY}</a></p><p><a href="https://wa.me/${WHATSAPP}" data-contact="whatsapp" target="_blank" rel="noopener noreferrer">Message on WhatsApp</a></p></article><article class="contact-card"><h2>Email</h2><p><a href="mailto:${EMAIL}">${EMAIL}</a></p></article><article class="contact-card"><h2>Location and delivery</h2><p>Nairobi office</p><p>Delivery across Kenya; confirm service for your order when requesting a quote.</p></article><article class="contact-card"><h2>Working hours</h2><p>Monday–Friday: 8:00 am–6:00 pm</p><p>Saturday: 8:00 am–4:00 pm</p><p>Sunday: 10:00 am–2:00 pm</p></article></div><section class="section prose"><h2>What to include in an enquiry</h2><p>When asking about a product, include its catalogue name or page link, the option you are considering if one is listed, the quantity required and the delivery location. The supplier can then check the current price, availability and delivery arrangement for that enquiry. A displayed price is a catalogue listing rather than a final order confirmation.</p><p>The quote form prepares a message and opens WhatsApp. Review the details and press Send in WhatsApp to deliver the enquiry; opening WhatsApp alone does not notify the business. You can also call or email using the links above. The site publishes a Nairobi office location but no street address, so contact the business directly if you need location details. Phone contact hours are listed above; if you are planning a visit, confirm the exact location with Roof Solutions first.</p></section><p><a class="button" href="/get-quote">Request a quote</a></p></section>`;

const faqCopy = `<section class="page-hero"><p class="eyebrow">Roof Solutions · Kenya</p><h1>Roofing product questions</h1><p>Answers about checking product prices, asking for a quote and confirming delivery.</p></section><section id="main" class="section prose"><h2>How do I request a quote?</h2><p>Open a product page or the quote page, prepare an enquiry in WhatsApp, review it and press Send in WhatsApp. Roof Solutions can then confirm availability, final pricing and delivery details for that enquiry.</p><h2>Are the prices shown in Kenyan shillings?</h2><p>Yes. Catalogue prices are displayed in KSh and come from the current product listing. Confirm the current price and product option directly before ordering.</p><h2>Do you deliver outside Nairobi?</h2><p>The site states that delivery is coordinated across Kenya. Ask about the destination when requesting your quote; availability and delivery arrangements are confirmed for each project.</p><h2>What product options are available?</h2><p>Check the individual product page for any options currently listed. If the information you need is not shown, include the gauge, size, colour or quantity you are asking about in your message.</p><h2>Can I pay through the website?</h2><p>No. The website provides catalogue information and quote links, not online checkout. Confirm order and payment arrangements directly with Roof Solutions.</p><h2>What should I include in a message?</h2><p>Include the product name, option if shown, quantity and delivery location. Ask directly about any specification that is not listed.</p><a class="button" href="/get-quote">Ask about a product</a></section>`;

const privacyCopy = `<section class="page-hero"><p class="eyebrow">Roof Solutions</p><h1>Privacy policy</h1><p>How this website handles information when you browse or prepare a product enquiry.</p></section><section id="main" class="section prose"><h2>Enquiries</h2><p>The quote form on this site prepares a message and opens WhatsApp. The site itself does not submit that message to a quote database. Information is sent only if you review and send it through WhatsApp. You can also contact the listed phone number or email address directly. Do not include information you do not want to share with the supplier or with WhatsApp.</p><h2>Website measurement</h2><p>Advertising measurement is not active unless the site owner supplies valid Google Ads identifiers and enables the corresponding tag. When enabled, the tag may record contact-link clicks and the quote-form handoff without including the contents of enquiry fields. The quote handoff does not prove that a message was sent. A short-lived session flag is used to associate the handoff with the thank-you page; the form content is not stored by the site.</p><h2>External services</h2><p>WhatsApp, email and telephone links open services outside this website. Their own privacy policies apply when you use them. Those services may process technical information under their own terms when a link is opened.</p><h2>Questions</h2><p>For questions about an enquiry, contact Roof Solutions using the details on the contact page.</p><p><a href="/contact">Contact details</a></p></section>`;

const termsCopy = `<section class="page-hero"><p class="eyebrow">Roof Solutions</p><h1>Website terms</h1><p>Terms for using the online product catalogue and quote links.</p></section><section id="main" class="section prose"><h2>Catalogue information</h2><p>Product names, options and listed prices are shown from the current catalogue. Ask Roof Solutions to confirm product details, availability, final pricing and delivery arrangements before placing an order.</p><h2>Quote requests</h2><p>The quote form opens WhatsApp with a message for you to review. The enquiry is not delivered until you press Send in WhatsApp. This website does not provide online checkout or collect payment.</p><h2>Use of this website</h2><p>Use the catalogue and contact links to ask about roofing materials. Do not rely on an unconfirmed price or delivery estimate as an order confirmation. Product descriptions, options and stock indicators reflect the catalogue information available when this page is generated and may change. Confirm the exact product, current amount and delivery details directly before committing to an order.</p><h2>Contact</h2><p>Questions about a listing can be sent to Roof Solutions by phone, WhatsApp or email. Telephone, email and WhatsApp links open services outside this site, and those services operate under their own terms. Catalogue content may be corrected or updated; if you notice a discrepancy, contact the supplier and confirm the current details before ordering.</p><p><a href="/contact">Contact Roof Solutions</a></p></section>`;

const thankYouCopy = `<section class="page-hero"><p class="eyebrow">Roof Solutions</p><h1>Continue your quote request</h1><p>Your enquiry message is ready in WhatsApp. To send it to Roof Solutions, review the details and press Send in WhatsApp. You can return to the catalogue or contact the supplier directly.</p><a class="button" href="/shop">Back to products</a><a class="button button--outline" href="tel:${PHONE_LINK}" data-contact="call">Call ${PHONE_DISPLAY}</a></section>`;

const galleryCopy = `<section class="page-hero"><p class="eyebrow">Roof Solutions</p><h1>Roofing and mabati photo gallery</h1><p>Photos of products and projects will appear here when approved images are supplied for this site. Empty spaces use the existing brand colours rather than stock imagery.</p><p>Each space is reserved for a genuine image supplied for this website. A photo should be used only when its source and permission are known, and its caption should describe what is actually visible. Do not label an image as a product, operation, delivery vehicle or completed installation unless that is clear and verified.</p><p>When preparing a photo for the site, include a short, descriptive filename and share any facts needed for an accurate caption, such as the product name or project context. The design can use responsive WebP or AVIF versions with a JPEG fallback when suitable files are supplied. Until then, the gallery intentionally remains a set of branded placeholders rather than presenting unrelated imagery as Roof Solutions work. If you send photos for consideration, identify the files and confirm that Roof Solutions has permission to publish them. Captions and alt text should reflect only what the image actually shows.</p></section><section id="main" class="section"><div class="product-grid">${slot("factory-exterior", "Approved site photo", await pickPhoto("factory-exterior"))}${slot("roll-forming-machine", "Approved operations photo", await pickPhoto("roll-forming-machine"))}${slot("steel-coils-stock", "Roofing materials photo", await pickPhoto("steel-coils-stock"))}${slot("finished-sheets", "Roofing products photo", await pickPhoto("finished-sheets"))}${slot("delivery-truck", "Delivery photo", await pickPhoto("delivery-truck"))}${slot("installed-roof-kenya", "Completed roofing project photo", await pickPhoto("installed-roof-kenya"))}</div><p>To ask about a product, visit the <a href="/shop">roofing catalogue</a> or <a href="/get-quote">request a quote</a>.</p></section>`;

function orgSchema() {
  return [{ "@type": "Organization", name: "Roof Solutions", url: SITE, logo: `${SITE}/roof-solutions-logo.webp`, telephone: PHONE_LINK, address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" } }, { "@type": "WebSite", name: "Roof Solutions", url: SITE }];
}

const products = (await getJson("/products")).filter((p) => p.is_active !== false);
const categories = (await getJson("/categories")).filter((c) => c.is_active !== false);
const categoryById = new Map(categories.map((c) => [c.id, c]));
const indexHtml = await fs.readFile(path.join(OUT, "index.html"), "utf8");
if (!indexHtml.includes("<!-- STATIC_PAGE_CONTENT -->") || !indexHtml.includes("<!-- PAGE_META -->")) throw new Error("Unexpected Vite HTML template; static generation cancelled.");

const routes = [];
const addRoute = async (file, canonicalPath, page) => {
  const dest = path.join(OUT, file);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  const semanticContent = /<main\b/i.test(page.content) ? page.content : `<main id="main">${page.content}</main>`;
  const shell = `${nav()}${semanticContent}${footer()}${quickContact()}`;
  const headMeta = page.heroImage ? page.meta.replace("</title>", `</title><link rel="preload" as="image" href="${SITE}${escapeHtml(page.heroImage)}" fetchpriority="high">`) : page.meta;
  const html = indexHtml.replace("<!-- PAGE_META -->", headMeta).replace("<!-- STATIC_PAGE_CONTENT -->", shell).replace(/<link rel="stylesheet" crossorigin href="\/assets\/[^\"]+\.css">/g, "").replace(/<link rel="modulepreload"[^>]*>/g, "").replace(/<script type="module" crossorigin src="\/assets\/[^\"]+\.js"><\/script>/g, "").replace('<div id="root">', '<div id="root" data-prerendered="true">');
  await fs.writeFile(dest, html);
  if (!page.noindex) {
    const images = [...new Set([...page.content.matchAll(/\/images\/[a-z0-9._-]+\.(?:avif|webp|jpe?g|png)/gi)].map((match) => match[0]))];
    routes.push({ loc: `${SITE}${canonicalPath}`, lastmod: TODAY, images: [...new Set(["/roof-solutions-logo.webp", "/open-graph.png", ...images])] });
  }
};

const appMeta = `<title>Account | Roof Solutions</title><meta name="robots" content="noindex, nofollow"><meta name="description" content="Roof Solutions account area.">`;
await fs.writeFile(path.join(OUT, "app.html"), indexHtml.replace("<!-- PAGE_META -->", appMeta).replace("<!-- STATIC_PAGE_CONTENT -->", ""));

const homeHero = await pickPhoto("hero-kenya");
const homeMeta = staticPage("Mabati prices Kenya | Roof Solutions", "Browse roofing sheets and mabati prices in KSh. Ask Roof Solutions to confirm product availability and delivery in Kenya.", "/", `<main id="main">${homeCopy.replace("{{PRODUCTS}}", products.slice(0, 6).map(productCard).join("")).replace("{{FEATURED_PRICES}}", priceStrip(products))}</main>`, { jsonLd: orgSchema(), heroImage: homeHero });
await addRoute("index.html", "/", homeMeta);
await addRoute("shop.html", "/shop", staticPage("Mabati prices Kenya | Shop Roof Solutions", "Browse roofing sheets and mabati product listings with KSh prices. Confirm current availability and delivery in Kenya.", "/shop", shopCopy(products, categories), { jsonLd: orgSchema() }));

for (const category of categories) {
  const slug = slugify(category.name);
  const items = products.filter((p) => p.category_id === category.id);
  const label = category.name;
  const mainKeyword = `${label.toLowerCase()} Kenya`;
  const content = `<section class="page-hero"><p class="eyebrow">Roofing products · Kenya</p><h1>${escapeHtml(label)} roofing products</h1><p>Browse current ${escapeHtml(label.toLowerCase())} listings and prices in KSh. Check product details and ask Roof Solutions to confirm current availability and delivery.</p>${priceStrip(items)}<a class="button" href="/get-quote">Request a quote</a></section><section id="main" class="section"><h2>${escapeHtml(label)} products and listed prices</h2><p>The catalogue below shows items currently listed in this category. The product page contains any options and price details available from the catalogue. Confirm the final quotation and delivery arrangements directly before ordering.</p><h2>Review the listing before you enquire</h2><p>Use this page to compare the catalogue entries shown under ${escapeHtml(label)}. Each product card links to an individual listing with any price and option information currently available. A displayed price or price range is not a final quote. Check the product name and the details that matter to your project, then ask Roof Solutions to confirm the current information.</p><p>In your enquiry, include the product name, selected option if applicable, quantity and delivery location. If a specification is not shown, ask about it rather than assuming it. Availability, final pricing and delivery arrangements are confirmed directly for each order.</p><div class="product-grid">${items.map(productCard).join("") || "<p>No products are currently listed in this category.</p>"}</div><p>For a product enquiry, include the required quantity and delivery location in your quote request.</p><a class="button" href="/get-quote">Ask about a product</a></section>`;
  const ld = items.length ? [{ "@type": "ItemList", name: label, itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/products/${p.slug || slugify(p.name)}`, name: p.name })) }] : [];
  await addRoute(`category/${slug}.html`, `/category/${slug}`, staticPage(`${mainKeyword} | Roof Solutions`, `Browse ${label.toLowerCase()} products and listed prices in KSh in Kenya. Request a quote from Roof Solutions.`, `/category/${slug}`, `<main id="main">${content}</main>`, { jsonLd: [...orgSchema(), ...ld] }));
}

for (const product of products) {
  const slug = product.slug || slugify(product.name);
  const itemCategory = categoryById.get(product.category_id)?.name;
  const listedPrice = itemPrice(product);
  const title = `${product.name} price Kenya | Roof Solutions`;
  const description = `${product.name}${listedPrice ? ` listed at ${listedPrice}` : ""}. Check product options and request a roofing quote in Kenya.`;
  const image = await pickPhoto(`product-${slug}`);
  const photos = slot(`product-${slug}`, product.name, image, { priority: Boolean(image) });
  const variations = (product.variations || []).filter((v) => v.is_active !== false && v.is_available !== false);
  const variants = variations.length ? `<section class="options"><h2>Listed options</h2><ul>${variations.map((v) => `<li>${v.gauge ? `Gauge ${escapeHtml(v.gauge)} · ` : ""}${v.size_label ? `${escapeHtml(v.size_label)} · ` : ""}${price(v.effective_price ?? v.price)}${v.unit ? ` per ${escapeHtml(unitLabel(v.unit))}` : ""}</li>`).join("")}</ul></section>` : "";
  const msg = `Hello Roof Solutions, I would like a quotation for ${product.name}. Please confirm availability, final price and delivery.`;
  const content = `<main id="main"><section class="product-hero"><div>${photos}</div><div class="product-hero__copy"><p class="eyebrow">${escapeHtml(itemCategory || "Roofing product")} · Kenya</p><h1>${escapeHtml(product.name)}</h1>${listedPrice ? `<p class="price price--large">${listedPrice}</p>` : ""}<p>Listed catalogue price in Kenyan shillings. Ask Roof Solutions to confirm the current price, specifications and availability for your order.</p>${product.stock_quantity > 0 ? "<p class=\"stock\">Currently listed as in stock; confirm availability when requesting a quote.</p>" : ""}<div class="actions"><a class="button" href="${wa(msg)}" data-contact="whatsapp" target="_blank" rel="noopener noreferrer">Request a quote on WhatsApp</a><a class="button button--outline" href="tel:${PHONE_LINK}" data-contact="call">Call ${PHONE_DISPLAY}</a></div></div></section><section class="section prose"><h2>About this listing</h2><p>This product is listed by Roof Solutions, an independent roofing materials supplier in Kenya. Review the displayed price and any available options, then contact the supplier to confirm details before ordering.</p><p>Include the quantity and delivery location in your enquiry so that availability and delivery can be checked for your project.</p><h2>Confirm your requirements</h2><p>Use the product name shown on this page when contacting Roof Solutions. If options are listed, mention the one you are considering. Ask about any gauge, length, width, finish, unit or other detail that is not displayed rather than inferring it. The price shown is the published catalogue price, not a confirmed invoice; ask the supplier to check the current amount and availability before ordering.</p><p>Tell the supplier the quantity you need and where it is to be delivered so the relevant arrangements can be confirmed. This page does not provide online checkout. Its WhatsApp link prepares a message; the enquiry is delivered only if you review and press Send in WhatsApp.</p>${variants}<p>Explore more <a href="/shop">roofing products and mabati prices in Kenya</a>, or <a href="/get-quote">request a quote</a>.</p></section></main>`;
  const productSchema = { "@type": "Product", name: product.name, description: `${product.name} listed by Roof Solutions in Kenya. Confirm availability and delivery directly.`, category: itemCategory, offers: product.price_from ? (product.price_to ? { "@type": "AggregateOffer", priceCurrency: "KES", lowPrice: String(Number(product.price_from)), highPrice: String(Number(product.price_to)), offerCount: String(variations.length || 1), url: `${SITE}/products/${slug}` } : { "@type": "Offer", priceCurrency: "KES", price: String(Number(product.price_from)), url: `${SITE}/products/${slug}` }) : undefined };
  await addRoute(`products/${slug}.html`, `/products/${slug}`, staticPage(title, description.slice(0, 154), `/products/${slug}`, content, { jsonLd: [...orgSchema(), productSchema], heroImage: image }));
}

const FAQ_JSON_LD = { "@type": "FAQPage", mainEntity: [
  { "@type": "Question", name: "How do I request a quote?", acceptedAnswer: { "@type": "Answer", text: "Prepare an enquiry in WhatsApp, review it and press Send. Roof Solutions can confirm availability, pricing and delivery." } },
  { "@type": "Question", name: "Are prices shown in Kenyan shillings?", acceptedAnswer: { "@type": "Answer", text: "Yes. Catalogue prices are displayed in KSh. Confirm current prices directly before ordering." } }
] };
const staticPages = [
  ["about.html", "/about", "About Roof Solutions | Roofing supplier Kenya", "About Roof Solutions, an independent roofing materials supplier in Kenya. Learn about the catalogue and how to request a quote.", `<main id="main">${aboutCopy}</main>`, orgSchema()],
  ["contact.html", "/contact", "Contact Roof Solutions | Nairobi roofing supplier", "Contact Roof Solutions in Nairobi by phone, WhatsApp or email about roofing products and delivery in Kenya.", `<main id="main">${contactCopy}</main>`, orgSchema()],
  ["get-quote.html", "/get-quote", "Request a roofing quote in Kenya | Roof Solutions", "Ask Roof Solutions about roofing sheets, mabati prices, product availability and delivery in Kenya.", formPage.replace("{{PRICE_STRIP}}", priceStrip(products)), orgSchema()],
  ["faq.html", "/faq", "Roofing sheets FAQ | Roof Solutions Kenya", "Answers about mabati prices, product options, quotes and delivery from Roof Solutions in Kenya.", faqCopy, [FAQ_JSON_LD, ...orgSchema()]],
  ["privacy-policy.html", "/privacy-policy", "Privacy policy | Roof Solutions", "Privacy information for the Roof Solutions catalogue and WhatsApp quote enquiry links.", privacyCopy, orgSchema()],
  ["terms.html", "/terms", "Website terms | Roof Solutions", "Terms for using the Roof Solutions product catalogue and quote links.", termsCopy, orgSchema()],
  ["gallery.html", "/gallery", "Roofing photo gallery | Roof Solutions Kenya", "Photos of roofing products and projects supplied for the Roof Solutions website.", galleryCopy, orgSchema()],
  ["thank-you.html", "/thank-you", "Continue your quote request | Roof Solutions", "Your quote message is ready in WhatsApp. Review it and press Send to submit your enquiry.", `<main id="main">${thankYouCopy}</main>`, { noindex: true, jsonLd: orgSchema() }]
];
for (const [file, route, title, description, content, jsonLd] of staticPages) await addRoute(file, route, staticPage(title, description, route, content, Array.isArray(jsonLd) ? { jsonLd } : jsonLd));

const pageShell = (title, message) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title><meta name="robots" content="noindex, follow"><link rel="stylesheet" href="/prerender.css"></head><body>${nav()}<main id="main" class="section"><h1>${escapeHtml(title)}</h1><p>${escapeHtml(message)}</p><a class="button" href="/">Return home</a></main>${footer()}${quickContact()}</body></html>`;
await fs.writeFile(path.join(OUT, "404.html"), pageShell("Page not found", "That page could not be found. Browse the catalogue or contact Roof Solutions."));
await fs.writeFile(path.join(OUT, "robots.txt"), `User-agent: Googlebot\nAllow: /\nDisallow: /admin\nDisallow: /login\nDisallow: /register\nDisallow: /my-orders\n\nUser-agent: Googlebot-Image\nAllow: /\n\nUser-agent: AdsBot-Google\nAllow: /\nDisallow: /admin\nDisallow: /login\nDisallow: /register\nDisallow: /my-orders\n\nUser-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /login\nDisallow: /register\nDisallow: /my-orders\nDisallow: /api/\nSitemap: ${SITE}/sitemap.xml\n`);
await fs.writeFile(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${routes.map((item) => `  <url><loc>${escapeHtml(item.loc)}</loc><lastmod>${item.lastmod}</lastmod>${item.images.map((image) => `<image:image><image:loc>${SITE}${escapeHtml(image)}</image:loc></image:image>`).join("")}</url>`).join("\n")}\n</urlset>\n`);
console.log(`Prerendered ${routes.length + 1} canonical HTML pages, ${products.length} products, ${categories.length} categories; generated sitemap.xml and robots.txt.`);
