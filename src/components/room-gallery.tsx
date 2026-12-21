"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Room } from "@/lib/data";

export function RoomGallery({ room }: { room: Room }) {
  const [index, setIndex] = useState(0);
  const current = room.images[index];

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-sand">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.src}
            src={current.src}
            alt={current.alt}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <p className="label absolute bottom-4 left-4 bg-ivory px-3 py-1.5 text-ink">
          {String(index + 1).padStart(2, "0")} / {String(room.images.length).padStart(2, "0")}
        </p>
      </div>

      <div className="mt-3 flex gap-3">
        {room.images.map((image, imageIndex) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setIndex(imageIndex)}
            aria-label={`View image ${imageIndex + 1}: ${image.alt}`}
            aria-current={imageIndex === index}
            className={`relative aspect-[3/2] w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-colors sm:w-32 ${
              imageIndex === index ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <Image
              src={image.src}
              alt=""
              fill
              sizes="(max-width: 640px) 96px, 128px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
