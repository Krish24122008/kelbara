"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Address, AppliedCoupon, CartItem, Order, Product, Shade, Toast } from "@/types";

interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  addresses: Address[];
  selectedAddressId: string | null;
  deliverySpeed: "standard" | "express";
  coupon: string | null;
  appliedCoupon: AppliedCoupon | null;
  orderSource: string;
  giftWrap: boolean;
  user: { name: string; email: string; mobile: string; points: number } | null;

  // UI state
  cartOpen: boolean;
  searchOpen: boolean;
  accountOpen: boolean;
  mobileMenuOpen: boolean;
  announcementVisible: boolean;
  quickViewProduct: Product | null;
  toasts: Toast[];

  // Actions
  addToCart: (product: Product, shade?: Shade, qty?: number) => void;
  updateQty: (productId: string, shadeName: string, delta: number) => void;
  removeFromCart: (productId: string, shadeName: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  setCoupon: (code: string | null) => void;
  setAppliedCoupon: (c: AppliedCoupon | null) => void;
  setOrderSource: (src: string) => void;
  setGiftWrap: (val: boolean) => void;
  setDeliverySpeed: (val: "standard" | "express") => void;
  addAddress: (addr: Address) => void;
  selectAddress: (id: string) => void;
  placeOrder: (order: Order) => void;
  login: (name: string, email: string, mobile: string) => void;
  logout: () => void;

  setCartOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  setAccountOpen: (v: boolean) => void;
  setMobileMenuOpen: (v: boolean) => void;
  dismissAnnouncement: () => void;
  setQuickViewProduct: (p: Product | null) => void;
  pushToast: (message: string, type?: Toast["type"]) => void;
  removeToast: (id: string) => void;
}

const DEFAULT_ORDER: Order = {
  id: "KLB-2026-1042",
  createdAt: "2026-12-18T11:30:00.000Z",
  items: [
    {
      productId: "klb-001",
      slug: "kelbara-9-to-5-hya-skin-tint-001",
      name: "Kelbara 9 to 5 Hya Skin Tint",
      price: 284,
      mrp: 299,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600",
      shade: { name: "C100-Cool Ivory", hex: "#E8CBB8", stock: 42 },
      quantity: 2,
    },
  ],
  address: {
    id: "addr-1",
    name: "Ananya Sharma",
    mobile: "9876543210",
    pincode: "800001",
    city: "Patna",
    state: "Bihar",
    line1: "14, Boring Road, Near SK Puri Park",
    type: "Home",
  },
  deliverySpeed: "standard",
  paymentMode: "prepaid",
  paymentMethod: "UPI (GPay)",
  couponCode: null,
  influencerName: "Direct",
  orderSource: "Direct",
  orderType: "STANDARD",
  subtotal: 568,
  discount: 0,
  prepaidDiscount: 28,
  shippingFee: 79,
  codFee: 0,
  giftWrap: false,
  total: 619,
  status: "Out for Delivery",
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      orders: [DEFAULT_ORDER],
      addresses: [DEFAULT_ORDER.address],
      selectedAddressId: "addr-1",
      deliverySpeed: "standard",
      coupon: null,
      appliedCoupon: null,
      orderSource: "Direct",
      giftWrap: false,
      user: { name: "Ananya Sharma", email: "ananya@kelbara.in", mobile: "9876543210", points: 1240 },

      cartOpen: false,
      searchOpen: false,
      accountOpen: false,
      mobileMenuOpen: false,
      announcementVisible: true,
      quickViewProduct: null,
      toasts: [],

      addToCart: (product, shade, qty = 1) => {
        const chosen = shade || product.shades[0];
        set((state) => {
          const idx = state.cart.findIndex(
            (i) => i.productId === product.id && i.shade.name === chosen.name
          );
          if (idx > -1) {
            const next = [...state.cart];
            next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
            return { cart: next };
          }
          return {
            cart: [
              ...state.cart,
              {
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                mrp: product.mrp,
                image: product.images[0],
                shade: chosen,
                quantity: qty,
              },
            ],
          };
        });
        get().pushToast(`Added ${product.name} (${chosen.name}) to bag`, "success");
      },

      updateQty: (productId, shadeName, delta) =>
        set((state) => ({
          cart: state.cart
            .map((i) =>
              i.productId === productId && i.shade.name === shadeName
                ? { ...i, quantity: i.quantity + delta }
                : i
            )
            .filter((i) => i.quantity > 0),
        })),

      removeFromCart: (productId, shadeName) =>
        set((state) => ({
          cart: state.cart.filter(
            (i) => !(i.productId === productId && i.shade.name === shadeName)
          ),
        })),

      clearCart: () => set({ cart: [], coupon: null, appliedCoupon: null, giftWrap: false }),

      toggleWishlist: (productId) => {
        const exists = get().wishlist.includes(productId);
        set((state) => ({
          wishlist: exists
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        }));
        get().pushToast(exists ? "Removed from wishlist" : "Saved to wishlist", "info");
      },

      setCoupon: (coupon) => set({ coupon }),
      setAppliedCoupon: (appliedCoupon) =>
        set({ appliedCoupon, coupon: appliedCoupon ? appliedCoupon.code : null }),
      setOrderSource: (orderSource) => set({ orderSource }),
      setGiftWrap: (giftWrap) => set({ giftWrap }),
      setDeliverySpeed: (deliverySpeed) => set({ deliverySpeed }),
      addAddress: (addr) =>
        set((state) => ({
          addresses: [...state.addresses, addr],
          selectedAddressId: addr.id,
        })),
      selectAddress: (id) => set({ selectedAddressId: id }),

      placeOrder: (order) => {
        set((state) => {
          const nextOrders = [order, ...state.orders];
          try {
            localStorage.setItem("kelbara_orders", JSON.stringify(nextOrders));
          } catch {}
          return {
            orders: nextOrders,
            cart: [],
            coupon: null,
            appliedCoupon: null,
            giftWrap: false,
            user: state.user
              ? { ...state.user, points: state.user.points + Math.round(order.total) }
              : null,
          };
        });
      },

      login: (name, email, mobile) => {
        set({ user: { name, email, mobile, points: 500 }, accountOpen: false });
        get().pushToast(`Welcome back, ${name}`, "success");
      },

      logout: () => {
        set({ user: null });
        get().pushToast("Signed out of Kelbara account", "info");
      },

      setCartOpen: (cartOpen) => set({ cartOpen }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      setAccountOpen: (accountOpen) => set({ accountOpen }),
      setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
      dismissAnnouncement: () => set({ announcementVisible: false }),
      setQuickViewProduct: (quickViewProduct) => set({ quickViewProduct }),

      pushToast: (message, type = "info") => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
        setTimeout(() => get().removeToast(id), 2800);
      },

      removeToast: (id) =>
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
    }),
    {
      name: "kelbara-store-v1",
      partialize: (s) => ({
        cart: s.cart,
        wishlist: s.wishlist,
        orders: s.orders,
        addresses: s.addresses,
        selectedAddressId: s.selectedAddressId,
        user: s.user,
        coupon: s.coupon,
        appliedCoupon: s.appliedCoupon,
        orderSource: s.orderSource,
      }),
    }
  )
);
