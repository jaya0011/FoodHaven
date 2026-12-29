"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { coupons, priceCart, type Dish } from "@freshbite/shared";
import { dishes, restaurants } from "@/lib/data";

export const MAX_QTY = 20;

interface State {
  cart: Record<string, number>;
  wishlist: string[];
  couponCode: string | null;
  // Not persisted
  drawer: "cart" | "wishlist" | null;
  pending: Dish | null;
  query: string;
  category: string | null;
  restaurant: string | null;

  add: (dish: Dish) => void;
  replaceCart: () => void;
  cancelReplace: () => void;
  setQty: (slug: string, qty: number) => void;
  toggleWish: (slug: string) => void;
  applyCoupon: (code: string | null) => void;
  openDrawer: (drawer: State["drawer"]) => void;
  setFilters: (filters: Partial<Pick<State, "query" | "category" | "restaurant">>) => void;
}

export const findDish = (slug: string) => dishes.find((d) => d.slug === slug);

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      cart: {},
      wishlist: [],
      couponCode: null,
      drawer: null,
      pending: null,
      query: "",
      category: null,
      restaurant: null,

      add: (dish) => {
        const { cart } = get();
        // One restaurant per cart
        if (Object.keys(cart).some((slug) => findDish(slug)?.restaurant !== dish.restaurant)) {
          set({ pending: dish });
          return;
        }
        set({ cart: { ...cart, [dish.slug]: Math.min((cart[dish.slug] ?? 0) + 1, MAX_QTY) } });
      },
      replaceCart: () => {
        const { pending } = get();
        if (pending) set({ cart: { [pending.slug]: 1 }, pending: null });
      },
      cancelReplace: () => set({ pending: null }),
      setQty: (slug, qty) => {
        const cart = { ...get().cart };
        if (qty <= 0) delete cart[slug];
        else cart[slug] = Math.min(qty, MAX_QTY);
        set({ cart });
      },
      toggleWish: (slug) => {
        const { wishlist } = get();
        set({ wishlist: wishlist.includes(slug) ? wishlist.filter((s) => s !== slug) : [...wishlist, slug] });
      },
      applyCoupon: (couponCode) => set({ couponCode }),
      openDrawer: (drawer) => set({ drawer }),
      setFilters: (filters) => set(filters),
    }),
    {
      name: "freshbite",
      partialize: ({ cart, wishlist, couponCode }) => ({ cart, wishlist, couponCode }),
      // Rehydrated after mount so server and client markup match
      skipHydration: true,
    },
  ),
);

export function cartSummary(cart: State["cart"], couponCode: string | null) {
  const lines = Object.entries(cart).flatMap(([slug, qty]) => {
    const dish = findDish(slug);
    return dish ? [{ dish, qty }] : [];
  });
  const subtotal = lines.reduce((sum, line) => sum + line.dish.price * line.qty, 0);
  const restaurant = restaurants.find((r) => r.slug === lines[0]?.dish.restaurant);
  const coupon = coupons.find((c) => c.code === couponCode);
  return {
    lines,
    restaurant,
    coupon,
    count: lines.reduce((sum, line) => sum + line.qty, 0),
    ...priceCart(subtotal, restaurant?.deliveryFee ?? 0, coupon),
  };
}
