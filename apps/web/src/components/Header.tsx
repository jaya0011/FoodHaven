"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll } from "framer-motion";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import { formatPrice } from "@freshbite/shared";
import { cartSummary, useStore } from "@/features/store";

const links = [
  { id: "dishes", label: "Dishes" },
  { id: "restaurants", label: "Restaurants" },
  { id: "offers", label: "Offers" },
  { id: "how", label: "How it works" },
];

/** Whether the page has left the top, and which linked section is being read. */
function useScrollState() {
  const [state, setState] = useState<{ scrolled: boolean; active: string | null }>({ scrolled: false, active: null });

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      const active = links.find(({ id }) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top <= line && box.bottom > line;
      })?.id ?? null;
      const scrolled = window.scrollY > 24;
      setState((s) => (s.scrolled === scrolled && s.active === active ? s : { scrolled, active }));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return state;
}

export function Header() {
  const [menu, setMenu] = useState(false);
  const { scrolled, active } = useScrollState();
  const cart = useStore((s) => s.cart);
  const couponCode = useStore((s) => s.couponCode);
  const wishCount = useStore((s) => s.wishlist.length);
  const openDrawer = useStore((s) => s.openDrawer);
  const { count, total } = cartSummary(cart, couponCode);
  const { scrollYProgress } = useScroll();

  const solid = scrolled || menu;
  const icon = `relative grid size-11 place-items-center rounded-full transition-colors ${solid ? "hover:bg-sand" : "hover:bg-cream/10 focus-visible:outline-cream"}`;

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors duration-300 ${
        solid ? "border-line bg-cream/95 text-ink shadow-sm backdrop-blur" : "border-transparent text-cream"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight">
          <motion.span aria-hidden whileHover={{ rotate: -12, scale: 1.1 }} className="grid size-9 place-items-center rounded-xl bg-primary text-xl text-ink">F</motion.span>
          <span>Fresh<span className="text-primary">Bite</span></span>
        </Link>

        <nav aria-label="Main" className={`hidden rounded-full p-1 text-sm font-medium md:flex ${solid ? "bg-sand" : "bg-cream/10"}`}>
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "true" : undefined}
              className={`rounded-full px-4 py-2 transition-colors duration-300 ${active === l.id ? "bg-primary text-ink" : "opacity-80 hover:opacity-100"}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button className={icon} onClick={() => openDrawer("wishlist")} aria-label={`Wishlist, ${wishCount} items`}>
            <Heart size={20} />
            {wishCount > 0 && (
              <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-bold text-ink">
                {wishCount}
              </span>
            )}
          </button>
          <button
            className="flex h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-bold text-ink hover:bg-primary-hover"
            onClick={() => openDrawer("cart")}
            aria-label={`Cart, ${count} items`}
          >
            {/* keyed on the count so the bag hops whenever it changes */}
            <motion.span key={count} initial={count ? { scale: 1.6, rotate: -20 } : false} animate={{ scale: 1, rotate: 0 }}>
              <ShoppingBag size={18} />
            </motion.span>
            <span className={count > 0 ? "" : "hidden sm:inline"}>{count > 0 ? count : "Cart"}</span>
            {count > 0 && <span className="hidden border-l border-ink/30 pl-2 sm:inline">{formatPrice(total)}</span>}
          </button>
          <button className={`${icon} md:hidden`} onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-nav" aria-label="Menu">
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menu && (
        <motion.nav id="mobile-nav" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="border-t border-line px-4 py-2 md:hidden">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setMenu(false)} className="block py-3 font-medium">{l.label}</a>
          ))}
        </motion.nav>
      )}
      {scrolled && <motion.div aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary" style={{ scaleX: scrollYProgress }} />}
    </header>
  );
}
