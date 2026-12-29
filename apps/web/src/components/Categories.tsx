"use client";

import Image from "next/image";
import { useStore } from "@/features/store";
import { categories, dishes } from "@/lib/data";
import { Reveal, SectionHeading } from "./Motion";

export function Categories() {
  const active = useStore((s) => s.category);
  const setFilters = useStore((s) => s.setFilters);

  return (
    <section aria-labelledby="categories-title" className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionHeading id="categories-title" eyebrow="Categories" title="What are you craving?" />
      <ul className="mt-8 grid grid-cols-3 gap-4 md:grid-cols-6">
        {categories.map((c, i) => (
          <li key={c.slug}>
            <Reveal delay={i * 0.07} className="h-full">
            <button
              className={`group h-full w-full rounded-3xl border px-2 py-4 text-center transition duration-300 hover:-translate-y-2 ${active === c.slug ? "border-primary bg-white" : "border-transparent hover:border-line hover:bg-white"}`}
              aria-pressed={active === c.slug}
              onClick={() => {
                setFilters({ category: active === c.slug ? null : c.slug, query: "", restaurant: null });
                document.getElementById("dishes")?.scrollIntoView();
              }}
            >
              <span className={`relative mx-auto block aspect-square w-full max-w-28 overflow-hidden rounded-full border-4 ${active === c.slug ? "border-primary" : "border-transparent"}`}>
                <Image src={c.image} alt="" fill sizes="128px" className="object-cover transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
              </span>
              <span className="mt-3 block font-semibold">{c.name}</span>
              <span className="block text-xs text-muted">{dishes.filter((d) => d.category === c.slug).length} dishes</span>
            </button>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
