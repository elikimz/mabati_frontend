export const BUSINESS = {
  name: "Rolling Mills Mabati Factory",
  phoneLocal: "0788 873 611",
  phoneInternational: "+254788873611",
  whatsappNumber: "254788873611",
  email: "sales@rollingmillsmabatifactory.site",
  address: "Eastern Bypass, Mombasa Road, Kenya",
  siteUrl: "https://mabati-frontend.vercel.app",
} as const;

export const GOOGLE_ADS = {
  conversionId: import.meta.env.VITE_GOOGLE_ADS_ID || "AW-XXXXXXXXXX",
  quoteLabel: import.meta.env.VITE_GOOGLE_ADS_QUOTE_LABEL || "QUOTE_CONVERSION_LABEL",
  callLabel: import.meta.env.VITE_GOOGLE_ADS_CALL_LABEL || "CALL_CONVERSION_LABEL",
} as const;

export const phoneHref = `tel:${BUSINESS.phoneInternational}`;
export const whatsappHref = (message = "Hello Rolling Mills Mabati Factory, I would like to enquire about your products.") =>
  `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
