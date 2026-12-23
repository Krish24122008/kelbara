"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

function SearchInner() {
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") || "");
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return PRODUCTS.slice(0, 24);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(t) ||
        p.category.toLowerCase().includes(t) ||
        p.subCategory.toLowerCase().includes(t)
    );
  }, [q]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-6">
      <h1 className="font-serif text-3xl uppercase tracking-[0.14em]">Search Kelbara</h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search Kajal, Skin Tint, Lip Oil, Sunscreen..."
        className="w-full max-w-xl border border-black px-4 py-3 text-sm outline-none"
      />
      <p className="text-xs text-[#6B6B6B]">{results.length} matching products</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {results.slice(0, 32).map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading search...</div>}>
      <SearchInner />
    </Suspense>
  );
}
