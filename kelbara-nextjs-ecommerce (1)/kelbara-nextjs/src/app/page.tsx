"use client";
import Link from "next/link";
import { useState } from "react";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const TRY_CARDS = [
  { key: "SHADE MATCH", title: "SHADE MATCH", img: "/images/try-shade.png", desc: "Find your exact undertone match across 10 skin tints." },
  { key: "SKIN ANALYSIS", title: "SKIN ANALYSIS", img: "/images/try-skin.png", desc: "Hydration, glow, and texture diagnostics for Indian skin." },
  { key: "LIPS", title: "LIPS", img: "/images/try-lips.png", desc: "Test velvety crimson, rosewood, and glossy lip oils." },
  { key: "EYES", title: "EYES", img: "/images/try-eyes.png", desc: "Preview sharp winged liner and emerald shimmer lids." },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"MAKEUP" | "SKINCARE">("MAKEUP");
  const [tryTab, setTryTab] = useState("SHADE MATCH");

  const makeupFeatured = PRODUCTS.slice(0, 6);
  const skincareFeatured = PRODUCTS.filter((p) => p.category === "Skincare").slice(0, 6);
  const displayed = activeTab === "MAKEUP" ? makeupFeatured : skincareFeatured;

  const socialProducts = [
    PRODUCTS[0],
    PRODUCTS[6],
    PRODUCTS[7],
    PRODUCTS[8],
    PRODUCTS[9],
  ].filter(Boolean);

  return (
    <div>
      {/* SECTION 1: HERO BANNER */}
      <section className="relative bg-[#D8C8C0] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center min-h-[460px] lg:min-h-[540px]">
          <div className="lg:col-span-6 p-8 sm:p-14 z-10 space-y-5">
            <span className="inline-block bg-[#C9A97E] text-black text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1">
              India&apos;s Trusted Beauty &amp; Skincare Brand
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl uppercase tracking-[0.06em] leading-[1.08] text-[#111]">
              Luxury Glow,<br />Crafted for India
            </h1>
            <p className="text-sm text-[#3A3532] max-w-md leading-relaxed">
              Discover the new 9to5 Hya Glam Collection infused with Hyaluronic Acid &amp; Niacinamide for weightless, all-day radiance.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#new-arrivals"
                className="bg-black text-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#C9A97E] hover:text-black transition"
              >
                Explore New Arrivals
              </a>
              <Link
                href="/try-before-you-buy"
                className="border border-black px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-black hover:text-white transition"
              >
                Find Your Shade
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 h-full">
            <img src="/images/hero.png" alt="Kelbara Editorial Beauty" className="w-full h-full object-cover min-h-[300px]" />
          </div>
        </div>
      </section>

      {/* SECTION 2: NEW ARRIVALS */}
      <section id="new-arrivals" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center space-y-3 mb-10">
          <span className="inline-block bg-[#C9A97E] text-black text-[10px] font-bold tracking-[0.18em] uppercase px-3 py-1">
            TRENDING NOW
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl uppercase tracking-[0.14em]">
            NEW ARRIVALS
          </h2>
          <div className="inline-flex gap-2 pt-2">
            {(["MAKEUP", "SKINCARE"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-7 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition border border-black ${
                  activeTab === tab ? "bg-black text-white" : "bg-white text-black hover:bg-[#FAF8F5]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {displayed.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/shop"
            className="inline-block border border-black px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-black hover:text-white transition"
          >
            View All 300 Products →
          </Link>
        </div>
      </section>

      {/* SECTION 3: TRY BEFORE YOU BUY */}
      <section className="bg-[#FAF8F5] py-16 border-y border-[#EAE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-3 mb-8">
            <h2 className="font-serif text-3xl sm:text-4xl uppercase tracking-[0.14em]">
              TRY BEFORE YOU BUY
            </h2>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {["SHADE MATCH", "SKIN ANALYSIS", "LIPS", "LOOKS", "EYES"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTryTab(t)}
                  className={`px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] border transition ${
                    tryTab === t ? "bg-black text-white border-black" : "bg-white text-black border-[#EAE6DF] hover:border-black"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="max-w-xl mx-auto pt-3">
              <p className="text-xs font-bold uppercase tracking-[0.16em]">TRYING MAKEUP WAS NEVER THIS EASY</p>
              <p className="text-xs text-[#6B6B6B] mt-1">
                Find your perfect shade and finish of foundation, concealer, contour and compact
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {TRY_CARDS.map((card) => (
              <Link
                key={card.key}
                href="/try-before-you-buy"
                className="group relative aspect-[3/4] overflow-hidden border border-[#EAE6DF] block"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 space-y-2">
                  <p className="text-white font-serif text-lg uppercase tracking-[0.12em]">{card.title}</p>
                  <span className="inline-block bg-[#C9A97E] text-black text-[10px] font-bold uppercase tracking-[0.16em] px-4 py-2">
                    Learn More
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT'S TRENDING ON SOCIAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="font-serif text-3xl sm:text-4xl uppercase tracking-[0.14em] text-center mb-10">
          WHAT&apos;S TRENDING ON SOCIAL
        </h2>
        <div className="flex lg:grid lg:grid-cols-5 gap-4 overflow-x-auto no-scrollbar pb-2">
          {socialProducts.map((p) => (
            <div key={p.id} className="min-w-[240px] lg:min-w-0 flex-shrink-0">
              <ProductCard product={p} variant="social" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
