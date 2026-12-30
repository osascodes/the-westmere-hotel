"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FigureLabel } from "@/components/section";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HomeHero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero-flush relative flex min-h-[100svh] flex-col overflow-hidden bg-ink pb-12 pt-28 text-ivory sm:pb-16 lg:pt-40">
      <Image
        src="/images/hero-facade.jpg"
        alt="The Westmere arrival facade at dusk, bronze fins above a lit entrance canopy"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30"
      />
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-ink/70 to-transparent sm:w-3/5"
      />

      <div className="relative px-5 sm:px-8 lg:px-10">
        <motion.div
          aria-hidden
          className="mb-6 h-px origin-left bg-gold/50 sm:mb-7"
          initial={reduce ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
        />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
        >
          <FigureLabel n="01" className="text-ivory/70">
            Arrival — Victoria Island, Lagos
          </FigureLabel>
        </motion.div>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
          <h1 className="lg:col-span-8">
            <span className="sr-only">THE WESTMERE — A More Refined Stay.</span>
            {["A More", "Refined Stay."].map((line, index) => (
              <motion.span
                key={line}
                aria-hidden
                className="block font-display text-[clamp(3.25rem,10vw,8rem)] font-light leading-[0.92] tracking-[-0.02em]"
                initial={reduce ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.65 + index * 0.12, ease: EASE }}
              >
                {index === 1 ? (
                  <>
                    <em className="italic">Refined</em> Stay<span className="text-gold">.</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          <motion.div
            className="lg:col-span-4"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1, ease: EASE }}
          >
            <p className="max-w-sm text-[15px] leading-relaxed text-ivory/75">
              Eighty-four rooms and suites above Ojemai Street, a restaurant that cooks from the
              Nigerian market, and a ninth floor given entirely to the sky.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#reserve"
                className="label border border-gold px-6 py-3.5 text-gold transition-colors duration-300 hover:bg-gold hover:text-ink"
              >
                Check availability
              </a>
              <Link
                href="/rooms"
                className="label border border-ivory/35 px-6 py-3.5 text-ivory transition-colors duration-300 hover:border-ivory"
              >
                View rooms
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-ivory/20 pt-5">
          <p className="label text-ivory/55">
            Est. 2019 · 84 keys<span className="hidden sm:inline"> · Ìtàn restaurant</span>
          </p>
          <p className="label hidden text-ivory/55 sm:block">Scroll to enter</p>
          <p className="label text-gold">01 / 12</p>
        </div>
      </div>
    </section>
  );
}
