"use client";
import Link from "next/link";
import { useState } from "react";
import { Search, User, Heart, ShoppingBag, ChevronDown, Menu, X } from "lucide-react";
import { useStore } from "@/store/useStore";
import AnnouncementBar from "./AnnouncementBar";

const MEGA_MENUS: Record<string, { label: string; href: string }[]> = {
  CATEGORIES: [
    { label: "Makeup", href: "/category/makeup" },
    { label: "Skincare", href: "/category/skincare" },
    { label: "Lips", href: "/category/lips" },
    { label: "Eyes", href: "/category/eyes" },
    { label: "Face", href: "/category/face" },
    { label: "Nails", href: "/category/nails" },
    { label: "Shop All (300)", href: "/shop" },
  ],
  ORDERS: [
    { label: "Track Order", href: "/track-order" },
    { label: "My Orders", href: "/account" },
    { label: "Wishlist", href: "/wishlist" },
    { label: "Shopping Bag", href: "/cart" },
  ],
  HELP: [
    { label: "FAQs & Safety", href: "/trends#faq" },
    { label: "Try Before You Buy", href: "/try-before-you-buy" },
    { label: "Shipping & Returns", href: "/trends#shipping" },
    { label: "Beauty Blog", href: "/trends" },
  ],
};

export default function Header() {
  const {
    cart,
    wishlist,
    setCartOpen,
    setSearchOpen,
    setAccountOpen,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useStore();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <header className="sticky top-0 z-40">
      <AnnouncementBar />
      {/* Main Black Bar */}
      <div className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 w-28 sm:w-40">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 hover:text-[#C9A97E]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
          <Link
            href="/"
            className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.28em] uppercase text-white hover:text-[#C9A97E] transition"
          >
            KELBARA
          </Link>
          <div className="flex items-center justify-end gap-3 sm:gap-5 w-28 sm:w-40">
            <button onClick={() => setSearchOpen(true)} aria-label="Search" className="hover:text-[#C9A97E] transition">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={() => setAccountOpen(true)} aria-label="Account" className="hidden sm:block hover:text-[#C9A97E] transition">
              <User className="w-5 h-5" />
            </button>
            <Link href="/wishlist" aria-label="Wishlist" className="relative hover:text-[#C9A97E] transition">
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[#C9A97E] text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button onClick={() => setCartOpen(true)} aria-label="Shopping Bag" className="relative hover:text-[#C9A97E] transition">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[#D32F2F] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Primary Nav */}
      <nav className="hidden lg:block bg-white border-b border-[#EAE6DF]">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-10 h-11 text-[11px] font-semibold tracking-[0.16em] uppercase">
          {["CATEGORIES", "TRENDING NOW", "TRENDS", "ORDERS", "HELP"].map((item) => {
            const hasMenu = Boolean(MEGA_MENUS[item]);
            const href = item === "TRENDING NOW" ? "/#new-arrivals" : item === "TRENDS" ? "/trends" : "#";
            return (
              <div
                key={item}
                className="relative h-full flex items-center"
                onMouseEnter={() => hasMenu && setOpenMenu(item)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                {hasMenu ? (
                  <button className="flex items-center gap-1 hover:text-[#C9A97E] transition">
                    {item} <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link href={href} className="hover:text-[#C9A97E] transition">
                    {item}
                  </Link>
                )}
                {hasMenu && openMenu === item && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full w-56 bg-white border border-[#EAE6DF] shadow-xl py-2 z-50">
                    {MEGA_MENUS[item].map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setOpenMenu(null)}
                        className="block px-5 py-2.5 text-[11px] tracking-[0.1em] hover:bg-[#FAF8F5] hover:text-[#C9A97E] transition"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Sub-Nav Strip */}
      <div className="bg-white border-b border-[#EAE6DF] overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-center gap-4 sm:gap-6 text-[10px] sm:text-[11px] tracking-[0.16em] uppercase whitespace-nowrap text-[#444]">
          <Link href="/sale" className="text-[#D32F2F] font-semibold hover:underline">SALE</Link>
          <span className="text-[#EAE6DF]">|</span>
          <Link href="/category/lips" className="hover:text-black">LIPS</Link>
          <span className="text-[#EAE6DF]">|</span>
          <Link href="/category/eyes" className="hover:text-black">EYES</Link>
          <span className="text-[#EAE6DF]">|</span>
          <Link href="/category/skincare" className="hover:text-black">SKIN</Link>
          <span className="text-[#EAE6DF]">|</span>
          <Link href="/category/face" className="hover:text-black">FACE</Link>
          <span className="text-[#EAE6DF]">|</span>
          <Link href="/category/nails" className="hover:text-black">NAILS</Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-72 max-w-[85vw] bg-white h-full overflow-y-auto p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-[#EAE6DF] pb-4">
              <span className="font-serif text-xl font-bold tracking-[0.22em]">KELBARA</span>
              <button onClick={() => setMobileMenuOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="flex flex-col gap-3 text-xs font-semibold tracking-[0.14em] uppercase">
              <Link href="/shop" onClick={() => setMobileMenuOpen(false)}>Shop All (300)</Link>
              <Link href="/category/makeup" onClick={() => setMobileMenuOpen(false)}>Makeup</Link>
              <Link href="/category/skincare" onClick={() => setMobileMenuOpen(false)}>Skincare</Link>
              <Link href="/category/lips" onClick={() => setMobileMenuOpen(false)}>Lips</Link>
              <Link href="/category/eyes" onClick={() => setMobileMenuOpen(false)}>Eyes</Link>
              <Link href="/category/face" onClick={() => setMobileMenuOpen(false)}>Face</Link>
              <Link href="/category/nails" onClick={() => setMobileMenuOpen(false)}>Nails</Link>
              <Link href="/sale" className="text-[#D32F2F]" onClick={() => setMobileMenuOpen(false)}>Sale & Offers</Link>
              <hr className="border-[#EAE6DF]" />
              <Link href="/try-before-you-buy" onClick={() => setMobileMenuOpen(false)}>Try Before You Buy</Link>
              <Link href="/trends" onClick={() => setMobileMenuOpen(false)}>Trends & FAQ</Link>
              <Link href="/track-order" onClick={() => setMobileMenuOpen(false)}>Track Order</Link>
              <Link href="/account" onClick={() => setMobileMenuOpen(false)}>My Account</Link>
              <Link href="/wishlist" onClick={() => setMobileMenuOpen(false)}>Wishlist</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
