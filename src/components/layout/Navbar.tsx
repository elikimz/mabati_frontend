import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useAuthStore } from "../../stores/authStore";

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || "254788873611";
const links = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsOpen(false);
  };

  const whatsappHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Rolling Mills Mabati Factory, I would like to enquire about your products.")}`;

  return (
    <header className="relative z-40 bg-white text-stone-900 shadow-sm">
      <div className="hidden bg-[#173f3c] text-white sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-xs sm:px-8">
          <span>Eastern Bypass · Mombasa Road, Kenya</span>
          <div className="flex items-center gap-5">
            <a href="tel:+254788873611" className="inline-flex items-center gap-2 hover:text-[#e2bd6d]"><Phone size={13} /> +254 788 873611</a>
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[#e2bd6d]"><MessageCircle size={13} /> WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Rolling Mills Mabati Factory home">
          <img src="/rollingmills-logo.svg" alt="" className="h-12 w-12 rounded-md" />
          <span className="leading-tight">
            <span className="block text-sm font-black uppercase tracking-[0.1em] text-[#173f3c] sm:text-base">Rolling Mills</span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-stone-500 sm:text-xs">Mabati Factory</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = link.href === "/" ? location.pathname === "/" : location.pathname.startsWith(link.href);
            return <Link key={link.href} to={link.href} className={`rounded-md px-4 py-2 text-sm font-semibold transition ${active ? "bg-[#176b68]/10 text-[#176b68]" : "text-stone-600 hover:bg-stone-100 hover:text-stone-950"}`}>{link.label}</Link>;
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {isAuthenticated && user ? (
            <>
              {(user.role === "admin" || user.role === "staff") && <Link to="/admin" className="text-sm font-semibold text-stone-600 hover:text-[#176b68]">Admin</Link>}
              <Link to="/my-orders" className="text-sm font-semibold text-stone-600 hover:text-[#176b68]">My orders</Link>
              <button onClick={handleLogout} className="text-sm font-semibold text-stone-600 hover:text-stone-950">Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold text-stone-600 hover:text-stone-950">Sign in</Link>
              <Link to="/register" className="text-sm font-semibold text-stone-600 hover:text-stone-950">Register</Link>
            </>
          )}
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md bg-[#176b68] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#115653]"><MessageCircle size={16} /> Enquire</a>
        </div>

        <button onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} className="rounded-md p-2 text-stone-800 hover:bg-stone-100 lg:hidden">
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {isOpen && <div className="border-t border-stone-200 bg-white px-5 py-4 shadow-lg lg:hidden">
        <nav aria-label="Mobile navigation" className="space-y-1">
          {links.map((link) => <Link key={link.href} to={link.href} onClick={() => setIsOpen(false)} className={`block rounded-md px-3 py-3 text-sm font-semibold ${location.pathname === link.href ? "bg-[#176b68]/10 text-[#176b68]" : "text-stone-700 hover:bg-stone-50"}`}>{link.label}</Link>)}
        </nav>
        <div className="mt-3 grid gap-2 border-t border-stone-100 pt-4">
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md bg-[#176b68] px-4 py-3 font-bold text-white"><MessageCircle size={17} /> Enquire on WhatsApp</a>
          <a href="tel:+254788873611" className="inline-flex items-center justify-center gap-2 rounded-md border border-stone-200 px-4 py-3 font-semibold text-stone-800"><Phone size={16} /> +254 788 873611</a>
          {isAuthenticated && user ? <div className="flex flex-wrap justify-center gap-4 py-2 text-sm font-semibold text-stone-700">
            {(user.role === "admin" || user.role === "staff") && <Link to="/admin">Admin</Link>}
            <Link to="/my-orders">My orders</Link>
            <button onClick={handleLogout}>Sign out</button>
          </div> : <div className="flex justify-center gap-5 py-2 text-sm font-semibold text-stone-700"><Link to="/login">Sign in</Link><Link to="/register">Register</Link></div>}
        </div>
      </div>}
    </header>
  );
};
