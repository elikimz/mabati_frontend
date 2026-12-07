import React from "react";
import { Outlet } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BUSINESS, phoneHref, whatsappHref } from "../../config";

export const PublicLayout: React.FC = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="flex-1" role="main" aria-label="Main content"><Outlet /></main>
    <Footer />
    <a href={whatsappHref()} target="_blank" rel="noreferrer" className="whatsapp-float" title="Chat with Rolling Mills on WhatsApp" aria-label="Chat with Rolling Mills on WhatsApp">
      <MessageCircle size={25} className="text-white" />
    </a>
    <div className="mobile-contact-bar" aria-label="Contact Rolling Mills">
      <a href={phoneHref}><Phone size={19} /> <span>Call now</span><strong>{BUSINESS.phoneLocal}</strong></a>
      <a href={whatsappHref()} target="_blank" rel="noreferrer"><MessageCircle size={19} /> <span>WhatsApp</span></a>
    </div>
  </div>
);
