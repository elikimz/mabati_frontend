import { Link } from "react-router-dom";
import { ArrowRight, MapPin, MessageCircle, Ruler, Truck } from "lucide-react";
import SEOHead from "../components/seo/SEOHead";
import { BUSINESS } from "../config";

const WHATSAPP = BUSINESS.whatsappNumber;

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Rolling Mills Mabati Factory | Kenya"
        description="Learn about Rolling Mills Mabati Factory, browse mabati products and find verified contact and order information."
        canonicalUrl="/about"
      />
      <div className="bg-[#faf9f6] text-stone-900">
        <section className="relative isolate overflow-hidden bg-[#173f3c] pt-24 text-white">
          <img src="/rolling-mills-delivery.jpg" alt="Roofing sheets prepared for delivery" className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-35" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#10201f]/90 to-[#10201f]/60" />
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e2bd6d]">About us</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">Rolling Mills Mabati Factory</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">A Kenyan mabati and roofing-products storefront. Browse the catalogue, then speak with our team to confirm the details for your order.</p>
            <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white/85"><MapPin size={16} /> Eastern Bypass · Mombasa Road, Kenya</div>
          </div>
          <div className="h-2 bg-[#d4a441]" />
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#176b68]">Our storefront</p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">Clear product information before you order.</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-600">
              <p>Rolling Mills Mabati Factory provides an online catalogue for customers looking for mabati and roofing products. Product listings include prices in Kenyan shillings.</p>
              <p>For a quotation, share the product you are interested in, required sheet lengths or measurements, and your delivery or collection location. Our team can confirm current pricing and available arrangements before you proceed.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-md bg-[#176b68] px-5 py-3 font-bold text-white hover:bg-[#115653]">Browse products <ArrowRight size={17} /></Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-5 py-3 font-bold text-stone-800 hover:bg-stone-50">Contact us</Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
            <img src="/rolling-mills-delivery.jpg" alt="Mabati sheets ready for delivery" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            <p className="px-4 py-3 text-xs text-stone-500">Store gallery photo · Rolling Mills Mabati Factory</p>
          </div>
        </section>

        <section className="border-y border-stone-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-7 px-5 py-10 sm:px-8 md:grid-cols-3">
            <div className="flex gap-4"><Ruler className="mt-1 shrink-0 text-[#176b68]" /><div><h3 className="font-bold">Measurements</h3><p className="mt-1 text-sm leading-relaxed text-stone-600">Confirm sheet lengths and measurements with the team when requesting a quote.</p></div></div>
            <div className="flex gap-4"><Truck className="mt-1 shrink-0 text-[#176b68]" /><div><h3 className="font-bold">Delivery or collection</h3><p className="mt-1 text-sm leading-relaxed text-stone-600">Available arrangements and charges depend on location and order.</p></div></div>
            <div className="flex gap-4"><MapPin className="mt-1 shrink-0 text-[#176b68]" /><div><h3 className="font-bold">Find us</h3><p className="mt-1 text-sm leading-relaxed text-stone-600">Eastern Bypass, Mombasa Road, Kenya.</p></div></div>
          </div>
        </section>

        <section className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div><h2 className="text-2xl font-black">Ask us about your roofing requirements.</h2><p className="mt-2 text-stone-600">Call or WhatsApp to confirm prices, measurements and order arrangements.</p></div>
          <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Rolling Mills Mabati Factory, I would like to enquire about your products.")}`} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#d4a441] px-5 py-3 font-bold text-[#17201c] hover:bg-[#e2b95e]"><MessageCircle size={18} /> Enquire on WhatsApp</a>
        </section>
      </div>
    </>
  );
}
