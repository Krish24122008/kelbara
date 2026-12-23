"use client";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/store/useStore";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      <h1 className="font-serif text-3xl uppercase tracking-[0.14em]">My Wishlist ({items.length})</h1>
      {items.length === 0 ? (
        <div className="border border-[#EAE6DF] p-16 text-center space-y-4">
          <p className="text-sm text-[#6B6B6B]">You haven&apos;t saved any beauty favorites yet.</p>
          <Link href="/shop" className="inline-block bg-black text-white px-7 py-3 text-xs uppercase tracking-[0.14em]">Explore Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
