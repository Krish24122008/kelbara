import { AppliedCoupon, CartItem } from "@/types";

export interface PricingSummary {
  subtotal: number;
  mrpTotal: number;
  productSavings: number;
  autoDiscount: number;
  couponDiscount: number;
  prepaidDiscount: number;
  shippingFee: number;
  codFee: number;
  giftWrapFee: number;
  total: number;
  isFreePrOrder: boolean;
}

export function calculateTotals(
  items: CartItem[],
  opts: {
    coupon?: string | null;
    appliedCoupon?: AppliedCoupon | null;
    paymentMode?: "prepaid" | "cod" | "free_pr";
    deliverySpeed?: "standard" | "express";
    giftWrap?: boolean;
  } = {}
): PricingSummary {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const mrpTotal = items.reduce((sum, i) => sum + i.mrp * i.quantity, 0);
  const productSavings = Math.max(0, mrpTotal - subtotal);

  // Check dynamic coupon first, else fallback to code string
  let couponDiscount = 0;
  let isFreePrOrder = false;

  if (opts.appliedCoupon && subtotal >= (opts.appliedCoupon.minOrder || 0)) {
    if (opts.appliedCoupon.type === "percent") {
      if (opts.appliedCoupon.value >= 100 && subtotal > 0) {
        couponDiscount = subtotal;
        isFreePrOrder = true;
      } else {
        couponDiscount = Math.round(subtotal * (opts.appliedCoupon.value / 100));
      }
    } else {
      couponDiscount = Math.min(subtotal, Math.round(opts.appliedCoupon.value));
      if (couponDiscount >= subtotal && subtotal > 0) isFreePrOrder = true;
    }
  } else {
    const code = (opts.coupon || "").trim().toUpperCase();
    if (code === "KELBARA5") couponDiscount = Math.round(subtotal * 0.05);
    else if (code === "KELBARA10") couponDiscount = Math.round(subtotal * 0.1);
    else if (code === "FIRST100" && subtotal >= 499) couponDiscount = Math.min(subtotal, 100);
    else if (code === "VANSHIKA100" && subtotal > 0) {
      couponDiscount = subtotal;
      isFreePrOrder = true;
    } else if (code === "VANSHIKA10" && subtotal >= 299) {
      couponDiscount = Math.round(subtotal * 0.1);
    }
  }

  // Free PR / 100% OFF order waives shipping, COD, and gift wrap fees -> ₹0 total
  if (isFreePrOrder) {
    return {
      subtotal,
      mrpTotal,
      productSavings,
      autoDiscount: 0,
      couponDiscount: subtotal,
      prepaidDiscount: 0,
      shippingFee: 0,
      codFee: 0,
      giftWrapFee: 0,
      total: 0,
      isFreePrOrder: true,
    };
  }

  // Automatic 10% off above ₹899
  const autoDiscount = subtotal >= 899 ? Math.round(subtotal * 0.1) : 0;
  const afterDiscounts = Math.max(0, subtotal - autoDiscount - couponDiscount);
  const prepaidDiscount = opts.paymentMode === "prepaid" ? Math.round(afterDiscounts * 0.05) : 0;

  const baseShipping = subtotal >= 599 || subtotal === 0 ? 0 : 79;
  const shippingFee = opts.deliverySpeed === "express" ? 99 : baseShipping;
  const codFee = opts.paymentMode === "cod" && subtotal > 0 ? 49 : 0;
  const giftWrapFee = opts.giftWrap && subtotal > 0 ? 49 : 0;

  const total = Math.max(0, afterDiscounts - prepaidDiscount + shippingFee + codFee + giftWrapFee);

  return {
    subtotal,
    mrpTotal,
    productSavings,
    autoDiscount,
    couponDiscount,
    prepaidDiscount,
    shippingFee,
    codFee,
    giftWrapFee,
    total,
    isFreePrOrder: false,
  };
}
