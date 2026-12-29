"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { formatPrice } from "@freshbite/shared";
import { cartSummary, findDish, useStore } from "@/features/store";
import { restaurants } from "@/lib/data";
import { QtyControl } from "./DishCard";

/** Native modal dialog: traps focus, closes on Escape and returns focus to the opener. */
function Modal({ open, onClose, label, className, children }: {
  open: boolean; onClose: () => void; label: string; className: string; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={className}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {open && children}
    </dialog>
  );
}

function CartContents() {
  const cart = useStore((s) => s.cart);
  const couponCode = useStore((s) => s.couponCode);
  const applyCoupon = useStore((s) => s.applyCoupon);
  const s = cartSummary(cart, couponCode);

  if (s.lines.length === 0) return <p className="mt-6 text-muted">Your cart is empty. Add a dish to get started.</p>;

  return (
    <>
      <p className="mt-1 text-sm text-muted">From {s.restaurant?.name}</p>
      <ul className="mt-4 divide-y divide-line">
        {s.lines.map(({ dish, qty }) => (
          <li key={dish.slug} className="flex items-center gap-3 py-4">
            <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
              <Image src={dish.image} alt="" fill sizes="64px" className="object-cover" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium leading-snug">{dish.name}</span>
              <span className="text-sm text-muted">{formatPrice(dish.price * qty)}</span>
            </span>
            <QtyControl slug={dish.slug} name={dish.name} qty={qty} />
          </li>
        ))}
      </ul>
      {s.coupon && (
        <div className="flex items-start justify-between gap-3 rounded-2xl bg-sand p-4 text-sm">
          <p>
            <strong>{s.coupon.code}</strong>{" "}
            {s.eligible ? "applied." : `needs ${formatPrice(s.coupon.minOrder - s.subtotal)} more.`}
          </p>
          <button className="font-semibold underline" onClick={() => applyCoupon(null)}>Remove</button>
        </div>
      )}
      <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(s.subtotal)}</dd></div>
        <div className="flex justify-between"><dt>Delivery</dt><dd>{formatPrice(s.deliveryFee)}</dd></div>
        {s.discount > 0 && <div className="flex justify-between"><dt>Discount</dt><dd>−{formatPrice(s.discount)}</dd></div>}
        <div className="flex justify-between pt-2 text-lg font-bold"><dt>Total</dt><dd>{formatPrice(s.total)}</dd></div>
      </dl>
      <p className="mt-4 text-sm text-muted">Preview build: checkout is not available yet.</p>
    </>
  );
}

function WishlistContents() {
  const wishlist = useStore((s) => s.wishlist);
  const add = useStore((s) => s.add);
  const toggleWish = useStore((s) => s.toggleWish);
  const cart = useStore((s) => s.cart);
  const saved = wishlist.flatMap((slug) => findDish(slug) ?? []);

  if (saved.length === 0) return <p className="mt-6 text-muted">Nothing saved yet. Tap the heart on a dish.</p>;

  return (
    <ul className="mt-4 divide-y divide-line">
      {saved.map((dish) => (
        <li key={dish.slug} className="flex items-center gap-3 py-4">
          <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
            <Image src={dish.image} alt="" fill sizes="64px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-medium leading-snug">{dish.name}</span>
            <span className="text-sm text-muted">{formatPrice(dish.price)}</span>
            <button className="ml-3 text-sm underline" onClick={() => toggleWish(dish.slug)} aria-label={`Remove ${dish.name} from wishlist`}>Remove</button>
          </span>
          {cart[dish.slug] ? (
            <QtyControl slug={dish.slug} name={dish.name} qty={cart[dish.slug]} />
          ) : (
            <button className="rounded-full bg-primary px-4 py-2 text-sm font-semibold" onClick={() => add(dish)} aria-label={`Add ${dish.name} to cart`}>Add</button>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Overlays() {
  const drawer = useStore((s) => s.drawer);
  const pending = useStore((s) => s.pending);
  const openDrawer = useStore((s) => s.openDrawer);
  const replaceCart = useStore((s) => s.replaceCart);
  const cancelReplace = useStore((s) => s.cancelReplace);
  const title = drawer === "wishlist" ? "Wishlist" : "Your cart";

  return (
    <>
      <Modal
        open={drawer !== null}
        onClose={() => openDrawer(null)}
        label={title}
        className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md bg-cream text-ink"
      >
        <motion.div className="min-h-full p-6" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">{title}</h2>
            <button className="grid size-11 place-items-center rounded-full hover:bg-sand" onClick={() => openDrawer(null)} aria-label="Close">
              <X size={20} />
            </button>
          </div>
          {drawer === "wishlist" ? <WishlistContents /> : <CartContents />}
        </motion.div>
      </Modal>

      {/* Rendered after the drawer so it stacks above it */}
      <Modal open={pending !== null} onClose={cancelReplace} label="Start a new cart?" className="m-auto w-[min(24rem,calc(100%-2rem))] rounded-3xl bg-cream text-ink">
        <div className="p-6">
          <h2 className="text-xl font-bold">Start a new cart?</h2>
          <p className="mt-2 text-muted">
            Your cart has dishes from another kitchen. Adding {pending?.name} from{" "}
            {restaurants.find((r) => r.slug === pending?.restaurant)?.name} will clear it.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button className="rounded-full border border-ink px-5 py-2 font-semibold" onClick={cancelReplace}>Keep my cart</button>
            <button className="rounded-full bg-primary px-5 py-2 font-semibold" onClick={replaceCart}>Start new</button>
          </div>
        </div>
      </Modal>
    </>
  );
}
