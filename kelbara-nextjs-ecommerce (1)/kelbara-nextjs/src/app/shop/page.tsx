"use client";
import { useState, useMemo } from "react";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const CATS = ["All", "Makeup", "Skincare", "Lips", "Eyes", "Face", "Nails", "Body & Hair"];

export default function ShopPage() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");
  const [limit, setLimit] = useState(24);

  const list = useMemo(() => {
    let out = PRODUCTS.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (q && !p.name.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    if (sort === "price-asc") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out = [...out].sort((a, b) => b.price - a.price);
    if (sort === "discount") out = [...out].sort((a, b) => b.discount - a.discount);
    return out;
  }, [cat, q, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center mb-8 space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl uppercase tracking-[0.16em]">Shop All Kelbara</h1>
        <p className="text-xs text-[#6B6B6B]">{PRODUCTS.length} curated beauty &amp; skincare essentials</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => { setCat(c); setLimit(24); }}
              className={`px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider border ${
                cat === c ? "bg-black text-white border-black" : "border-[#EAE6DF] hover:border-black"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter by name..."
            className="border border-[#EAE6DF] px-3 py-1.5 text-xs flex-1 sm:w-52 outline-none"
          />
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="border border-[#EAE6DF] px-3 py-1.5 text-xs">
            <option value="featured">Featured</option>
            <option value="price-asc">Price Low-High</option>
            <option value="price-desc">Price High-Low</option>
            <option value="discount">Highest Discount</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {list.slice(0, limit).map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      {limit < list.length && (
        <div className="text-center mt-10">
          <button
            onClick={() => setLimit((l) => l + 24)}
            className="bg-black text-white px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#C9A97E] hover:text-black transition"
          >
            Load More ({list.length - limit} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
