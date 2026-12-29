"use client";

import { Check } from "lucide-react";
import { coupons } from "@freshbite/shared";
import { useStore } from "@/features/store";

export function Offers() {
  const applied = useStore((s) => s.couponCode);
  const applyCoupon = useStore((s) => s.applyCoupon);

  return (
    <section id="offers" aria-labelledby="offers-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="rounded-[2rem] bg-ink p-6 text-cream sm:p-12">
        <h2 id="offers-title" className="text-3xl font-bold sm:text-4xl">A little extra on your plate</h2>
        <p className="mt-2 text-cream/70">Apply one offer. It takes effect in your cart once the minimum is met.</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {coupons.map((c) => (
            <li key={c.code} className="rounded-2xl border border-dashed border-cream/30 p-5">
              <h3 className="text-2xl font-bold text-primary">{c.title}</h3>
              <p className="mt-1 text-sm text-cream/80">{c.detail}</p>
              <div className="mt-5 flex items-center justify-between gap-2">
                <code className="font-mono text-sm tracking-wider">{c.code}</code>
                <button
                  className="flex items-center gap-1 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-ink focus-visible:outline-cream"
                  aria-pressed={applied === c.code}
                  aria-label={`${applied === c.code ? "Remove" : "Apply"} offer ${c.code}`}
                  onClick={() => applyCoupon(applied === c.code ? null : c.code)}
                >
                  {applied === c.code ? <><Check size={14} aria-hidden /> Applied</> : "Apply"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
