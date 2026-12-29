"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";

// All cut from one picture on the same canvas size, so at rest they line up exactly.
const layers = ["bun-bottom", "patty", "veg", "lettuce", "bun-top"];
const floating = ["bit-1", "bit-2", "bit-3", "bit-4", "leaf", "sparks"];
const STAGGER = 0.3;

function Piece({ name }: { name: string }) {
  return <Image src={`/hero/${name}.webp`} alt="" fill loading="eager" sizes="(min-width: 768px) 800px, 100vw" />;
}

export function BurgerBuild() {
  const [run, setRun] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <div
        className="relative aspect-[1402/1122]"
        role="img"
        aria-label="A cheeseburger with lettuce, tomato and onion being stacked on a wooden board, with a glass of cola and ketchup"
      >
        <div className="absolute inset-x-[2%] bottom-0 h-[12%] rounded-[50%] bg-black/70 blur-2xl" />
        <Piece name="table" />
        <Piece name="cola" />
        {floating.map((name, i) => (
          <div key={name} className="bob absolute inset-0" style={{ animationDelay: `${i * -1.3}s`, animationDuration: `${4 + (i % 3)}s` }}>
            <Piece name={name} />
          </div>
        ))}
        <div key={run} className="absolute inset-0">
          {layers.map((name, i) => (
            <motion.div
              key={name}
              className="absolute inset-0"
              style={{ zIndex: i }}
              initial={reduce ? false : { y: "-105%", rotate: i % 2 ? 6 : -6 }}
              animate={{ y: "0%", rotate: 0 }}
              transition={{ delay: 0.4 + i * STAGGER, type: "spring", stiffness: 190, damping: 19 }}
            >
              <Piece name={name} />
            </motion.div>
          ))}
        </div>
      </div>
      {!reduce && (
        <button
          className="absolute -bottom-2 right-3 z-10 flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-ink focus-visible:outline-cream"
          onClick={() => setRun(run + 1)}
        >
          <RotateCcw size={15} aria-hidden /> Build again
        </button>
      )}
    </div>
  );
}
