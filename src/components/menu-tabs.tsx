"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MENU, naira } from "@/lib/data";

export function MenuTabs() {
  const [index, setIndex] = useState(0);
  const section = MENU[index];

  return (
    <div>
      <div className="flex flex-wrap gap-x-8 gap-y-3 border-b border-ink/15 pb-4" role="tablist" aria-label="Menu sections">
        {MENU.map((item, itemIndex) => (
          <button
            key={item.section}
            type="button"
            role="tab"
            aria-selected={itemIndex === index}
            onClick={() => setIndex(itemIndex)}
            className={`label relative pb-1 transition-colors ${
              itemIndex === index ? "text-gold" : "text-ink/55 hover:text-ink"
            }`}
          >
            {item.section}
            {itemIndex === index && (
              <motion.span
                layoutId="menu-underline"
                className="absolute inset-x-0 -bottom-[17px] h-px bg-gold"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={section.section}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <p className="label text-ink/45">{section.note}</p>
          <ul className="mt-6">
            {section.dishes.map((dish) => (
              <li
                key={dish.name}
                className="grid gap-1 border-t border-ink/15 py-5 last:border-b sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="sm:col-span-8">
                  <p className="font-display text-2xl leading-tight">{dish.name}</p>
                  <p className="mt-1 text-sm text-ink/55">{dish.detail}</p>
                </div>
                <p className="label text-gold sm:col-span-4 sm:text-right">{naira(dish.price)}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
