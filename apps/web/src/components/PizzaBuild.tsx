"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { formatPrice } from "@freshbite/shared";
import { useStore } from "@/features/store";
import { dishes } from "@/lib/data";
import pieces from "@/lib/pizza-pieces.json";

// Each step owns a slice of the scroll, from `from` up to the next step's `from`.
const steps = [
  { from: 0, title: "Stretch the dough", text: "Rested slowly, then opened by hand." },
  { from: 0.1, title: "Spread the sauce", text: "Crushed tomato, a little salt, nothing hidden." },
  { from: 0.24, title: "Add the cheese", text: "Mozzarella to the edge, baked until it blisters." },
  { from: 0.42, title: "Scatter the onion", text: "Thin slices that stay sweet and crisp." },
  { from: 0.56, title: "Lay the capsicum", text: "Fresh green strips for a bit of bite." },
  { from: 0.72, title: "Crown it with paneer tikka", text: "Charred, spiced cubes, then it is on its way." },
];

const toppings = [
  { kind: "onion", from: 0.42, to: 0.56 },
  { kind: "pepper", from: 0.56, to: 0.72 },
  { kind: "paneer", from: 0.72, to: 0.93 },
].flatMap(({ kind, from, to }) => {
  const group = pieces.filter((p) => p.kind === kind);
  const fall = (to - from) * 0.35;
  return group.map((p, i) => {
    const start = from + (i / group.length) * (to - from - fall);
    return { ...p, start, end: start + fall, tilt: i % 2 ? 35 : -35 };
  });
});

const SIZES = "(min-width: 768px) 800px, 100vw";

function Layer({ name }: { name: string }) {
  return <Image src={`/pizza/${name}.webp`} alt="" fill sizes={SIZES} />;
}

function Topping({ piece, progress, still }: { piece: (typeof toppings)[number]; progress: MotionValue<number>; still: boolean }) {
  const range = [piece.start, piece.end];
  const y = useTransform(progress, range, ["-600%", "0%"]);
  const rotate = useTransform(progress, range, [piece.tilt, 0]);
  const opacity = useTransform(progress, [piece.start, piece.start + (piece.end - piece.start) * 0.3], [0, 1]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${piece.x}%`, top: `${piece.y}%`, width: `${piece.w}%`, height: `${piece.h}%`,
        ...(still ? {} : { y, rotate, opacity }),
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- small pre-sized cut-outs */}
      <img src={`/pizza/${piece.name}.webp`} alt="" className="size-full" />
    </motion.div>
  );
}

export function PizzaBuild() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setStep(steps.findLastIndex((s) => p >= s.from)));

  const sauce = useTransform(scrollYProgress, [0.1, 0.23], ["ellipse(0% 0% at 50% 48%)", "ellipse(52% 52% at 50% 48%)"]);
  const cheese = useTransform(scrollYProgress, [0.24, 0.39], ["ellipse(0% 0% at 50% 48%)", "ellipse(72% 72% at 50% 48%)"]);

  const current = reduce ? steps.length - 1 : Math.max(step, 0);
  const dish = dishes.find((d) => d.slug === "paneer-tikka-pizza")!;
  const add = useStore((s) => s.add);
  const qty = useStore((s) => s.cart[dish.slug] ?? 0);
  const openDrawer = useStore((s) => s.openDrawer);

  return (
    <section ref={ref} aria-labelledby="pizza-title" className={`bg-[#161518] text-cream ${reduce ? "py-20" : "h-[380vh]"}`}>
      <div className={reduce ? "" : "sticky top-16 flex h-[calc(100svh-4rem)] items-center overflow-hidden"}>
        <div className="mx-auto grid w-full max-w-7xl items-center gap-4 px-4 sm:px-6 md:grid-cols-[1.6fr_1fr] md:gap-8">
          <div
            className="relative mx-auto aspect-[1402/1122] w-full md:max-w-[calc((100svh-6rem)*1.25)]"
            role="img"
            aria-label={`Paneer tikka pizza being made: ${steps[current].title}`}
          >
            <div className="absolute inset-[5%] rounded-[50%] bg-primary/20 blur-3xl" />
            <Layer name="board" />
            <Layer name="sides" />
            <Layer name="dough" />
            <motion.div className="absolute inset-0" style={reduce ? undefined : { clipPath: sauce }}>
              <Layer name="sauce" />
            </motion.div>
            <motion.div className="absolute inset-0" style={reduce ? undefined : { clipPath: cheese }}>
              <Layer name="cheese" />
            </motion.div>
            {toppings.map((p) => (
              <Topping key={p.name} piece={p} progress={scrollYProgress} still={!!reduce} />
            ))}
          </div>
          <div>
            <h2 id="pizza-title" className="text-3xl font-bold sm:text-5xl">Watch it come together</h2>
            <ol className="mt-4 space-y-1 md:mt-6 md:space-y-3">
              {steps.map((s, i) => (
                <li key={s.title} className={`border-l-4 pl-4 transition-opacity ${i === current ? "border-primary" : "border-cream/20"} ${i > current ? "opacity-40" : ""}`}>
                  <span className="font-display font-semibold md:text-lg">{s.title}</span>
                  <span className={`text-sm text-cream/70 ${i === current ? "block" : "hidden"}`}>{s.text}</span>
                </li>
              ))}
            </ol>
            <button
              className="mt-4 rounded-full bg-primary px-6 py-3 font-semibold text-ink hover:bg-primary-hover focus-visible:outline-cream md:mt-6"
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
