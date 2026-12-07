import React from "react";
import { Link } from "react-router-dom";
import SEOHead from "../components/seo/SEOHead";
import { MessageCircle, Phone, Package, MapPin } from "lucide-react";

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || "254788873611";
const PHONE = "+254 788 873 611";

const AboutPage: React.FC = () => (
  <>
    <SEOHead
      title="About Roof Solutions — Kenya Roofing Supplier"
      description="Learn about Roof Solutions, an independent Kenyan roofing-material supplier with a Nairobi office and delivery across Kenya."
      canonicalUrl="/about"
    />
    <main className="min-h-screen bg-white text-[#0a1628]">
      <section className="bg-gradient-to-br from-[#050d1a] via-[#152b55] to-[#0f2040] px-4 py-20 text-white md:py-28">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#f0c94a]">About us</p>
          <h1 className="mb-6 text-4xl font-black md:text-6xl">Roof Solutions</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-[#dde3f0]">
            Roof Solutions is an independent supplier of roofing materials and accessories in Kenya. The business has a Nairobi office and states that it delivers across Kenya. This page describes the supplier and its public catalogue.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-20">
        <div>
          <h2 className="mb-4 text-2xl font-black md:text-3xl">Browse the current catalogue</h2>
          <p className="mb-4 leading-relaxed text-[#3d4663]">
            The shop lists the products currently available through the catalogue, with Kenyan-shilling prices where provided. Product names, price ranges, options and units come from the published catalogue. Specifications that are not listed are not assumed here.
          </p>
          <p className="mb-4 leading-relaxed text-[#3d4663]">
            Prices and availability can change. Before placing an order, contact Roof Solutions with the product name, quantity and delivery location so the current details can be confirmed. Delivery across Kenya is stated by the business; the specific arrangement for an order should be checked directly.
          </p>
          <p className="leading-relaxed text-[#3d4663]">
            The public quote process uses WhatsApp. The website prepares an enquiry for handoff, but cannot determine whether a customer completes and sends that message in WhatsApp. No new customer enquiry database is created by this page.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2952a3] px-5 py-3 font-bold text-white hover:bg-[#1e3d7a]">
              <Package size={18} /> View the shop
            </Link>
            <Link to="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#b8c7e6] px-5 py-3 font-bold text-[#152b55] hover:bg-[#f8fafc]">
              Contact us
            </Link>
          </div>
        </div>

        <aside className="rounded-2xl border border-[#dde3f0] bg-[#f8fafc] p-6">
          <div role="img" aria-label="Roof Solutions image slot; no approved local business photo is available" className="mb-6 aspect-[4/3] rounded-xl bg-gradient-to-br from-[#0f2040] via-[#152b55] to-[#050d1a]" />
          <h2 className="mb-4 text-xl font-black">Contact Roof Solutions</h2>
          <p className="mb-4 flex items-center gap-2 text-sm text-[#3d4663]"><MapPin size={17} className="text-[#2952a3]" /> Nairobi office; delivery across Kenya</p>
          <a className="mb-3 flex min-h-11 items-center gap-2 text-sm font-semibold text-[#2952a3]" href="tel:+254788873611"><Phone size={17} /> {PHONE}</a>
          <a className="flex min-h-11 items-center gap-2 text-sm font-semibold text-[#188443]" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Roof Solutions, I would like to ask about your roofing products.")}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> Ask by WhatsApp</a>
        </aside>
      </section>
    </main>
  </>
);

export default AboutPage;
