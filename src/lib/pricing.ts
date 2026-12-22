import { CartItem } from "@/types";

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
}

export function calculateTotals(
  items: CartItem[],
  opts: {
    coupon?: string | null;
    paymentMode?: "prepaid" | "cod";
    deliverySpeed?: "standard" | "express";
    giftWrap?: boolean;
  } = {}
): PricingSummary {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const mrpTotal = items.reduce((sum, i) => sum + i.mrp * i.quantity, 0);
  const productSavings = Math.max(0, mrpTotal - subtotal);

  // Automatic 10% off above ₹899
  const autoDiscount = subtotal >= 899 ? Math.round(subtotal * 0.1) : 0;

  let couponDiscount = 0;
  const code = (opts.coupon || "").trim().toUpperCase();
  if (code === "KELBARA5") couponDiscount = Math.round(subtotal * 0.05);
  else if (code === "KELBARA10") couponDiscount = Math.round(subtotal * 0.1);
  else if (code === "FIRST100" && subtotal >= 499) couponDiscount = 100;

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
  };
}
