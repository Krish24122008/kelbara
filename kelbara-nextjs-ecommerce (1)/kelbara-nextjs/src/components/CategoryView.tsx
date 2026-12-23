"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Product } from "@/types";
import ProductCard from "./ProductCard";

interface Props {
  title: string;
  breadcrumb: string;
  products: Product[];
  banner?: React.ReactNode;
  maxPriceCap?: number;
}

export default function CategoryView({ title, breadcrumb, products, banner, maxPriceCap = 1499 }: Props) {
  const [selectedSubs, setSelectedSubs] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedRanges, setSelectedRanges] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(maxPriceCap);
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const subCounts = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => { map[p.subCategory] = (map[p.subCategory] || 0) + 1; });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [products]);

  const colorCounts = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => p.shades.forEach((s) => { map[s.name] = (map[s.name] || 0) + 1; }));
    return Object.entries(map).sort((a, b) => a[0].localeCompare(b[0])).slice(0, 12);
  }, [products]);

  const rangeCounts = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => { map[p.range] = (map[p.range] || 0) + 1; });
    return Object.entries(map);
  }, [products]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (selectedSubs.length && !selectedSubs.includes(p.subCategory)) return false;
      if (selectedRanges.length && !selectedRanges.includes(p.range)) return false;
      if (selectedColors.length && !p.shades.some((s) => selectedColors.includes(s.name))) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === "newest") list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    else if (sortBy === "discount") list = [...list].sort((a, b) => b.discount - a.discount);
    return list;
  }, [products, selectedSubs, selectedColors, selectedRanges, maxPrice, sortBy]);

  const toggle = (arr: string[], val: string, setFn: (v: string[]) => void) =>
    setFn(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);

  const FilterPanel = (
    <div className="space-y-6 text-xs">
      <div>
        <h3 className="font-bold uppercase tracking-[0.14em] mb-3 border-b border-[#EAE6DF] pb-2">Categories</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {subCounts.map(([sub, count]) => (
            <label key={sub} className="flex items-center justify-between cursor-pointer hover:text-[#C9A97E]">
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedSubs.includes(sub)}
                  onChange={() => toggle(selectedSubs, sub, setSelectedSubs)}
                  className="accent-black"
                />
                {sub}
              </span>
              <span className="text-[#6B6B6B]">({count})</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold uppercase tracking-[0.14em] mb-3 border-b border-[#EAE6DF] pb-2">Colors</h3>
        <div className="space-y-2 max-h-44 overflow-y-auto">
          {colorCounts.map(([name, count]) => (
            <label key={name} className="flex items-center justify-between cursor-pointer hover:text-[#C9A97E]">
              <span className="flex items-center gap-2 truncate">
                <input
                  type="checkbox"
                  checked={selectedColors.includes(name)}
                  onChange={() => toggle(selectedColors, name, setSelectedColors)}
                  className="accent-black"
                />
                <span className="truncate">{name}</span>
              </span>
              <span className="text-[#6B6B6B]">({count})</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold uppercase tracking-[0.14em] mb-3 border-b border-[#EAE6DF] pb-2">Price</h3>
        <input
          type="range"
          min={94}
          max={maxPriceCap}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-black"
        />
        <div className="flex justify-between text-[11px] text-[#6B6B6B] mt-1">
          <span>₹94.00</span>
          <span className="font-semibold text-black">₹{maxPrice}.00</span>
        </div>
      </div>

      <div>
        <h3 className="font-bold uppercase tracking-[0.14em] mb-3 border-b border-[#EAE6DF] pb-2">Range</h3>
        <div className="space-y-2">
          {rangeCounts.map(([rng, count]) => (
            <label key={rng} className="flex items-center justify-between cursor-pointer">
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedRanges.includes(rng)}
                  onChange={() => toggle(selectedRanges, rng, setSelectedRanges)}
                  className="accent-black"
                />
                {rng}
              </span>
              <span className="text-[#6B6B6B]">({count})</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          setSelectedSubs([]);
          setSelectedColors([]);
          setSelectedRanges([]);
          setMaxPrice(maxPriceCap);
        }}
        className="w-full border border-black py-2 text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-black hover:text-white transition"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="text-[11px] text-[#6B6B6B] uppercase tracking-[0.12em] mb-4">
        <Link href="/" className="hover:text-black">Home</Link> / Collections / <span className="text-black">{breadcrumb}</span>
      </div>

      {banner}

      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#EAE6DF] py-3.5 my-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-1.5 border border-black px-3 py-1.5 text-[11px] font-semibold uppercase"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
          </button>
          <p className="text-xs text-[#6B6B6B]">
            <strong className="text-black">{filtered.length}</strong> results found in &apos;{title}&apos;
          </p>
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-[#EAE6DF] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider outline-none"
        >
          <option value="featured">Sort By: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="newest">Newest First</option>
          <option value="discount">Highest Discount</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3">{FilterPanel}</aside>
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="border border-[#EAE6DF] p-12 text-center text-sm text-[#6B6B6B]">
              No products match the selected filters.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileFilterOpen(false)} />
          <div className="relative w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-5">
            <div className="flex justify-between items-center mb-4">
              <span className="font-serif uppercase tracking-widest text-sm">Filters</span>
              <button onClick={() => setMobileFilterOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
