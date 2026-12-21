"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Room } from "@/lib/data";
import { naira } from "@/lib/data";

export function RoomIndex({ rooms, startIndex = 0 }: { rooms: Room[]; startIndex?: number }) {
  const [active, setActive] = useState(startIndex);
  const current = rooms[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="relative hidden aspect-[4/5] overflow-hidden rounded-xl bg-sand lg:col-span-5 lg:block">
        <AnimatePresence mode="sync">
          <motion.img
            key={current.slug}
            src={current.images[0].src}
            alt={current.images[0].alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/85 to-transparent p-6">
          <p className="label text-ivory/80">{current.floor}</p>
          <p className="label text-gold">{naira(current.price)} / night</p>
        </div>
      </div>

      <ul className="lg:col-span-7">
        {rooms.map((room, index) => (
          <li key={room.slug}>
            <Link
              href={`/rooms/${room.slug}`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={`group block border-t border-ink/15 py-6 transition-colors duration-300 last:border-b ${
                active === index ? "lg:bg-ink/[0.03]" : ""
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="label text-gold">{room.figure}</span>
                <span className="label text-ink/45 transition-colors group-hover:text-ink">
                  {room.size} · {room.guests}
                </span>
              </div>

              <div className="mt-3 flex items-end justify-between gap-6">
                <div>
                  <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-none text-ink transition-colors group-hover:text-gold">
                    {room.name}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-ink/60">{room.tagline}</p>
                </div>
                <span className="label hidden shrink-0 items-center gap-2 text-ink/70 transition-colors group-hover:text-gold sm:flex">
                  View
                  <ArrowRight
                    size={15}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </div>

              <Image
                src={room.images[0].src}
                alt={room.images[0].alt}
                width={1536}
                height={1024}
                className="mt-4 aspect-[16/10] w-full object-cover lg:hidden"
              />

              <div className="mt-4 flex items-center justify-between gap-4 lg:pl-16">
                <p className="label text-ink/45">{room.bed}</p>
                <p className="label text-ink">{naira(room.price)}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
