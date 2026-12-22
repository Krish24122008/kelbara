import Link from "next/link";
import { getProductsByCategory } from "@/data/products";
import CategoryView from "@/components/CategoryView";

export default function FacePage() {
  const banner = (
    <div className="bg-[#D8C8C0] p-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-serif text-3xl uppercase tracking-[0.12em]">Face &amp; Foundation</h1>
        <p className="text-xs text-[#3A3532] mt-1">Breathable skin tints, cushion compacts, blushes &amp; undertones tailored to you.</p>
      </div>
      <Link href="/try-before-you-buy" className="bg-black text-white px-6 py-3 text-xs uppercase tracking-[0.14em]">
        Open Shade Finder
      </Link>
    </div>
  );
  return <CategoryView title="Face & Foundation" breadcrumb="Face" products={getProductsByCategory("Face")} banner={banner} />;
}
