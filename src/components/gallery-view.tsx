"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY, GALLERY_CATEGORIES } from "@/lib/data";

export function GalleryView() {
  const [category, setCategory] = useState<string>("All");
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const items = category === "All" ? GALLERY : GALLERY.filter((item) => item.category === category);
  const current = index === null ? null : items[index];

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setIndex((value) => (value === null ? value : (value + delta + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (index === null) return;
    lastFocused.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastFocused.current?.focus();
    };
  }, [index, close, step]);

  return (
    <div>
      <div className="flex flex-wrap gap-x-7 gap-y-3 border-b border-ink/15 pb-4" role="group" aria-label="Filter gallery">
        {GALLERY_CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setCategory(item);
              setIndex(null);
            }}
            aria-pressed={category === item}
            className={`label pb-1 transition-colors ${
              category === item ? "border-b border-gold text-gold" : "text-ink/55 hover:text-ink"
            }`}
          >
            {item}
            <span className="ml-2 text-ink/35">
              {item === "All" ? GALLERY.length : GALLERY.filter((entry) => entry.category === item).length}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {items.map((item, itemIndex) => (
          <motion.button
            key={`${item.figure}-${item.src}`}
            type="button"
            onClick={() => setIndex(itemIndex)}
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 0.7, delay: (itemIndex % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden text-left ${
              item.span === "wide" ? "md:col-span-2" : ""
            }`}
            aria-label={`Open image ${item.figure}: ${item.caption}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={1536}
              height={1024}
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                item.span === "wide" ? "aspect-[2/1]" : "aspect-[4/3]"
              }`}
            />
            <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35" />
            <span className="label absolute bottom-3 left-3 flex gap-3 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="text-gold">{item.figure}</span>
              {item.caption}
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${current.figure} — ${current.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] flex flex-col bg-ink/97 px-4 py-4 text-ivory sm:px-8"
          >
            <div className="flex items-center justify-between gap-4 border-b border-ivory/20 pb-4">
              <p className="label text-gold">
                {current.figure} / {String(items.length).padStart(2, "0")}
              </p>
              <p className="label truncate text-ivory/70">{current.caption}</p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close gallery"
                className="grid h-10 w-10 shrink-0 place-items-center border border-ivory/30 transition-colors hover:border-gold hover:text-gold"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden py-4">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.src + current.figure}
                  src={current.src}
                  alt={current.alt}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="max-h-full max-w-full object-contain"
                />
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-ivory/20 pt-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous image"
                className="label flex items-center gap-2 border border-ivory/30 px-4 py-3 transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronLeft size={16} strokeWidth={1.5} /> Prev
              </button>
              <p className="label hidden text-ivory/50 sm:block">{current.category}</p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next image"
                className="label flex items-center gap-2 border border-ivory/30 px-4 py-3 transition-colors hover:border-gold hover:text-gold"
              >
                Next <ChevronRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
