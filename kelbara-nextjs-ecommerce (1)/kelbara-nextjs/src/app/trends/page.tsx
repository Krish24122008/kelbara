"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  { q: "Are Kelbara products safe?", a: "Yes. Every Kelbara formula is dermatologically tested and engineered for Indian skin tones and climates. Perform a patch test before first use." },
  { q: "How do I choose the right foundation shade?", a: "Use our interactive Try Before You Buy shade matcher to select your skin depth and undertone (Cool, Neutral, Warm) for an instant recommendation." },
  { q: "What are the shipping charges and returns?", a: "Orders above ₹599 qualify for FREE shipping. Unopened items can be returned within 7 days of delivery." },
  { q: "What discounts apply at checkout?", a: "Enjoy flat 5% OFF on prepaid orders, automatic 10% OFF on orders above ₹899, and coupon codes KELBARA5, KELBARA10, or FIRST100." },
];

export default function TrendsPage() {
  const [open, setOpen] = useState(0);
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-14">
      <div className="text-center space-y-2">
        <span className="bg-[#C9A97E] text-black text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1">EDITORIAL</span>
        <h1 className="font-serif text-3xl sm:text-5xl uppercase tracking-[0.12em]">Kelbara Trends &amp; Guides</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Glass Skin in Humid Weather", img: "/images/try-skin.png", desc: "Layer hyaluronic skin tints with setting powder for 12-hour radiance." },
          { title: "The Bold Crimson Lip Edit", img: "/images/try-lips.png", desc: "Pick undertones of velvet red that brighten every Indian complexion." },
          { title: "Emerald & Plum Winged Eyes", img: "/images/try-eyes.png", desc: "Master sharp feline liner paired with metallic jewel-tone lids." },
        ].map((card) => (
          <div key={card.title} className="border border-[#EAE6DF]">
            <img src={card.img} alt={card.title} className="w-full aspect-[3/4] object-cover" />
            <div className="p-5 space-y-2">
              <h2 className="font-serif text-lg">{card.title}</h2>
              <p className="text-xs text-[#6B6B6B]">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <section id="faq" className="max-w-3xl mx-auto space-y-4">
        <h2 className="font-serif text-2xl uppercase tracking-[0.14em] text-center mb-6">Frequently Asked Questions</h2>
        {FAQS.map((f, i) => (
          <div key={f.q} className="border border-[#EAE6DF]">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full p-4 flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-left">
              {f.q}
              <ChevronDown className={`w-4 h-4 transition ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <p className="px-4 pb-4 text-xs text-[#555] leading-relaxed">{f.a}</p>}
          </div>
        ))}
      </section>

      <section id="shipping" className="bg-black text-white p-8 sm:p-12 text-center space-y-4">
        <h2 className="font-serif text-2xl uppercase tracking-[0.14em]">Join the Kelbara Beauty Club</h2>
        <p className="text-xs text-[#CCCCCC]">Get early access to launches, shade drops, and 10% off your first order.</p>
        {subbed ? (
          <p className="text-xs text-[#C9A97E] font-semibold">You&apos;re subscribed! Use code FIRST100 at checkout.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubbed(true); }} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="px-4 py-2.5 text-xs text-black flex-1 outline-none" />
            <button className="bg-[#C9A97E] text-black px-6 py-2.5 text-xs font-bold uppercase tracking-widest">Subscribe</button>
          </form>
        )}
      </section>
    </div>
  );
}
