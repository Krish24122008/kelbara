import { NextResponse } from "next/server";
import { AppliedCoupon } from "@/types";

const FALLBACK_COUPONS: Record<string, AppliedCoupon> = {
  VANSHIKA100: { code: "VANSHIKA100", type: "percent", value: 100, minOrder: 0, influencer: "Vanshika", maxUses: 1, usedCount: 0 },
  VANSHIKA10: { code: "VANSHIKA10", type: "percent", value: 10, minOrder: 299, influencer: "Vanshika", maxUses: 999, usedCount: 0 },
  KELBARA5: { code: "KELBARA5", type: "percent", value: 5, minOrder: 0, influencer: "Store Offer" },
  KELBARA10: { code: "KELBARA10", type: "percent", value: 10, minOrder: 899, influencer: "Store Offer" },
  FIRST100: { code: "FIRST100", type: "flat", value: 100, minOrder: 499, influencer: "Welcome Offer" },
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const code = String(body.code || "").trim().toUpperCase();
    const subtotal = Number(body.subtotal || 0);

    if (!code) {
      return NextResponse.json({ valid: false, message: "Please enter a coupon code." }, { status: 400 });
    }

    const webhook = process.env.GOOGLE_SHEET_WEBHOOK_URL;

    // 1. Live Google Sheet validation if configured
    if (webhook) {
      const url = `${webhook}?action=validate&code=${encodeURIComponent(code)}`;
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (!data.valid) {
          return NextResponse.json({ valid: false, message: data.message || "Invalid or expired coupon." });
        }
        const coupon = data.coupon as AppliedCoupon;
        if (subtotal > 0 && subtotal < (coupon.minOrder || 0)) {
          return NextResponse.json({
            valid: false,
            message: `Minimum order of ₹${coupon.minOrder} required for ${coupon.code}.`,
          });
        }
        return NextResponse.json({ valid: true, coupon, source: "google_sheet" });
      }
    }

    // 2. Fallback built-in coupons
    const fallback = FALLBACK_COUPONS[code];
    if (!fallback) {
      return NextResponse.json({ valid: false, message: "Invalid coupon code." });
    }
    if (subtotal > 0 && subtotal < fallback.minOrder) {
      return NextResponse.json({
        valid: false,
        message: `Minimum order of ₹${fallback.minOrder} required for ${fallback.code}.`,
      });
    }
    return NextResponse.json({ valid: true, coupon: fallback, source: "fallback" });
  } catch (err) {
    console.error("Coupon validation error:", err);
    return NextResponse.json({ valid: false, message: "Unable to validate coupon right now." }, { status: 500 });
  }
}
