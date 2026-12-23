"use client";
import Link from "next/link";
import { useState } from "react";
import { X, Star } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, setCartOpen } = useStore();
  const [shadeIdx, setShadeIdx] = useState(0);
  if (!quickViewProduct) return null;

  const p = quickViewProduct;
  const shade = p.shades[shadeIdx] || p.shades[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
      <div className="bg-white max-w-2xl w-full grid grid-cols-1 sm:grid-cols-2 border border-[#EAE6DF] relative">
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute right-3 top-3 z-10 p-1 bg-white rounded-full"
        >
          <X className="w-4 h-4" />
        </button>
        <img src={p.images[0]} alt={p.name} className="w-full aspect-square object-cover" />
        <div className="p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C9A97E]">{p.category} • {p.range}</span>
            <h3 className="font-serif text-lg leading-snug">{p.name}</h3>
            <div className="flex items-center gap-1.5 text-xs">
              <Star className="w-3.5 h-3.5 fill-[#C9A97E] text-[#C9A97E]" />
              <span className="font-semibold">{p.rating}</span>
              <span className="text-[#6B6B6B]">({p.reviewsCount} reviews)</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold">₹{p.price}</span>
              <span className="text-xs text-[#6B6B6B] line-through">₹{p.mrp}</span>
              <span className="text-xs font-semibold text-[#D32F2F]">{p.discount}% OFF</span>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider mb-1.5">Shade: <strong>{shade.name}</strong></p>
              <div className="flex flex-wrap gap-2">
                {p.shades.map((s, i) => (
                  <button
                    key={s.name}
                    onClick={() => setShadeIdx(i)}
                    className={`w-6 h-6 rounded-full border ${i === shadeIdx ? "ring-1 ring-black ring-offset-1" : "border-[#ccc]"}`}
                    style={{ backgroundColor: s.hex }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <button
              onClick={() => {
                addToCart(p, shade, 1);
                setQuickViewProduct(null);
                setCartOpen(true);
              }}
              className="w-full bg-black text-white py-3 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              Add to Bag
            </button>
            <Link
              href={`/product/${p.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="block text-center text-xs underline text-[#6B6B6B] hover:text-black"
            >
              View Full Product Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
