import React from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, phoneHref, whatsappHref } from "../../config";

export const Footer: React.FC = () => (
  <footer className="bg-[#142624] text-white">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
      <div className="md:col-span-2 lg:col-span-1">
        <Link to="/" className="flex items-center gap-3">
          <img src="/rollingmills-logo.svg" alt="" className="h-12 w-12 rounded-md" />
          <span className="leading-tight"><span className="block text-sm font-black uppercase tracking-[0.1em]">Rolling Mills</span><span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/65">Mabati Factory</span></span>
        </Link>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">Browse mabati and roofing products, then contact our team to confirm pricing, sheet lengths and order arrangements.</p>
      </div>

      <div>
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#e2bd6d]">Explore</h2>
        <ul className="mt-4 space-y-3 text-sm text-white/75">
          <li><Link className="hover:text-white" to="/products">Products</Link></li>
          <li><Link className="hover:text-white" to="/about">About Rolling Mills</Link></li>
          <li><Link className="hover:text-white" to="/get-quote">Request a quotation</Link></li>
          <li><Link className="hover:text-white" to="/privacy-policy">Privacy Policy</Link></li>
          <li><Link className="hover:text-white" to="/terms">Terms</Link></li>
        </ul>
      </div>

      <div>
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#e2bd6d]">Contact</h2>
        <ul className="mt-4 space-y-4 text-sm text-white/75">
          <li className="flex items-start gap-3"><MapPin size={17} className="mt-0.5 shrink-0 text-[#e2bd6d]" /><span>Eastern Bypass, Mombasa Road, Kenya</span></li>
          <li className="flex items-center gap-3"><Phone size={16} className="shrink-0 text-[#e2bd6d]" /><a className="hover:text-white" href={phoneHref}>{BUSINESS.phoneLocal}</a></li>
          <li className="flex items-center gap-3"><MessageCircle size={16} className="shrink-0 text-[#e2bd6d]" /><a className="hover:text-white" href={whatsappHref("")} target="_blank" rel="noreferrer">WhatsApp · {BUSINESS.phoneLocal}</a></li>
          <li className="flex items-center gap-3"><Mail size={16} className="shrink-0 text-[#e2bd6d]" /><a className="break-all hover:text-white" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
        </ul>
      </div>

      <div>
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#e2bd6d]">Before you order</h2>
        <p className="mt-4 text-sm leading-relaxed text-white/75">Prices are shown in KSh. Confirm current pricing and sheet lengths with our team. Delivery or collection arrangements depend on your location and order.</p>
        <a href={whatsappHref("Hello Rolling Mills Mabati Factory, I would like to request a quotation.")} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#d4a441] px-4 py-3 text-sm font-bold text-[#17201c] hover:bg-[#e2b95e]"><MessageCircle size={16} /> Ask for a quotation</a>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/55 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Rolling Mills Mabati Factory.</p>
        <p>Eastern Bypass · Mombasa Road · Kenya</p>
      </div>
    </div>
  </footer>
);
