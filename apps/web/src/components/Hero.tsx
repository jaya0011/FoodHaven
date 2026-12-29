"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useStore } from "@/features/store";
import { BurgerBuild } from "./BurgerBuild";
import { HeroBackdrop } from "./HeroBackdrop";

export function Hero() {
  const query = useStore((s) => s.query);
  const setFilters = useStore((s) => s.setFilters);

  return (
    <section className="relative isolate -mt-[65px] mb-16 overflow-hidden pt-[65px] bg-[#1c0c06] text-cream">
      <HeroBackdrop />
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 py-6 sm:px-6 md:min-h-[calc(100svh-65px)] md:max-w-7xl md:grid-cols-[1.4fr_1fr] md:py-12">
        <div className="order-last">
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <p className="inline-block rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-ink">Every bite matters</p>
            <h1 className="mt-5 text-6xl font-extrabold leading-none sm:text-7xl md:text-6xl lg:text-7xl">
              Good food.<br /><span className="text-primary">Great mood.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-cream/80">
              Fresh plates from local kitchens, cooked when you order and brought to your door.
            </p>
            <form
              role="search"
              className="mt-8 flex max-w-lg items-center gap-2 rounded-full bg-white p-1.5 pl-5 text-ink focus-within:ring-4 focus-within:ring-primary/50"
              onSubmit={(e) => {
                e.preventDefault();
                document.getElementById("dishes")?.scrollIntoView();
              }}
            >
              <Search size={18} className="shrink-0 text-muted" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setFilters({ query: e.target.value, category: null, restaurant: null })}
                placeholder="Search dishes or restaurants"
                aria-label="Search dishes or restaurants"
                className="w-full min-w-0 bg-transparent py-2 outline-none"
              />
              <button className="rounded-full bg-primary px-5 py-2.5 font-semibold hover:bg-primary-hover">Search</button>
            </form>
          </motion.div>
        </div>
        <BurgerBuild />
      </div>
    </section>
  );
}
