"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";

// Cut from one photo: every layer is full size, so at rest they line up into the original picture.
const layers = ["bun-bottom", "patty", "veg", "lettuce", "bun-top"];
const STAGGER = 0.3;

export function BurgerBuild() {
  const [run, setRun] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <div
        className="relative aspect-[1402/1122] [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent),linear-gradient(to_bottom,transparent,black_7%,black_93%,transparent)] [mask-composite:intersect]"
        role="img"
        aria-label="A cheeseburger with lettuce, tomato and onion being stacked on a wooden board, with fries and ketchup"
      >
        <Image src="/burger/scene.webp" alt="" fill loading="eager" sizes="(min-width: 768px) 700px, 100vw" />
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
              <Image src={`/burger/${name}.webp`} alt="" fill loading="eager" sizes="(min-width: 768px) 700px, 100vw" />
            </motion.div>
          ))}
        </div>
      </div>
      {!reduce && (
        <button
          className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-ink focus-visible:outline-cream"
          onClick={() => setRun(run + 1)}
        >
          <RotateCcw size={15} aria-hidden /> Build again
        </button>
      )}
    </div>
  );
}
