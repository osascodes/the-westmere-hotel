import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { RoomIndex } from "@/components/room-index";
import { FigureLabel, Reveal } from "@/components/section";
import { ROOMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Five room categories at THE WESTMERE Lagos — Deluxe, Executive, Junior Suite, Executive Suite and Presidential Suite, with sizes, capacities and nightly rates in naira.",
};

const INCLUDED = [
  "Daily breakfast at Ìtàn or in-room",
  "High-speed wireless internet throughout",
  "Air conditioning with individual climate control",
  "Daily housekeeping and evening turndown",
  "Access to The Studio gym, 24 hours",
  "Valet parking for one vehicle per room",
];

export default function RoomsPage() {
  return (
    <>
      <PageHero
        figure="01"
        label="Accommodation"
        title={
          <>
            Rooms & <em className="italic">Suites</em>
          </>
        }
        lede="Eighty-four keys across seven floors, in five proportions. Every room faces either the lagoon or the quiet interior court, and every rate below is per night in Nigerian naira."
        image="/images/room-deluxe.jpg"
        alt="Deluxe Room at THE WESTMERE with king bed and evening light"
      />

      <section className="bg-ivory px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid gap-10 border-b border-ink/15 pb-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <FigureLabel n="02">Included with every stay</FigureLabel>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-ink/70">
                  <span aria-hidden className="mt-2 h-1 w-4 shrink-0 bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-wrap items-baseline justify-between gap-4">
          <FigureLabel n="03">The collection</FigureLabel>
          <p className="label text-ink/45">Rates shown are nightly, exclusive of 7.5% VAT</p>
        </div>

        <div className="mt-10">
          <RoomIndex rooms={ROOMS} />
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-ivory sm:px-8 lg:px-10">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FigureLabel n="04" className="text-ivory/70">
              Not sure which room
            </FigureLabel>
            <p className="mt-6 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
              Tell us how you travel and we will <em className="italic">tell you</em> where to sleep.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/reservations"
              className="label border border-gold px-7 py-4 text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              Reserve
            </Link>
            <Link
              href="/contact"
              className="label group inline-flex items-center gap-2 border border-ivory/35 px-7 py-4 transition-colors hover:border-ivory"
            >
              Ask a question
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
