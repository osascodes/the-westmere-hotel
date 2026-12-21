import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DiningForm } from "@/components/dining-form";
import { MenuTabs } from "@/components/menu-tabs";
import { PageHero } from "@/components/page-hero";
import { FigureLabel, Reveal } from "@/components/section";
import { HOURS, HOTEL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Dining — Ìtàn Restaurant",
  description:
    "Ìtàn at THE WESTMERE Lagos: contemporary Nigerian cooking from the market, a charcoal grill, tasting and à la carte menus, breakfast through late dinner.",
};

export default function DiningPage() {
  return (
    <>
      <PageHero
        figure="01"
        label="Dining — Ìtàn, level 2"
        title={
          <>
            A kitchen that <em className="italic">reads</em> the market.
          </>
        }
        lede="Ìtàn means story. Ours is written twice a fortnight, in the markets of Balogun and Oyingbo, and cooked over charcoal on an open pass."
        image="/images/dining.jpg"
        alt="Ìtàn dining room at night with brass pendants over oak tables"
      />

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <FigureLabel n="02">The restaurant</FigureLabel>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
              Chef Amaka Bassey, and a brigade of <em className="italic">fourteen</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-5 text-[15px] leading-relaxed text-ink/70">
              <p>
                The menu is Nigerian first: palm oil, scotch bonnet, egusi, smoked fish, ofada —
                handled with the discipline of a French kitchen and none of its ceremony. The grill
                runs on charcoal from the moment lunch begins, and the pass is open to the room, so
                the cooking is part of the atmosphere.
              </p>
              <p>
                Breakfast is unhurried and served until 10:30. Afternoons belong to tea in The
                Library. From 18:30 the room dims, the brass pendants come down, and Ìtàn becomes
                the quietest restaurant on the island.
              </p>
            </div>

            <dl className="mt-8 border-t border-ink/15">
              {HOURS.map((entry) => (
                <div key={entry.service} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink/15 py-3">
                  <dt className="text-[15px] text-ink">{entry.service}</dt>
                  <dd className="label text-ink/55">
                    {entry.time} <span className="text-ink/35">· {entry.days}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-5 md:mt-20">
            <Image
              src="/images/lobby.jpg"
              alt="Afternoon light in the lobby lounge where tea is served"
              width={1536}
              height={1024}
              className="aspect-[4/3] w-full object-cover"
            />
            <p className="label mt-3 text-ink/45">Fig. 03 — Afternoon tea, The Library</p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7">
            <Image
              src="/images/dining.jpg"
              alt="The pass at Ìtàn during evening service"
              width={1536}
              height={1024}
              className="aspect-[3/2] w-full object-cover"
            />
            <p className="label mt-3 text-ink/45">Fig. 04 — The pass, 19:10</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink/20 pb-6">
          <FigureLabel n="05">The menu</FigureLabel>
          <p className="label text-ink/45">Prices in naira · service charge not included</p>
        </div>
        <div className="mt-10 max-w-4xl">
          <MenuTabs />
        </div>
        <p className="mt-8 max-w-xl text-xs leading-relaxed text-ink/50">
          The menu changes with the market each fortnight. Prices are in Nigerian naira and exclude
          service charge — the kitchen will always tell you what is good that night.
        </p>
      </section>

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <FigureLabel n="06">Reserve a table</FigureLabel>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
              Tables are held for <em className="italic">fifteen</em> minutes.
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink/70">
              Open to residents and visitors alike. For parties of nine or more, or for the chef&apos;s
              table, please call the restaurant directly.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-ink/70">
              <li>
                <a href={HOTEL.phoneHref} className="transition-colors hover:text-gold">
                  {HOTEL.phone}
                </a>
              </li>
              <li>
                <a
                  href={HOTEL.whatsappHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-gold"
                >
                  WhatsApp {HOTEL.whatsapp}
                </a>
              </li>
              <li>
                <a href={`mailto:${HOTEL.dining}`} className="transition-colors hover:text-gold">
                  {HOTEL.dining}
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
            <DiningForm />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-ivory px-5 py-20 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <p className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] lg:col-span-8">
            Dinner tastes better after a <em className="italic">swim</em> on level nine.
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/reservations"
              className="label border border-gold bg-gold px-7 py-4 text-ink transition-colors hover:bg-transparent hover:text-gold"
            >
              Book a room
            </Link>
            <Link
              href="/experiences"
              className="label group inline-flex items-center gap-2 border border-ink/30 px-7 py-4 transition-colors hover:border-gold hover:text-gold"
            >
              The Ninth rooftop
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
