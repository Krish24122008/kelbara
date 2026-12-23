"use client";
import { useState } from "react";
import { PackageCheck } from "lucide-react";
import { useStore } from "@/store/useStore";

const STEPS = ["Order Placed", "Packed", "Shipped", "Out for Delivery", "Delivered"];

export default function TrackOrderPage() {
  const { orders } = useStore();
  const [query, setQuery] = useState(orders[0]?.id || "KLB-2026-1042");
  const found = orders.find((o) => o.id.toLowerCase() === query.trim().toLowerCase() || o.address.mobile === query.trim());

  const activeIdx = found ? STEPS.indexOf(found.status) : -1;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="font-serif text-3xl uppercase tracking-[0.14em]">Track Your Order</h1>
        <p className="text-xs text-[#6B6B6B]">Enter Order ID (e.g. {orders[0]?.id}) or registered mobile number</p>
      </div>
      <div className="flex gap-2 max-w-lg mx-auto">
        <input value={query} onChange={(e) => setQuery(e.target.value)} className="border border-[#EAE6DF] px-4 py-2.5 text-sm flex-1 outline-none" />
        <button className="bg-black text-white px-6 text-xs uppercase tracking-[0.14em]">Track</button>
      </div>
      {found ? (
        <div className="border border-[#EAE6DF] p-6 space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-[#EAE6DF] pb-4">
            <div className="flex items-center gap-2"><PackageCheck className="w-5 h-5 text-[#C9A97E]" /><span className="font-bold text-sm">{found.id}</span></div>
            <span className="bg-[#2E7D32] text-white text-[10px] font-bold uppercase px-2.5 py-1">{found.status}</span>
          </div>
          <div className="grid grid-cols-5 gap-2 text-center text-[10px] sm:text-xs">
            {STEPS.map((s, i) => (
              <div key={s} className={`pt-2 border-t-4 ${i <= activeIdx ? "border-[#C9A97E] text-black font-semibold" : "border-[#EAE6DF] text-[#999]"}`}>
                {s}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-center text-sm text-[#6B6B6B]">No matching order found.</p>
      )}
    </div>
  );
}
