"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];
  const go = (delta: number) =>
    setIndex((value) => (value + delta + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.3] text-ivory">
              <em className="italic">“{current.quote}”</em>
            </p>
            <footer className="mt-8 flex items-baseline gap-4">
              <span className="h-px w-10 bg-gold" aria-hidden />
              <div>
                <p className="label text-ivory">{current.name}</p>
                <p className="label mt-1 text-ivory/50">{current.role}</p>
              </div>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="flex items-end justify-between gap-6 lg:col-span-5 lg:justify-end">
        <p className="label text-ivory/45" aria-live="polite">
          {String(index + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="grid h-12 w-12 place-items-center border border-ivory/30 text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M15 5 L8 12 L15 19" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="grid h-12 w-12 place-items-center border border-ivory/30 text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M9 5 L16 12 L9 19" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
