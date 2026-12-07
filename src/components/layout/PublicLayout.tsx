import React from "react";
import { Outlet } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || "254788873611";

export const PublicLayout: React.FC = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="flex-1" role="main" aria-label="Main content"><Outlet /></main>
    <Footer />
    <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Rolling Mills Mabati Factory, I would like to enquire about your products.")}`} target="_blank" rel="noreferrer" className="whatsapp-float" title="Chat with Rolling Mills on WhatsApp" aria-label="Chat with Rolling Mills on WhatsApp">
      <MessageCircle size={25} className="text-white" />
    </a>
  </div>
);
