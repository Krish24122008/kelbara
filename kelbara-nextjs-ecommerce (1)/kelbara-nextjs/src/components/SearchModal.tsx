"use client";
import Link from "next/link";
import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/store/useStore";

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useStore();
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return PRODUCTS.slice(0, 8);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.subCategory.toLowerCase().includes(term)
    ).slice(0, 12);
  }, [q]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex items-start justify-center pt-16 px-4">
      <div className="bg-white w-full max-w-3xl border border-[#EAE6DF] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#EAE6DF]">
          <Search className="w-5 h-5 text-[#6B6B6B]" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search 300 Kelbara products (Kajal, Skin Tint, Lip Oil, Sunscreen...)"
            className="flex-1 text-sm outline-none"
          />
          <button onClick={() => setSearchOpen(false)}><X className="w-5 h-5" /></button>
        </div>
        <div className="p-4 flex flex-wrap gap-2 border-b border-[#EAE6DF] bg-[#FAF8F5]">
          {["Kajal", "Skin Tint", "Lip Oil", "Sunscreen", "Cushion", "Mascara"].map((tag) => (
            <button
              key={tag}
              onClick={() => setQ(tag)}
              className="px-3 py-1 bg-white border border-[#EAE6DF] text-[11px] hover:border-black"
            >
              {tag}
            </button>
          ))}
        </div>
        <div className="max-h-[60vh] overflow-y-auto grid grid-cols-2 sm:grid-cols-4 gap-3 p-4">
          {results.map((p) => (
            <Link
              key={p.id}
              href={`/product/${p.slug}`}
              onClick={() => setSearchOpen(false)}
              className="border border-[#EAE6DF] p-2 hover:border-black transition"
            >
              <img src={p.images[0]} alt={p.name} className="w-full aspect-square object-cover mb-2" />
              <p className="text-[11px] font-medium line-clamp-2">{p.name}</p>
              <p className="text-xs font-bold mt-1">₹{p.price}</p>
            </Link>
          ))}
        </div>
        <div className="p-3 border-t border-[#EAE6DF] text-center">
          <Link
            href={`/search?q=${encodeURIComponent(q)}`}
            onClick={() => setSearchOpen(false)}
            className="text-xs font-semibold uppercase tracking-[0.14em] underline"
          >
            View All Search Results →
          </Link>
        </div>
      </div>
    </div>
  );
}
