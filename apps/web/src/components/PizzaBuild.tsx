"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { formatPrice } from "@freshbite/shared";
import { useStore } from "@/features/store";
import { dishes } from "@/lib/data";

const steps = [
  { name: "dough", title: "Stretch the dough", text: "Rested slowly, then opened by hand." },
  { name: "sauce", title: "Spread the sauce", text: "Crushed tomato, a little salt, nothing hidden." },
  { name: "cheese", title: "Scatter the cheese", text: "Torn mozzarella, right to the edge." },
  { name: "pepperoni", title: "Lay the pepperoni", text: "Enough for every slice." },
  { name: "mushroom", title: "Add the mushrooms", text: "Sliced thin so they roast, not steam." },
  { name: "basil", title: "Finish with basil", text: "Fresh leaves, then it is on its way." },
];

// Fixed topping positions inside the 400 x 400 pizza
const spots = (count: number, radius: number, turn: number) =>
  Array.from({ length: count }, (_, i) => {
    const r = radius * Math.sqrt((i + 0.6) / count);
    const a = i * 2.39996 + turn;
    return { x: Math.round(200 + r * Math.cos(a)), y: Math.round(200 + r * Math.sin(a)), turn: (i * 47) % 360 };
  });

// Drawn layers. Swap for photo cut-outs when pizza artwork is available.
const art: Record<string, React.ReactNode> = {
  dough: (
    <>
      <circle cx="200" cy="200" r="188" fill="#dc9d4f" />
      <circle cx="200" cy="200" r="166" fill="#f3d29a" />
      {spots(22, 24, 1).map((s, i) => {
        const a = (i / 22) * Math.PI * 2;
        return <circle key={i} cx={Math.round(200 + 177 * Math.cos(a))} cy={Math.round(200 + 177 * Math.sin(a))} r={4 + (s.turn % 5)} fill="#a9642a" opacity="0.6" />;
      })}
    </>
  ),
  sauce: <circle cx="200" cy="200" r="160" fill="#c8341f" />,
  cheese: spots(34, 135, 0).map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={30 + (i % 4) * 4} ry={24 + (i % 3) * 4} fill={i % 3 ? "#ffd873" : "#fce9ad"} transform={`rotate(${s.turn} ${s.x} ${s.y})`} />),
  pepperoni: spots(14, 140, 0.8).map((s, i) => (
    <g key={i}>
      <circle cx={s.x} cy={s.y} r="23" fill="#b32a1d" />
      <circle cx={s.x - 7} cy={s.y - 4} r="4" fill="#e2705c" />
      <circle cx={s.x + 6} cy={s.y + 7} r="3" fill="#7d1a11" />
    </g>
  )),
  mushroom: spots(11, 145, 3.1).map((s, i) => (
    <path key={i} d="M-18 2c0-14 36-14 36 0 0 5-8 5-11 2v13h-14V4c-3 3-11 3-11-2Z" fill="#ead7b6" stroke="#8a6a48" strokeWidth="2.5" transform={`translate(${s.x} ${s.y}) rotate(${s.turn})`} />
  )),
  basil: spots(8, 130, 5).map((s, i) => (
    <path key={i} d="M-22 0C-8-18 12-16 22 0 10 17-10 16-22 0Z" fill="#3f8a2b" transform={`translate(${s.x} ${s.y}) rotate(${s.turn})`} />
  )),
};

export function PizzaBuild() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setStep(Math.min(steps.length - 1, Math.floor(p * steps.length * 1.1)));
  });

  const current = reduce ? steps.length - 1 : step;
  const dish = dishes.find((d) => d.slug === "pepperoni")!;
  const add = useStore((s) => s.add);
  const qty = useStore((s) => s.cart[dish.slug] ?? 0);
  const openDrawer = useStore((s) => s.openDrawer);

  return (
    <section ref={ref} aria-labelledby="pizza-title" className={`bg-ink text-cream ${reduce ? "py-20" : "h-[320vh]"}`}>
      <div className={reduce ? "" : "sticky top-16 flex h-[calc(100svh-4rem)] items-center overflow-hidden"}>
        <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-4 sm:px-6 md:grid-cols-2">
          <div className="relative mx-auto aspect-square w-full max-w-[min(30rem,42svh)] md:max-w-[min(32rem,70svh)]" role="img" aria-label={`Pizza in progress: ${steps[current].title}`}>
            {steps.map((s, i) => (
              <motion.div
                key={s.name}
                className="absolute inset-0"
                initial={false}
                animate={i <= current ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 1.35, rotate: -25 }}
                transition={{ duration: reduce ? 0 : 0.55, ease: "easeOut" }}
              >
                <svg viewBox="0 0 400 400" className="size-full">{art[s.name]}</svg>
              </motion.div>
            ))}
          </div>
          <div>
            <h2 id="pizza-title" className="text-3xl font-bold sm:text-5xl">Watch it come together</h2>
            <ol className="mt-6 space-y-1 md:space-y-3">
              {steps.map((s, i) => (
                <li key={s.name} className={`border-l-4 pl-4 transition-opacity ${i === current ? "border-primary" : "border-cream/20"} ${i > current ? "opacity-40" : ""}`}>
                  <span className="font-display text-lg font-semibold">{s.title}</span>
                  <span className={`text-sm text-cream/70 ${i === current ? "block" : "hidden"}`}>{s.text}</span>
                </li>
              ))}
            </ol>
            <button
              className="mt-6 rounded-full bg-primary px-6 py-3 font-semibold text-ink hover:bg-primary-hover focus-visible:outline-cream"
              onClick={() => (qty > 0 ? openDrawer("cart") : add(dish))}
            >
              {qty > 0 ? "View in cart" : `Add ${dish.name}, ${formatPrice(dish.price)}`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
