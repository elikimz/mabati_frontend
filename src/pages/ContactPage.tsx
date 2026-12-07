import React, { useState } from "react";
import { CheckCircle, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import SEOHead from "../components/seo/SEOHead";

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || "254788873611";
const EMAIL = "sales@rollingmillsmabatifactory.site";
const ADDRESS = "Eastern Bypass, Mombasa Road, Kenya";

const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });
  const [prepared, setPrepared] = useState(false);

  const handleWhatsApp = (event: React.FormEvent) => {
    event.preventDefault();
    const message = [
      "Hello Rolling Mills Mabati Factory,",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email || "Not provided"}`,
      `Enquiry: ${form.subject || "Product / quotation enquiry"}`,
      "",
      form.message,
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setPrepared(true);
  };

  const inputClass = "w-full rounded-md border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-[#176b68] focus:ring-2 focus:ring-[#176b68]/15";

  return (
    <>
      <SEOHead
        title="Contact Rolling Mills Mabati Factory | Request a Quotation"
        description="Contact Rolling Mills Mabati Factory in Kenya by phone, WhatsApp or email to ask about products, current prices, sheet lengths and order arrangements."
        canonicalUrl="/contact"
        jsonLd={{ "@type": "ContactPage", mainEntity: { "@type": "Organization", name: "Rolling Mills Mabati Factory", telephone: "+254788873611", email: EMAIL, address: { "@type": "PostalAddress", streetAddress: ADDRESS, addressCountry: "KE" } } }}
      />
      <div className="min-h-screen bg-[#faf9f6] text-stone-900">
        <section className="bg-[#173f3c] pt-24 text-white">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e2bd6d]">Rolling Mills Mabati Factory</p>
            <h1 className="mt-3 text-4xl font-black sm:text-6xl">Contact our team</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">Ask about products, current pricing, sheet lengths, or delivery and collection arrangements for your location.</p>
          </div>
          <div className="h-2 bg-[#d4a441]" />
        </section>

        <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a href="tel:+254788873611" className="rounded-lg border border-stone-200 bg-white p-5 transition hover:border-[#176b68]/50 hover:shadow-sm">
              <Phone className="text-[#176b68]" size={21} /><p className="mt-4 text-xs font-bold uppercase tracking-wider text-stone-500">Call</p><p className="mt-1 font-bold">+254 788 873611</p>
            </a>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="rounded-lg border border-stone-200 bg-white p-5 transition hover:border-[#176b68]/50 hover:shadow-sm">
              <MessageCircle className="text-[#176b68]" size={21} /><p className="mt-4 text-xs font-bold uppercase tracking-wider text-stone-500">WhatsApp</p><p className="mt-1 font-bold">+254 788 873611</p>
            </a>
            <a href={`mailto:${EMAIL}`} className="rounded-lg border border-stone-200 bg-white p-5 transition hover:border-[#176b68]/50 hover:shadow-sm">
              <Mail className="text-[#176b68]" size={21} /><p className="mt-4 text-xs font-bold uppercase tracking-wider text-stone-500">Email</p><p className="mt-1 break-all text-sm font-bold">{EMAIL}</p>
            </a>
            <a href="https://maps.google.com/?q=Eastern+Bypass%2C+Mombasa+Road%2C+Kenya" target="_blank" rel="noreferrer" className="rounded-lg border border-stone-200 bg-white p-5 transition hover:border-[#176b68]/50 hover:shadow-sm">
              <MapPin className="text-[#176b68]" size={21} /><p className="mt-4 text-xs font-bold uppercase tracking-wider text-stone-500">Location</p><p className="mt-1 text-sm font-bold">{ADDRESS}</p>
            </a>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-9">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#176b68]">Product & order enquiry</p>
            <h2 className="mt-2 text-2xl font-black">Request a quotation</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">Share the product, measurements and delivery location you have in mind. This form opens a WhatsApp message so you can review and send it there.</p>

            {prepared && <div className="mt-6 flex gap-3 rounded-md border border-[#176b68]/20 bg-[#176b68]/5 p-4 text-sm text-[#174f4d]" role="status"><CheckCircle size={18} className="mt-0.5 shrink-0" /><p>Your enquiry is ready in WhatsApp. Please send the message there to complete your request.</p></div>}

            <form onSubmit={handleWhatsApp} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-stone-700">Your name *<input className={`${inputClass} mt-2`} type="text" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name" /></label>
                <label className="text-sm font-semibold text-stone-700">Phone number *<input className={`${inputClass} mt-2`} type="tel" required value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="07xx xxx xxx" /></label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-stone-700">Email address<input className={`${inputClass} mt-2`} type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label>
                <label className="text-sm font-semibold text-stone-700">Enquiry type<select className={`${inputClass} mt-2`} value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })}><option value="">Select an enquiry</option><option>Product enquiry</option><option>Price quotation</option><option>Sheet measurements</option><option>Delivery or collection</option><option>Other</option></select></label>
              </div>
              <label className="block text-sm font-semibold text-stone-700">Message *<textarea className={`${inputClass} mt-2 resize-y`} rows={5} required value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Product, quantity, sheet length or measurements, and delivery location" /></label>
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#176b68] px-5 py-4 font-bold text-white hover:bg-[#115653] sm:w-auto"><Send size={17} /> Continue in WhatsApp</button>
            </form>
          </div>

          <aside className="space-y-5">
            <div className="rounded-xl bg-[#173f3c] p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e2bd6d]">Order details</p>
              <h2 className="mt-2 text-xl font-black">Confirm before ordering</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">Prices are shown in KSh. Confirm current pricing and sheet lengths with our team. Delivery or collection arrangements depend on your location and order.</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-6">
              <h2 className="font-bold">To help us quote</h2>
              <ul className="mt-4 space-y-3 text-sm text-stone-600">
                <li className="flex gap-2"><span className="font-bold text-[#176b68]">1.</span> Tell us which product you are interested in.</li>
                <li className="flex gap-2"><span className="font-bold text-[#176b68]">2.</span> Include sheet lengths or measurements and quantity.</li>
                <li className="flex gap-2"><span className="font-bold text-[#176b68]">3.</span> Share your delivery or collection location.</li>
              </ul>
            </div>
          </aside>
        </section>
      </div>
    </>
  );
};

export default ContactPage;
