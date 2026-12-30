import Image from "next/image";
import type { ReactNode } from "react";
import { FigureLabel, Reveal } from "@/components/section";

export function PageHero({
  figure,
  label,
  title,
  lede,
  image,
  alt,
}: {
  figure: string;
  label: string;
  title: ReactNode;
  lede: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="hero-flush relative flex min-h-[58svh] flex-col overflow-hidden bg-ink pb-12 pt-28 text-ivory sm:min-h-[62svh] sm:pb-14 lg:min-h-[68svh] lg:pt-40">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />

      <div className="relative px-5 sm:px-8 lg:px-10">
        <Reveal>
          <FigureLabel n={figure} className="text-ivory/70">
            {label}
          </FigureLabel>
        </Reveal>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal delay={0.08} className="lg:col-span-7">
            <h1 className="font-display text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.98]">{title}</h1>
          </Reveal>
          <Reveal delay={0.18} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-md text-[15px] leading-relaxed text-ivory/75">{lede}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
