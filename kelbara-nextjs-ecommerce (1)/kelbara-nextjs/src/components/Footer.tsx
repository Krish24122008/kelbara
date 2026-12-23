import Link from "next/link";

export default function Footer() {
  return (
    <>
      <footer className="bg-black text-[#D9D9D9] pt-14 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            <div>
              <h3 className="text-white font-semibold text-sm mb-2">Are Kelbara products safe?</h3>
              <p className="text-xs leading-relaxed text-[#B5B5B5]">
                Kelbara is India&apos;s trusted beauty brand committed to safety, inclusivity, and efficacy. All Kelbara cosmetics and skincare formulas are dermatologically tested and safe for diverse Indian skin tones and climates. We recommend performing a patch test before first use, especially for sensitive skin types.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm mb-2">Is Kelbara A Good Brand To Buy Cosmetic &amp; Beauty Products?</h3>
              <p className="text-xs leading-relaxed text-[#B5B5B5]">
                Built around Indian skin tones and international formulation standards, Kelbara delivers reliable, long-lasting, and lightweight formulas for every occasion — from humid everyday commutes to bridal and editorial glamour.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm mb-2">How To Choose the Right Cosmetics &amp; Beauty Products For Your Daily Need?</h3>
              <p className="text-xs leading-relaxed text-[#B5B5B5]">
                From breathable hyaluronic skin tints to hydrating lip oils and waterproof Eyeconic kajals, choose products suited to your skin type, undertone, and climate. Use our interactive Try Before You Buy shade matcher to discover your ideal match across 300 products.
              </p>
            </div>
            <div className="pt-4 flex flex-wrap gap-6 text-[11px] uppercase tracking-[0.14em] text-[#999]">
              <Link href="/shop" className="hover:text-[#C9A97E]">Shop All</Link>
              <Link href="/try-before-you-buy" className="hover:text-[#C9A97E]">Shade Finder</Link>
              <Link href="/track-order" className="hover:text-[#C9A97E]">Track Order</Link>
              <Link href="/trends" className="hover:text-[#C9A97E]">Trends &amp; FAQ</Link>
              <Link href="/account" className="hover:text-[#C9A97E]">Account</Link>
            </div>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-10">
            <h3 className="text-white font-serif uppercase tracking-[0.16em] text-sm mb-4">
              Best selling Product Price List
            </h3>
            <ul className="space-y-3 text-xs border-b border-white/15 pb-4">
              <li className="flex justify-between gap-4">
                <span>Kelbara Beyond Matte Lip Liquid</span>
                <span className="text-[#C9A97E] font-semibold">₹428</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Kelbara Forever Matte Lipstick</span>
                <span className="text-[#C9A97E] font-semibold">₹332</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Kelbara 9to5 Powerplay Priming Foundation</span>
                <span className="text-[#C9A97E] font-semibold">₹523</span>
              </li>
            </ul>
            <p className="text-[11px] text-[#888] mt-3">Last Updated: 22 Sep 2026</p>
            <p className="text-[11px] text-[#666] mt-6">© 2026 KELBARA Cosmetics India. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Black Bar */}
      <div className="fixed bottom-0 inset-x-0 bg-black/95 border-t border-white/15 text-white z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-10 flex items-center justify-between text-[10px] sm:text-xs tracking-[0.08em]">
          <Link href="/trends#faq" className="hover:text-[#C9A97E] transition truncate">
            Are Kelbara products safe?
          </Link>
          <Link href="/shop" className="hover:text-[#C9A97E] transition font-medium whitespace-nowrap">
            Best selling Product Price List
          </Link>
        </div>
      </div>
    </>
  );
}
