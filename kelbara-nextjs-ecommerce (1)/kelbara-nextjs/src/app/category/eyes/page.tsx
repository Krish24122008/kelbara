import { getProductsByCategory } from "@/data/products";
import CategoryView from "@/components/CategoryView";

export default function EyesPage() {
  const banner = (
    <div className="relative bg-black text-white overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center min-h-[260px]">
      <div className="md:col-span-6 p-8 sm:p-10 space-y-3 z-10">
        <span className="font-serif text-sm tracking-[0.25em] uppercase text-[#C9A97E]">KELBARA</span>
        <h1 className="font-serif text-2xl sm:text-4xl uppercase tracking-[0.08em] leading-tight">
          &ldquo;IT&apos;S MY FACE, I CHOOSE TO DO IT UP.&rdquo;
        </h1>
        <p className="text-xs text-[#CCCCCC]">Best Eye Makeup Online — Kajals, Liners, Mascaras &amp; Palettes</p>
      </div>
      <div className="md:col-span-6 h-full">
        <img src="/images/eyes-banner.png" alt="Best Eye Makeup Online" className="w-full h-full object-cover max-h-[300px]" />
      </div>
    </div>
  );
  return (
    <CategoryView
      title="Best Eye Makeup Online"
      breadcrumb="Best Eye Makeup Online"
      products={getProductsByCategory("Eyes")}
      banner={banner}
      maxPriceCap={1424}
    />
  );
}
