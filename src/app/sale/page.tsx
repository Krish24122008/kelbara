import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function SalePage() {
  const discounted = [...PRODUCTS].filter((p) => p.discount > 0).sort((a, b) => b.discount - a.discount).slice(0, 36);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-black text-white p-8 sm:p-12 text-center space-y-3">
        <span className="bg-[#D32F2F] text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1">LIMITED TIME OFFERS</span>
        <h1 className="font-serif text-3xl sm:text-5xl uppercase tracking-[0.12em]">Sale &amp; Exclusive Offers</h1>
        <div className="flex flex-wrap justify-center gap-4 pt-3 text-xs">
          <div className="border border-[#C9A97E] px-5 py-2">FLAT 5% OFF PREPAID</div>
          <div className="border border-[#C9A97E] px-5 py-2">FLAT 10% OFF ABOVE ₹899</div>
          <div className="border border-[#C9A97E] px-5 py-2">CODE: FIRST100</div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {discounted.map((p) => <ProductCard key={p.id} product={p} variant="social" />)}
      </div>
    </div>
  );
}
