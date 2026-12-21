import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FigureLabel, Reveal } from "@/components/section";
import { OFFERS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Special Offers",
  description:
    "Seasonal packages at THE WESTMERE Lagos — Weekend Escape, Romantic Stay, Executive Stay and the Ìtàn Dining Experience, with inclusions and pricing.",
};

export default function OffersPage() {
  return (
    <>
      <PageHero
        figure="01"
        label="Special offers"
        title={
          <>
            Four reasons to <em className="italic">stay longer</em>.
          </>
        }
        lede="Packages assembled by our reservations team and reviewed each season. All rates are quoted in Nigerian naira, per package, and confirmed at the time of booking."
        image="/images/suite-junior.jpg"
        alt="Junior Suite prepared for a guest arrival"
      />

      <section className="bg-ivory px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink/15 pb-6">
          <FigureLabel n="02">Current packages</FigureLabel>
          <p className="label text-ink/45">Seasonal packages · subject to availability</p>
        </div>

        <div className="mt-16 space-y-24">
          {OFFERS.map((offer, index) => (
            <Reveal key={offer.slug}>
              <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <div className={`relative lg:col-span-7 ${index % 2 === 1 ? "lg:order-2 lg:col-start-6" : ""}`}>
                  <Image
                    src={offer.image.src}
                    alt={offer.image.alt}
                    width={1536}
                    height={1024}
                    className="aspect-[3/2] w-full object-cover"
                  />
                  <span className="label absolute left-0 top-0 bg-ivory px-4 py-2.5 text-gold">
                    Fig. {offer.figure}
                  </span>
                </div>

                <div className={`lg:col-span-4 ${index % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
                  <p className="label text-ink/45">{offer.unit}</p>
                  <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.05]">
                    {offer.name}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink/70">{offer.description}</p>

                  <ul className="mt-6">
                    {offer.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-3 border-t border-ink/15 py-2.5 text-sm text-ink/70 last:border-b">
                        <Check size={14} strokeWidth={1.8} className="mt-1 shrink-0 text-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-5">
                    <Link
                      href="/reservations"
                      className="label bg-ink px-7 py-4 text-ivory transition-colors hover:bg-gold hover:text-ink"
                    >
                      Reserve this offer
                    </Link>
                    <p className="font-display text-2xl">{offer.price}</p>
                  </div>

                  <Link
                    href="/contact"
                    className="label group mt-6 inline-flex items-center gap-2 border-b border-gold pb-1 transition-colors hover:text-gold"
                  >
                    Ask about availability
                    <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-ivory sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FigureLabel n="03" className="text-ivory/70">
              Something else in mind
            </FigureLabel>
            <p className="mt-6 font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05]">
              Tell us the occasion and we will <em className="italic">build</em> the stay around it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/contact"
              className="label border border-gold px-7 py-4 text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              Speak to reservations
            </Link>
            <Link
              href="/rooms"
              className="label border border-ivory/35 px-7 py-4 transition-colors hover:border-ivory"
            >
              Browse rooms
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
