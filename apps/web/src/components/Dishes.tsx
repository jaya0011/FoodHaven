"use client";

import { useStore } from "@/features/store";
import { categories, dishes, restaurants } from "@/lib/data";
import { DishCard } from "./DishCard";
import { Reveal, SectionHeading } from "./Motion";

const PREVIEW = 8;

export function Dishes() {
  const query = useStore((s) => s.query.trim().toLowerCase());
  const category = useStore((s) => s.category);
  const restaurant = useStore((s) => s.restaurant);
  const setFilters = useStore((s) => s.setFilters);
  const filtered = Boolean(query || category || restaurant);

  const matches = dishes.filter((d) => {
    const place = restaurants.find((r) => r.slug === d.restaurant)?.name ?? "";
    return (
      (!category || d.category === category) &&
      (!restaurant || d.restaurant === restaurant) &&
      (!query || `${d.name} ${d.description} ${place}`.toLowerCase().includes(query))
    );
  });
  // Unfiltered view shows the highest rated dishes only
  const shown = filtered ? matches : [...matches].sort((a, b) => b.rating - a.rating).slice(0, PREVIEW);

  const title = restaurant
    ? `Menu: ${restaurants.find((r) => r.slug === restaurant)?.name}`
    : category
      ? categories.find((c) => c.slug === category)?.name
      : query
        ? "Search results"
        : "Popular right now";

  return (
    <section id="dishes" aria-labelledby="dishes-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionHeading id="dishes-title" eyebrow="From our kitchens" title={title ?? ""}>
            <p className="mt-2 text-muted" aria-live="polite">{shown.length} {shown.length === 1 ? "dish" : "dishes"}</p>
          </SectionHeading>
        </div>
        {filtered && (
          <button className="font-semibold underline underline-offset-4" onClick={() => setFilters({ query: "", category: null, restaurant: null })}>
            Clear filter
          </button>
        )}
      </div>
      {shown.length === 0 ? (
        <p className="mt-10 rounded-3xl border border-dashed border-line p-10 text-center text-muted">
          Nothing matches “{query}”. Try another dish or restaurant.
        </p>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((d, i) => <li key={d.slug}><Reveal delay={(i % 4) * 0.08} className="h-full"><DishCard dish={d} /></Reveal></li>)}
        </ul>
      )}
    </section>
  );
}
