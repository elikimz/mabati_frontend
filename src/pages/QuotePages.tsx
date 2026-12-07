import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";
import SEOHead from "../components/seo/SEOHead";
import { BUSINESS, phoneHref } from "../config";
import { trackConversion } from "../lib/tracking";

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-[60vh] bg-[#faf9f6] text-stone-900">
    <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">{children}</div>
  </div>
);

export function QuotePage() {
  return <>
    <SEOHead title="Request a Mabati Quotation in Kenya" description="Request a quotation for mabati, iron sheets and roofing materials in Kenya. Share your product, measurements and delivery location." canonicalUrl="/get-quote" />
    <Shell><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#176b68]">Request a quotation</p><h1 className="mt-3 text-4xl font-black sm:text-6xl">Get a mabati price in Kenya</h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-600">Tell us what you are building and we will help you confirm the right product, sheet length, quantity and current KSh price. Use WhatsApp for the quickest quotation request, or call the team directly.</p><div className="mt-8 flex flex-wrap gap-3"><a href={phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#176b68] px-6 py-4 font-bold text-white"><Phone size={18} /> Call {BUSINESS.phoneLocal}</a><Link to="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#d4a441] px-6 py-4 font-bold text-[#17201c]">Request a quotation <ArrowRight size={18} /></Link></div><div className="mt-12 grid gap-5 sm:grid-cols-3">{["Choose a product from the catalogue.", "Share gauge, length, quantity and location.", "Confirm availability and delivery or collection."] .map((step, index) => <div key={step} className="rounded-xl border border-stone-200 bg-white p-5"><span className="text-sm font-black text-[#176b68]">0{index + 1}</span><p className="mt-3 font-bold">{step}</p></div>)}</div></Shell>
  </>;
}

export function ThankYouPage() {
  useEffect(() => trackConversion("quote_request"), []);
  return <><SEOHead title="Quotation Request Received | Rolling Mills" description="Your quotation request has been received. Contact Rolling Mills Mabati Factory in Kenya if you need help." canonicalUrl="/thank-you" noIndex /><Shell><CheckCircle size={48} className="text-[#176b68]" /><h1 className="mt-5 text-4xl font-black">Thank you for your enquiry</h1><p className="mt-4 max-w-2xl text-lg text-stone-600">Your request has been prepared. If you have not completed it in WhatsApp, please send the message there or call us on the number below.</p><a href={phoneHref} className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-[#176b68] px-6 py-4 font-bold text-white"><Phone size={18} /> {BUSINESS.phoneLocal}</a></Shell></>;
}

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const privacy = kind === "privacy";
  return <><SEOHead title={`${privacy ? "Privacy Policy" : "Terms and Conditions"} | Rolling Mills`} description={`${privacy ? "Read how Rolling Mills Mabati Factory handles information submitted through this website." : "Read the terms for browsing products and requesting quotations from Rolling Mills Mabati Factory."}`} canonicalUrl={privacy ? "/privacy-policy" : "/terms"} /><Shell><h1 className="text-4xl font-black">{privacy ? "Privacy Policy" : "Terms and Conditions"}</h1><p className="mt-5 text-stone-600">{privacy ? "Rolling Mills Mabati Factory uses information you choose to share to respond to product and quotation enquiries. The current contact form opens a WhatsApp message for your review; this website does not introduce a new customer database. Please avoid sending information that is not needed for your enquiry." : "Product prices, availability, sheet lengths and delivery or collection arrangements should be confirmed with Rolling Mills Mabati Factory before ordering. Product pages may show indicative or current KSh prices, but a quotation is subject to confirmation for the requested specification and quantity."}</p><h2 className="mt-10 text-2xl font-black">Contact</h2><p className="mt-3 text-stone-600">For questions about this page, call <a className="font-bold text-[#176b68]" href={phoneHref}>{BUSINESS.phoneLocal}</a> or email {BUSINESS.email}.</p></Shell></>;
}

export function NotFoundPage() {
  return <><SEOHead title="Page Not Found | Rolling Mills" description="The page you requested could not be found." noIndex /><Shell><h1 className="text-4xl font-black">Page not found</h1><p className="mt-4 text-stone-600">The page may have moved. Browse our roofing products or contact the team for help.</p><div className="mt-7 flex flex-wrap gap-3"><Link to="/products" className="rounded-md bg-[#176b68] px-5 py-3 font-bold text-white">Browse products</Link><Link to="/contact" className="rounded-md border border-stone-300 px-5 py-3 font-bold">Contact us</Link></div></Shell></>;
}
