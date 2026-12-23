export interface Shade {
  name: string;
  hex: string;
  stock: number;
}

export type Category =
  | "Makeup"
  | "Skincare"
  | "Lips"
  | "Eyes"
  | "Face"
  | "Nails"
  | "Body & Hair";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  subCategory: string;
  range: string;
  price: number;
  mrp: number;
  discount: number;
  rating: number;
  reviewsCount: number;
  description: string;
  ingredients: string[];
  howToUse: string;
  shades: Shade[];
  images: string[];
  badges: string[];
  stock: number;
  isNew: boolean;
  isBestseller: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  mrp: number;
  image: string;
  shade: Shade;
  quantity: number;
}

export interface Address {
  id: string;
  name: string;
  mobile: string;
  pincode: string;
  city: string;
  state: string;
  line1: string;
  type: "Home" | "Work";
}

export interface AppliedCoupon {
  code: string;
  type: "percent" | "flat";
  value: number;
  minOrder: number;
  influencer: string;
  maxUses?: number;
  usedCount?: number;
}

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  address: Address;
  customerEmail?: string;
  deliverySpeed: "standard" | "express";
  paymentMode: "prepaid" | "cod" | "free_pr";
  paymentMethod: string;
  couponCode: string | null;
  influencerName?: string;
  orderSource?: string;
  orderType?: "STANDARD" | "FREE PR GIFT";
  subtotal: number;
  discount: number;
  prepaidDiscount: number;
  shippingFee: number;
  codFee: number;
  giftWrap: boolean;
  total: number;
  status: "Order Placed" | "Packed" | "Shipped" | "Out for Delivery" | "Delivered";
}

export interface Toast {
  id: string;
  message: string;
  type: "success" | "info" | "error";
}
