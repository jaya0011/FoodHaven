"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import { cartSummary, useStore } from "@/features/store";

const links = [
  { href: "#dishes", label: "Dishes" },
  { href: "#restaurants", label: "Restaurants" },
  { href: "#offers", label: "Offers" },
  { href: "#how", label: "How it works" },
];

function Badge({ n }: { n: number }) {
  if (n === 0) return null;
  return (
    <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-bold">
      {n}
    </span>
  );
}

export function Header() {
  const [menu, setMenu] = useState(false);
  const cart = useStore((s) => s.cart);
  const wishCount = useStore((s) => s.wishlist.length);
  const openDrawer = useStore((s) => s.openDrawer);
  const count = cartSummary(cart, null).count;
  const icon = "relative grid size-11 place-items-center rounded-full hover:bg-sand";

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-display text-2xl font-extrabold tracking-tight">
          Fresh<span className="text-primary">Bite</span>
        </Link>
        <nav aria-label="Main" className="hidden gap-8 text-sm font-medium md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-muted hover:text-ink">{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button className={icon} onClick={() => openDrawer("wishlist")} aria-label={`Wishlist, ${wishCount} items`}>
            <Heart size={20} /><Badge n={wishCount} />
          </button>
          <button className={icon} onClick={() => openDrawer("cart")} aria-label={`Cart, ${count} items`}>
            <ShoppingBag size={20} /><Badge n={count} />
          </button>
          <button className={`${icon} md:hidden`} onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-nav" aria-label="Menu">
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menu && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line px-4 py-2 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenu(false)} className="block py-3 font-medium">{l.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
