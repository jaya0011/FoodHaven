"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { useStore } from "@/features/store";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void useStore.persist.rehydrate();
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
