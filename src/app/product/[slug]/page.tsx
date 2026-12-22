"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Star, Heart, Truck, ShieldCheck, ChevronDown } from "lucide-react";
import { getProductBySlug, PRODUCTS } from "@/data/products";
import { useStore } from "@/store/useStore";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = String(params.slug || "");
  const product = getProductBySlug(slug) || PRODUCTS[0];

  const { addToCart, toggleWishlist, wishlist, setCartOpen } = useStore();
  const [imgIdx, setImgIdx] = useState(0);
  const [shadeIdx, setShadeIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [pin, setPin] = useState("");
  const [pinMsg, setPinMsg] = useState<string | null>(null);
  const [openAcc, setOpenAcc] = useState<string>("ingredients");

  const activeShade = product.shades[shadeIdx] || product.shades[0];
  const wished = wishlist.includes(product.id);
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-[11px] uppercase tracking-[0.12em] text-[#6B6B6B] mb-6">
        <Link href="/">Home</Link> / <Link href={`/category/${product.category.toLowerCase()}`}>{product.category}</Link> / <span className="text-black">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="border border-[#EAE6DF] bg-[#FAF8F5] aspect-[4/5] overflow-hidden">
            <img src={product.images[imgIdx]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setImgIdx(i)}
                className={`border aspect-square overflow-hidden ${i === imgIdx ? "border-black" : "border-[#EAE6DF]"}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C9A97E]">{product.range} • {product.subCategory}</span>
            <button onClick={() => toggleWishlist(product.id)} className="flex items-center gap-1 text-xs">
              <Heart className={`w-4 h-4 ${wished ? "fill-[#D32F2F] text-[#D32F2F]" : ""}`} />
              {wished ? "Saved" : "Wishlist"}
            </button>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl leading-snug">{product.name}</h1>
          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-center gap-0.5 text-[#C9A97E]">
              <Star className="w-4 h-4 fill-[#C9A97E]" />
              <span className="font-bold text-black ml-1">{product.rating}</span>
            </div>
            <span className="text-[#6B6B6B]">({product.reviewsCount} verified reviews)</span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-2xl font-bold">₹{product.price}</span>
            {product.mrp > product.price && (
              <>
                <span className="text-sm text-[#6B6B6B] line-through">MRP ₹{product.mrp}</span>
                <span className="bg-[#D32F2F] text-white text-[10px] font-bold px-2 py-0.5">{product.discount}% OFF</span>
              </>
            )}
          </div>
          <p className="text-sm text-[#444] leading-relaxed">{product.description}</p>

          {/* Shade selector */}
          <div className="space-y-2 pt-2">
            <p className="text-xs uppercase tracking-wider">Shade: <strong>{activeShade.name}</strong></p>
            <div className="flex flex-wrap gap-2.5">
              {product.shades.map((s, i) => (
                <button
                  key={s.name}
                  onClick={() => setShadeIdx(i)}
                  title={s.name}
                  className={`w-8 h-8 rounded-full border ${i === shadeIdx ? "ring-2 ring-black ring-offset-2" : "border-[#ccc]"}`}
                  style={{ backgroundColor: s.hex }}
                />
              ))}
            </div>
          </div>

          {/* Quantity + CTAs */}
          <div className="flex flex-wrap gap-3 pt-2">
            <div className="flex items-center border border-black">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3.5 py-3">-</button>
              <span className="px-4 text-sm font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-3.5 py-3">+</button>
            </div>
            <button
              onClick={() => { addToCart(product, activeShade, qty); setCartOpen(true); }}
              className="flex-1 bg-black text-white py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#C9A97E] hover:text-black transition"
            >
              Add to Bag
            </button>
            <button
              onClick={() => { addToCart(product, activeShade, qty); router.push("/checkout"); }}
              className="w-full sm:w-auto px-8 border border-black py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-black hover:text-white transition"
            >
              Buy Now
            </button>
          </div>

          {/* Pincode checker */}
          <div className="border border-[#EAE6DF] p-4 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#C9A97E]" /> Check Delivery Availability
            </p>
            <div className="flex gap-2">
              <input
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="Enter 6-digit pincode"
                className="border border-[#EAE6DF] px-3 py-2 text-xs flex-1 outline-none"
              />
              <button
                onClick={() => setPinMsg(pin.length === 6 ? `Delivery available to ${pin} by 2-4 business days.` : "Please enter a valid 6-digit pincode.")}
                className="bg-black text-white px-5 text-[11px] uppercase tracking-wider"
              >
                Check
              </button>
            </div>
            {pinMsg && <p className="text-[11px] text-[#2E7D32]">{pinMsg}</p>}
          </div>

          {/* Offers */}
          <div className="bg-[#FAF8F5] border border-[#EAE6DF] p-4 text-xs space-y-1">
            <p className="font-bold uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C9A97E]" /> Exclusive Offers
            </p>
            <p>• Flat 5% OFF on prepaid orders (UPI / Card / Netbanking)</p>
            <p>• Flat 10% OFF automatically on orders above ₹899</p>
            <p>• FREE shipping on orders above ₹599</p>
          </div>

          {/* Accordions */}
          {[
            { id: "ingredients", title: "Key Ingredients", body: product.ingredients.join(" • ") },
            { id: "usage", title: "How To Use", body: product.howToUse },
            { id: "shipping", title: "Delivery & Returns", body: "Dispatched within 24 hours. Easy 7-day returns on unopened items." },
          ].map((acc) => (
            <div key={acc.id} className="border-b border-[#EAE6DF]">
              <button
                onClick={() => setOpenAcc(openAcc === acc.id ? "" : acc.id)}
                className="w-full py-3.5 flex justify-between items-center text-xs font-semibold uppercase tracking-[0.14em]"
              >
                {acc.title}
                <ChevronDown className={`w-4 h-4 transition ${openAcc === acc.id ? "rotate-180" : ""}`} />
              </button>
              {openAcc === acc.id && <p className="pb-4 text-xs text-[#555] leading-relaxed">{acc.body}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Related */}
      <section className="mt-16">
        <h2 className="font-serif text-2xl uppercase tracking-[0.14em] text-center mb-8">You May Also Like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
