"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Eye } from "lucide-react";
import { Product } from "@/types";
import { useStore } from "@/store/useStore";

interface Props {
  product: Product;
  variant?: "default" | "social";
}

export default function ProductCard({ product, variant = "default" }: Props) {
  const { addToCart, toggleWishlist, wishlist, setCartOpen, setQuickViewProduct } = useStore();
  const [imgIdx, setImgIdx] = useState(0);
  const [shadeIdx, setShadeIdx] = useState(0);
  const activeShade = product.shades[shadeIdx] || product.shades[0];
  const wished = wishlist.includes(product.id);

  const visibleStart = Math.max(0, Math.min(shadeIdx - 2, product.shades.length - 5));
  const visibleShades = product.shades.slice(visibleStart, visibleStart + 5);

  return (
    <div className="group border border-[#EAE6DF] bg-white flex flex-col justify-between transition hover:shadow-md">
      <div>
        <div className="relative aspect-[4/5] overflow-hidden bg-[#FAF8F5]">
          <Link href={`/product/${product.slug}`} className="block w-full h-full">
            <img
              src={product.images[imgIdx % product.images.length]}
              alt={product.name}
              className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            />
          </Link>

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
            {variant === "social" || product.discount >= 5 ? (
              <span className="bg-[#D32F2F] text-white text-[10px] font-bold px-2 py-0.5 tracking-wider uppercase rounded-full w-fit">
                {product.discount > 0 ? `${product.discount}% OFF` : "5% OFF"}
              </span>
            ) : null}
            {product.isNew && variant !== "social" && (
              <span className="bg-[#C9A97E] text-[#111] text-[10px] font-bold px-2 py-0.5 tracking-widest uppercase w-fit">
                NEW
              </span>
            )}
          </div>

          {/* Wishlist & Quick view */}
          <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 opacity-90">
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition"
            >
              <Heart className={`w-3.5 h-3.5 ${wished ? "fill-[#D32F2F] text-[#D32F2F]" : ""}`} />
            </button>
            <button
              onClick={() => setQuickViewProduct(product)}
              aria-label="Quick view"
              className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Image carousel arrows */}
          {product.images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setImgIdx((p) => (p - 1 + product.images.length) % product.images.length);
                }}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-black hover:text-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setImgIdx((p) => (p + 1) % product.images.length);
                }}
                aria-label="Next image"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-black hover:text-white"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <div className="p-3.5 space-y-2">
          <div className="flex items-center justify-between text-[10px] text-[#6B6B6B] uppercase tracking-wider">
            <span>{product.shades.length} Shades Available</span>
            <span className="font-semibold text-[#111] truncate max-w-[52%]">{activeShade?.name}</span>
          </div>

          {/* Shade Swatches */}
          <div className="flex items-center gap-1.5">
            {product.shades.length > 5 && (
              <button
                onClick={() => setShadeIdx((i) => Math.max(0, i - 1))}
                aria-label="Previous shade"
                className="p-0.5 text-[#6B6B6B] hover:text-black"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            )}
            <div className="flex items-center gap-1.5">
              {visibleShades.map((s) => {
                const realIdx = product.shades.indexOf(s);
                const active = realIdx === shadeIdx;
                return (
                  <button
                    key={s.name}
                    onClick={() => setShadeIdx(realIdx)}
                    title={s.name}
                    className={`w-5 h-5 rounded-full border transition ${
                      active ? "ring-1 ring-offset-1 ring-black border-black scale-110" : "border-[#D4CFC7]"
                    }`}
                    style={{ backgroundColor: s.hex }}
                  />
                );
              })}
            </div>
            {product.shades.length > 5 && (
              <button
                onClick={() => setShadeIdx((i) => Math.min(product.shades.length - 1, i + 1))}
                aria-label="Next shade"
                className="p-0.5 text-[#6B6B6B] hover:text-black"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="text-xs sm:text-[13px] font-medium text-[#111] line-clamp-2 min-h-[2.4rem] leading-snug hover:text-[#C9A97E] transition">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold text-[#111]">₹{product.price}</span>
            {product.mrp > product.price && (
              <span className="text-xs text-[#6B6B6B] line-through">₹{product.mrp}</span>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          addToCart(product, activeShade, 1);
          setCartOpen(true);
        }}
        className="w-full bg-black text-white text-[11px] font-semibold tracking-[0.14em] uppercase py-3 hover:bg-[#C9A97E] hover:text-black transition"
      >
        {variant === "social" ? "ADD TO BAG ▾" : "BUY NOW →"}
      </button>
    </div>
  );
}
