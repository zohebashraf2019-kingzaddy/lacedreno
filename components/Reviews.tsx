"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { reviews } from "@/lib/site";

export function Reviews() {
  const [i, setI] = useState(0);
  const calm = useReducedMotion();
  const go = (s: number) => setI((v) => (v + s + reviews.length) % reviews.length);
  const btn = "grid size-13 place-items-center border-2 border-jet transition-colors hover:bg-jet hover:text-sage";
  return (
    <div role="group" aria-roledescription="carousel" aria-label="Google reviews">
      <div className="grid" aria-live="polite">
        {reviews.map((r, n) => (
          <motion.blockquote
            key={r}
            aria-hidden={n !== i}
            initial={false}
            animate={{ opacity: n === i ? 1 : 0, x: calm || n === i ? 0 : 40 }}
            transition={{ duration: n === i ? 0.5 : 0.15, ease: [0.2, 0.7, 0.1, 1] }}
            className={`[grid-area:1/1] ${n === i ? "" : "pointer-events-none"}`}
          >
            <p className="font-display text-[clamp(2.4rem,5.4vw,5rem)] font-extrabold leading-[0.98] text-balance">“{r}”</p>
            <footer className="mt-6 font-semibold">Google review</footer>
          </motion.blockquote>
        ))}
      </div>
      <div className="mt-8 flex items-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous review" className={btn}>
          <ChevronLeft />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next review" className={btn}>
          <ChevronRight />
        </button>
        <span className="ml-2 tabular-nums">
          {i + 1} of {reviews.length}
        </span>
      </div>
    </div>
  );
}
