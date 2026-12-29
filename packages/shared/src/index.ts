export interface Category {
  slug: string;
  name: string;
  image: string;
}

export interface Restaurant {
  slug: string;
  name: string;
  cuisines: string[];
  image: string;
  rating: number;
  deliveryMinutes: number;
  /** paise */
  deliveryFee: number;
}

export interface Dish {
  slug: string;
  name: string;
  description: string;
  restaurant: string;
  category: string;
  /** paise */
  price: number;
  image: string;
  isVeg: boolean;
  rating: number;
}

export interface Coupon {
  code: string;
  title: string;
  detail: string;
  /** paise */
  minOrder: number;
  type: "percent" | "flat" | "delivery";
  value: number;
  /** paise, percent coupons only */
  maxDiscount?: number;
}

export const coupons: Coupon[] = [
  { code: "FRESH50", title: "50% off", detail: "Up to ₹100 on orders above ₹299", minOrder: 29900, type: "percent", value: 50, maxDiscount: 10000 },
  { code: "FEAST150", title: "₹150 off", detail: "On orders above ₹699", minOrder: 69900, type: "flat", value: 15000 },
  { code: "FREEDEL", title: "Free delivery", detail: "On orders above ₹199", minOrder: 19900, type: "delivery", value: 0 },
];

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function formatPrice(paise: number): string {
  return rupees.format(paise / 100);
}

export function priceCart(subtotal: number, deliveryFee: number, coupon?: Coupon) {
  const eligible = coupon !== undefined && subtotal >= coupon.minOrder;
  let discount = 0;
  if (eligible) {
    if (coupon.type === "percent") {
      discount = Math.min(Math.round((subtotal * coupon.value) / 100), coupon.maxDiscount ?? subtotal);
    } else if (coupon.type === "flat") {
      discount = Math.min(coupon.value, subtotal);
    } else {
      discount = deliveryFee;
    }
  }
  return { subtotal, deliveryFee, discount, total: subtotal + deliveryFee - discount, eligible };
}
