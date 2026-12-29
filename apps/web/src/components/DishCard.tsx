"use client";

import Image from "next/image";
import { Heart, Minus, Plus, Star } from "lucide-react";
import { formatPrice, type Dish } from "@freshbite/shared";
import { useStore } from "@/features/store";
import { restaurants } from "@/lib/data";

export function VegMark({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      role="img"
      aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
      title={isVeg ? "Vegetarian" : "Non-vegetarian"}
      className={`inline-grid size-4 shrink-0 place-items-center rounded-sm border-2 ${isVeg ? "border-sage" : "border-red-700"}`}
    >
      <span className={`size-1.5 rounded-full ${isVeg ? "bg-sage" : "bg-red-700"}`} />
    </span>
  );
}

export function QtyControl({ slug, name, qty }: { slug: string; name: string; qty: number }) {
  const setQty = useStore((s) => s.setQty);
  return (
    <div className="flex items-center rounded-full border border-ink">
      <button className="grid size-9 place-items-center" onClick={() => setQty(slug, qty - 1)} aria-label={`Remove one ${name}`}>
        <Minus size={16} />
      </button>
      <span className="w-6 text-center text-sm font-bold" aria-live="polite">{qty}</span>
      <button className="grid size-9 place-items-center" onClick={() => setQty(slug, qty + 1)} aria-label={`Add one ${name}`}>
        <Plus size={16} />
      </button>
    </div>
  );
}

export function DishCard({ dish }: { dish: Dish }) {
  const qty = useStore((s) => s.cart[dish.slug] ?? 0);
  const wished = useStore((s) => s.wishlist.includes(dish.slug));
  const add = useStore((s) => s.add);
  const toggleWish = useStore((s) => s.toggleWish);
  const restaurant = restaurants.find((r) => r.slug === dish.restaurant);

  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line bg-white p-3 transition duration-300 hover:-translate-y-2 hover:border-primary">
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
        <Image src={dish.image} alt={dish.name} fill sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
        <button
          className="absolute right-2 top-2 grid size-10 place-items-center rounded-full bg-cream transition-transform hover:scale-110 active:scale-90"
          onClick={() => toggleWish(dish.slug)}
          aria-pressed={wished}
          aria-label={`Save ${dish.name} to wishlist`}
        >
          <Heart size={18} className={wished ? "fill-primary text-primary" : ""} />
        </button>
      </div>
      <div className="flex flex-1 flex-col px-1 pt-3">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-xs text-muted">{restaurant?.name}</span>
          <span className="flex items-center gap-1 text-xs font-semibold">
            <Star size={12} className="fill-primary text-primary" aria-hidden />{dish.rating}
          </span>
        </div>
        <h3 className="mt-1 flex items-center gap-2 font-semibold leading-snug">
          <VegMark isVeg={dish.isVeg} />{dish.name}
        </h3>
        <p className="mt-1 text-sm text-muted">{dish.description}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-display text-lg font-bold">{formatPrice(dish.price)}</span>
          {qty > 0 ? (
            <QtyControl slug={dish.slug} name={dish.name} qty={qty} />
          ) : (
            <button className="rounded-full bg-primary px-5 py-2 text-sm font-semibold transition hover:bg-primary-hover active:scale-90" onClick={() => add(dish)} aria-label={`Add ${dish.name} to cart`}>
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
