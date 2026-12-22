"use client";
import { X } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function AnnouncementBar() {
  const { announcementVisible, dismissAnnouncement } = useStore();
  if (!announcementVisible) return null;

  return (
    <div className="bg-[#C9A97E] text-[#111111] relative">
      <div className="max-w-7xl mx-auto px-8 py-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-1 text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase">
        <span>FREE SHIPPING ON ORDERS ABOVE ₹599</span>
        <span className="hidden md:inline opacity-40">•</span>
        <span>FLAT 5% OFF ON PREPAID ORDERS</span>
        <span className="hidden md:inline opacity-40">•</span>
        <span>GET FLAT 10% OFF ON ORDERS ABOVE ₹899</span>
      </div>
      <button
        onClick={dismissAnnouncement}
        aria-label="Dismiss announcement bar"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:opacity-60 transition"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
