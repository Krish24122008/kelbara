"use client";
import { useState } from "react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/store/useStore";

const TONES = [
  { label: "Fair Ivory", idx: 0, hex: "#E8CBB8" },
  { label: "Light Vanilla", idx: 1, hex: "#E0BE9F" },
  { label: "Medium Beige", idx: 2, hex: "#D5AB88" },
  { label: "Golden Wheat", idx: 3, hex: "#CA9B73" },
  { label: "Honey Warm", idx: 4, hex: "#BD8B61" },
  { label: "Deep Caramel", idx: 6, hex: "#996540" },
  { label: "Rich Mocha", idx: 8, hex: "#6E4229" },
];

export default function TryBeforeYouBuyPage() {
  const [toneIdx, setToneIdx] = useState(2);
  const [undertone, setUndertone] = useState("Neutral");
  const { addToCart, setCartOpen } = useStore();

  const skinTint = PRODUCTS[0];
  const recommendedShade = skinTint.shades[Math.min(TONES[toneIdx].idx, skinTint.shades.length - 1)];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="bg-[#C9A97E] text-black text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1">VIRTUAL BEAUTY STUDIO</span>
        <h1 className="font-serif text-3xl sm:text-5xl uppercase tracking-[0.12em]">Try Before You Buy</h1>
        <p className="text-xs sm:text-sm text-[#6B6B6B]">
          Select your skin depth and undertone to discover your personalized Kelbara 9 to 5 Hya Skin Tint match.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-[#EAE6DF] bg-[#FAF8F5] p-6 sm:p-10 items-center">
        <div className="lg:col-span-5">
          <img src="/images/try-shade.png" alt="Shade Match Studio" className="w-full aspect-[3/4] object-cover border border-[#EAE6DF]" />
        </div>
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] mb-3">1. Select Skin Tone Depth</p>
            <input
              type="range"
              min={0}
              max={TONES.length - 1}
              value={toneIdx}
              onChange={(e) => setToneIdx(Number(e.target.value))}
              className="w-full accent-black"
            />
            <div className="flex justify-between mt-2">
              {TONES.map((t, i) => (
                <button
                  key={t.label}
                  onClick={() => setToneIdx(i)}
                  className={`w-7 h-7 rounded-full border ${i === toneIdx ? "ring-2 ring-black ring-offset-2" : "border-[#ccc]"}`}
                  style={{ backgroundColor: t.hex }}
                  title={t.label}
                />
              ))}
            </div>
            <p className="text-xs mt-2 font-medium">Selected: {TONES[toneIdx].label}</p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] mb-3">2. Choose Undertone</p>
            <div className="flex gap-3">
              {["Cool", "Neutral", "Warm"].map((u) => (
                <button
                  key={u}
                  onClick={() => setUndertone(u)}
                  className={`px-6 py-2 text-xs uppercase tracking-wider border ${
                    undertone === u ? "bg-black text-white border-black" : "bg-white border-[#EAE6DF]"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#EAE6DF] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-black" style={{ backgroundColor: recommendedShade.hex }} />
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#C9A97E] font-bold">Your Perfect Match ({undertone})</p>
                <p className="font-serif text-lg">{recommendedShade.name}</p>
                <p className="text-xs text-[#6B6B6B]">{skinTint.name} — ₹{skinTint.price}</p>
              </div>
            </div>
            <button
              onClick={() => { addToCart(skinTint, recommendedShade, 1); setCartOpen(true); }}
              className="bg-black text-white px-6 py-3 text-xs uppercase tracking-[0.14em] hover:bg-[#C9A97E] hover:text-black transition"
            >
              Add Match to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
