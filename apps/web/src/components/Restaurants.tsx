"use client";

import Image from "next/image";
import { ArrowRight, Clock, Star } from "lucide-react";
import { formatPrice, type Restaurant } from "@freshbite/shared";
import { useStore } from "@/features/store";
import { restaurants } from "@/lib/data";
import { Reveal, SectionHeading } from "./Motion";

function Meta({ r }: { r: Restaurant }) {
  return (
    <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
      <span className="flex items-center gap-1"><Star size={14} className="fill-primary text-primary" aria-hidden />{r.rating}</span>
      <span className="flex items-center gap-1"><Clock size={14} aria-hidden />{r.deliveryMinutes} min</span>
      <span>{formatPrice(r.deliveryFee)} delivery</span>
    </span>
  );
}

export function Restaurants() {
  const setFilters = useStore((s) => s.setFilters);
  const [featured, ...rest] = [...restaurants].sort((a, b) => b.rating - a.rating);

  const show = (slug: string) => {
    setFilters({ restaurant: slug, category: null, query: "" });
    document.getElementById("dishes")?.scrollIntoView();
  };

  return (
    <section id="restaurants" aria-labelledby="restaurants-title" className="bg-sand py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="restaurants-title" eyebrow="Restaurants" title="Kitchens people return to">
          <p className="mt-2 text-muted">Pick one to see its menu.</p>
        </SectionHeading>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <button className="group relative min-h-80 overflow-hidden rounded-3xl text-left text-white" onClick={() => show(featured.slug)}>
            <Image src={featured.image} alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-ink/85 p-6">
              <span className="block font-display text-2xl font-bold">{featured.name}</span>
              <span className="block text-sm text-white/80">{featured.cuisines.join(" · ")}</span>
              <Meta r={featured} />
            </span>
          </button>
          <ul className="flex flex-col justify-between gap-4">
            {rest.map((r, i) => (
              <li key={r.slug}>
                <Reveal delay={i * 0.12}>
                <button className="group flex w-full items-center gap-4 rounded-3xl border border-transparent bg-cream p-3 text-left transition duration-300 hover:translate-x-2 hover:border-primary" onClick={() => show(r.slug)}>
                  <span className="relative size-24 shrink-0 overflow-hidden rounded-2xl">
                    <Image src={r.image} alt="" fill sizes="96px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-semibold">{r.name}</span>
                    <span className="block truncate text-sm text-muted">{r.cuisines.join(" · ")}</span>
                    <Meta r={r} />
                  </span>
                  <ArrowRight size={18} aria-hidden className="mr-2 hidden shrink-0 transition-transform group-hover:translate-x-1 sm:block" />
                </button>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
