"use client";

import { motion } from "framer-motion";
import { Bike, Search, ShoppingBag } from "lucide-react";
import { Reveal, SectionHeading } from "./Motion";

const steps = [
  { icon: Search, title: "Pick your plate", text: "Search a dish, browse a category or open a kitchen’s menu." },
  { icon: ShoppingBag, title: "Fill your bag", text: "Set quantities, apply an offer and check the total before you pay." },
  { icon: Bike, title: "Eat well", text: "Your food is cooked to order and brought to your door." },
];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <SectionHeading id="how-title" eyebrow="How it works" title="Hungry to happy in three steps" />
      <ol className="relative mt-12 grid gap-10 md:grid-cols-3">
        <motion.span
          aria-hidden
          className="absolute left-[16%] right-[16%] top-10 hidden origin-left border-t-2 border-dashed border-primary md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="relative">
            <Reveal delay={i * 0.2} className="group text-center">
              <span className="relative mx-auto grid size-20 place-items-center rounded-full bg-ink text-primary transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
                <Icon size={30} aria-hidden />
                <span aria-hidden className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-primary text-sm font-bold text-ink">{i + 1}</span>
              </span>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-muted">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
