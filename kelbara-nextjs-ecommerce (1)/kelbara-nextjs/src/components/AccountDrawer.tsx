"use client";
import Link from "next/link";
import { useState } from "react";
import { X, Award, Package, LogOut } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function AccountDrawer() {
  const { accountOpen, setAccountOpen, user, login, logout, orders } = useStore();
  const [name, setName] = useState("Ananya Sharma");
  const [email, setEmail] = useState("ananya@kelbara.in");
  const [mobile, setMobile] = useState("9876543210");

  if (!accountOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/60" onClick={() => setAccountOpen(false)} />
      <aside className="relative w-full max-w-sm bg-white h-full p-6 flex flex-col justify-between shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-[#EAE6DF] pb-4 mb-6">
            <h2 className="font-serif text-lg uppercase tracking-[0.14em]">
              {user ? "My Kelbara" : "Sign In"}
            </h2>
            <button onClick={() => setAccountOpen(false)}><X className="w-5 h-5" /></button>
          </div>
          {user ? (
            <div className="space-y-5">
              <div className="bg-[#FAF8F5] border border-[#EAE6DF] p-4">
                <p className="font-semibold text-sm">{user.name}</p>
                <p className="text-xs text-[#6B6B6B]">{user.email}</p>
                <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#C9A97E]">
                  <Award className="w-4 h-4" />
                  <span>{user.points} Kelbara Beauty Points</span>
                </div>
              </div>
              <div className="space-y-2 text-xs font-medium uppercase tracking-[0.12em]">
                <Link href="/account" onClick={() => setAccountOpen(false)} className="block py-2.5 border-b border-[#EAE6DF] hover:text-[#C9A97E]">
                  Profile &amp; Order History ({orders.length})
                </Link>
                <Link href="/track-order" onClick={() => setAccountOpen(false)} className="flex items-center gap-2 py-2.5 border-b border-[#EAE6DF] hover:text-[#C9A97E]">
                  <Package className="w-3.5 h-3.5" /> Track Order
                </Link>
                <Link href="/wishlist" onClick={() => setAccountOpen(false)} className="block py-2.5 border-b border-[#EAE6DF] hover:text-[#C9A97E]">
                  Saved Wishlist
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                login(name, email, mobile);
              }}
              className="space-y-4"
            >
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full border border-[#EAE6DF] px-3 py-2.5 text-sm" required />
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" className="w-full border border-[#EAE6DF] px-3 py-2.5 text-sm" required />
              <input value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="Mobile Number" className="w-full border border-[#EAE6DF] px-3 py-2.5 text-sm" required />
              <button className="w-full bg-black text-white py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#C9A97E] hover:text-black transition">
                Sign In / Continue
              </button>
            </form>
          )}
        </div>
        {user && (
          <button
            onClick={logout}
            className="flex items-center justify-center gap-2 border border-black py-2.5 text-xs uppercase tracking-[0.14em] hover:bg-black hover:text-white transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        )}
      </aside>
    </div>
  );
}
