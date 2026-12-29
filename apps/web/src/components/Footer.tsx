"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useStore } from "@/features/store";
import { categories, restaurants } from "@/lib/data";
import { Reveal } from "./Motion";

const links = [
  { href: "#dishes", label: "Dishes" },
  { href: "#restaurants", label: "Restaurants" },
  { href: "#offers", label: "Offers" },
  { href: "#how", label: "How it works" },
];

const item = "inline-block text-cream/70 transition hover:translate-x-1 hover:text-primary focus-visible:outline-cream";

export function Footer() {
  const setFilters = useStore((s) => s.setFilters);
  const openDrawer = useStore((s) => s.openDrawer);

  const show = (filters: Parameters<typeof setFilters>[0]) => {
    setFilters({ query: "", category: null, restaurant: null, ...filters });
    document.getElementById("dishes")?.scrollIntoView();
  };

  return (
    <footer className="relative overflow-hidden bg-[#1c0c06] text-cream">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-primary p-8 text-ink sm:p-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-5xl">Still hungry?</h2>
            <p className="mt-2 font-medium">Your next favourite plate is a tap away.</p>
          </div>
          <a
            href="#dishes"
            onClick={() => setFilters({ query: "", category: null, restaurant: null })}
            className="group flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-cream"
          >
            Order now
            <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-3xl font-extrabold">Fresh<span className="text-primary">Bite</span></p>
            <p className="mt-3 max-w-xs text-cream/70">Good food. Great mood. Every bite matters.</p>
            <div className="mt-6 flex gap-3">
              {(["cart", "wishlist"] as const).map((d) => (
                <button key={d} onClick={() => openDrawer(d)} className="rounded-full border border-cream/25 px-5 py-2 text-sm font-semibold hover:border-primary hover:text-primary focus-visible:outline-cream">
                  Your {d}
                </button>
              ))}
            </div>
          </div>
          <nav aria-label="Footer">
            <h3 className="font-semibold">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {links.map((l) => <li key={l.href}><a href={l.href} className={item}>{l.label}</a></li>)}
            </ul>
          </nav>
          <div>
            <h3 className="font-semibold">Cravings</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((c) => <li key={c.slug}><button className={item} onClick={() => show({ category: c.slug })}>{c.name}</button></li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Kitchens</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {restaurants.map((r) => <li key={r.slug}><button className={`${item} text-left`} onClick={() => show({ restaurant: r.slug })}>{r.name}</button></li>)}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-cream/15 py-6 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>A portfolio project. Restaurants, ratings and offers are sample data.</p>
          <button className="group flex items-center gap-2 font-semibold text-cream focus-visible:outline-cream" onClick={() => window.scrollTo({ top: 0 })}>
            Back to top
            <span className="grid size-9 place-items-center rounded-full bg-primary text-ink transition-transform group-hover:-translate-y-1"><ArrowUp size={16} aria-hidden /></span>
          </button>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[18vw] font-extrabold leading-[0.75] text-cream/[0.06]">
        FRESHBITE
      </p>
    </footer>
  );
}
