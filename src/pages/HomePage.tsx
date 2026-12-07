import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Check, MapPin, MessageCircle, Phone, Ruler, Truck } from "lucide-react";
import SEOHead from "../components/seo/SEOHead";
import { getPrimaryImage, productsApi } from "../lib/api";
import type { Product } from "../types";
import { BUSINESS, phoneHref, whatsappHref } from "../config";


function ProductCard({ product }: { product: Product }) {
  const image = getPrimaryImage(product);

  return (
    <article className="catalogue-card group overflow-hidden rounded-xl border border-stone-200 bg-white">
      <Link to={`/products/${product.slug || product.id}`} className="block">
        <div className="aspect-[4/3] overflow-hidden bg-stone-100">
          <img
            src={image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
        <div className="p-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#176b68]">
            {product.category?.name || "Mabati & Roofing"}
          </p>
          <h3 className="text-lg font-bold text-stone-900">{product.name}</h3>
          <div className="mt-5 flex items-end justify-between gap-4 border-t border-stone-100 pt-4">
            <div>
              <p className="text-xs text-stone-500">Price from</p>
              <p className="text-xl font-extrabold text-stone-900">
                KSh {Number(product.price_from).toLocaleString("en-KE")}
              </p>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#176b68] text-white transition group-hover:bg-[#d4a441]">
              <ArrowRight size={18} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function HomePage() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => productsApi.list(),
  });
  const featured = products.filter((product) => product.is_featured).slice(0, 6);
  const displayProducts = featured.length ? featured : products.slice(0, 6);

  return (
    <>
      <SEOHead
        title="Mabati & Roofing Sheets in Kenya | Rolling Mills"
        description="Browse mabati and roofing products from Rolling Mills Mabati Factory. Ask for current pricing, sheet lengths and delivery or collection arrangements."
        canonicalUrl="/"
      />
      <div className="bg-[#faf9f6] text-stone-900">
        <section className="relative isolate min-h-[620px] overflow-hidden bg-stone-900 pt-24 sm:min-h-[690px]">
          <img
            src="/rolling-mills-delivery.jpg"
            alt="Mabati sheets prepared for delivery in Kenya"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#10201f]/90 via-[#10201f]/72 to-[#10201f]/25" />
          <div className="mx-auto flex min-h-[596px] max-w-7xl items-center px-5 py-16 sm:px-8 lg:min-h-[666px]">
            <div className="max-w-3xl text-white">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-sm font-semibold text-white">
                <MapPin size={16} /> Eastern Bypass · Mombasa Road
              </div>
              <h1 className="max-w-3xl text-4xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                Mabati for the roof you’re building.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
                Browse the Rolling Mills Mabati Factory catalogue, then contact us to confirm today’s price, sheet length and delivery or collection for your location.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link to="/products" className="inline-flex items-center gap-3 rounded-md bg-[#d4a441] px-6 py-4 font-bold text-[#17201c] transition hover:bg-[#e2b95e]">
                  Browse products <ArrowRight size={18} />
                </Link>
                <a href={whatsappHref("Hello Rolling Mills Mabati Factory, I would like to enquire about mabati.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-white/60 bg-white/10 px-6 py-4 font-bold text-white transition hover:bg-white/20">
                  <MessageCircle size={18} /> Ask on WhatsApp
                </a>
              </div>
              <a href={phoneHref} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white/85 hover:text-white">
                <Phone size={16} /> {BUSINESS.phoneLocal}
              </a>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-[#d4a441]" />
        </section>

        <section className="border-b border-stone-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-0 px-5 sm:grid-cols-3 sm:px-8">
            <div className="flex items-center gap-4 border-b border-stone-100 py-5 sm:border-b-0 sm:border-r sm:pr-7">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#176b68]/10 text-[#176b68]"><Ruler size={21} /></span>
              <div><p className="font-bold">Made to your measurements</p><p className="text-sm text-stone-600">Confirm sheet lengths before ordering.</p></div>
            </div>
            <div className="flex items-center gap-4 border-b border-stone-100 py-5 sm:border-b-0 sm:px-7 sm:last:border-r">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#176b68]/10 text-[#176b68]"><Truck size={21} /></span>
              <div><p className="font-bold">Delivery or collection</p><p className="text-sm text-stone-600">Options depend on location and order.</p></div>
            </div>
            <div className="flex items-center gap-4 py-5 sm:pl-7">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#176b68]/10 text-[#176b68]"><Check size={21} /></span>
              <div><p className="font-bold">Prices in KSh</p><p className="text-sm text-stone-600">Confirm current pricing with our team.</p></div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#176b68]">Rolling Mills catalogue</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Mabati & roofing products</h2>
              <p className="mt-3 max-w-xl text-stone-600">Browse available products. Confirm specifications, price and quantity with us before placing your order.</p>
            </div>
            <Link to="/products" className="inline-flex items-center gap-2 font-bold text-[#176b68] hover:text-[#114d4b]">View all products <ArrowRight size={18} /></Link>
          </div>

          {isLoading ? (
            <div className="rounded-xl border border-stone-200 bg-white px-6 py-16 text-center text-stone-600">Loading the product catalogue…</div>
          ) : displayProducts.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {displayProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="rounded-xl border border-stone-200 bg-white px-6 py-16 text-center text-stone-600">Products are not available to display right now. Please contact us for current catalogue details.</div>
          )}
        </section>

        <section className="bg-[#173f3c] text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e2bd6d]">Need a price or delivery detail?</p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">Tell us what you’re building.</h2>
              <p className="mt-2 max-w-2xl text-white/80">Share the product, measurements and delivery location. We’ll confirm the available options with you.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3"><Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-4 font-bold text-[#173f3c] hover:bg-stone-100">Request a quotation <ArrowRight size={18} /></Link><a href={phoneHref} className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-6 py-4 font-bold text-white">Call {BUSINESS.phoneLocal}</a></div>
          </div>
        </section>
      </div>
    </>
  );
}
