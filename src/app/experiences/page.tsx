import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FigureLabel, Reveal } from "@/components/section";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "The Ninth rooftop bar, chauffeured airport transfers, a dedicated Westmere Host and curated Lagos experiences at THE WESTMERE.",
};

const CITY = [
  { time: "09:30", name: "Balogun market with the chef", detail: "Two hours of buying, tasting and arguing about pepper." },
  { time: "12:00", name: "Boat to Tarkwa Bay", detail: "Private launch from the marina, 40 minutes each way." },
  { time: "15:00", name: "Nike Art Gallery, Lekki", detail: "Private viewing arranged with the curator on request." },
  { time: "18:30", name: "Highlife at the rooftop", detail: "Live band on Fridays and Saturdays, until 01:00." },
];

const SERVICES = [
  { n: "01", name: "Airport transfer", detail: "From ₦45,000 each way — Mercedes E-Class or Toyota Alphard, meet-and-greet at arrivals." },
  { n: "02", name: "Laundry & pressing", detail: "Same-day return for items handed in before 09:00; two garments complimentary daily." },
  { n: "03", name: "In-suite dining", detail: "The full Ìtàn menu in your room, until 23:00 and after, by arrangement." },
  { n: "04", name: "Childcare", detail: "Vetted sitters from ₦18,000 per hour, booked through your host." },
  { n: "05", name: "Business centre", detail: "Printing, notarising and a quiet booth on level two, staffed 07:00–21:00." },
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        figure="01"
        label="Experiences"
        title={
          <>
            The city, the sky, <em className="italic">and</em> someone who knows.
          </>
        }
        lede="A rooftop bar, a chauffeur, a host assigned to your stay — and a list of Lagos plans made by people who live here."
        image="/images/terrace.jpg"
        alt="Level nine terrace at dusk set with candlelit tables above Lagos"
      />

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Image
              src="/images/terrace.jpg"
              alt="The Ninth rooftop bar with filament lights and skyline"
              width={1536}
              height={1024}
              className="aspect-[3/2] w-full object-cover"
            />
            <p className="label mt-3 text-ink/45">Fig. 02 — The Ninth, 19:30</p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
            <FigureLabel n="03">The Ninth — rooftop bar</FigureLabel>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.05]">
              Nine floors up, the island <em className="italic">goes quiet</em>.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/70">
              A short list of cold wine, Nigerian gin and small plates, a pool that stays open until
              sunset, and a parapet low enough to see the lagoon properly. Residents have priority
              seating; the rest of the island is welcome after 17:00.
            </p>
            <dl className="mt-6 border-t border-ink/15 text-sm">
              {[
                ["Hours", "16:00 – 01:00, daily"],
                ["Kitchen", "Small plates until 23:30"],
                ["Music", "Resident DJ Thursday – Saturday"],
                ["Dress", "Smart casual after 18:00"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 border-b border-ink/15 py-2.5">
                  <dt className="label text-ink/50">{label}</dt>
                  <dd className="text-right text-ink/70">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="hero-flush relative overflow-hidden bg-ink text-ivory">
        <Image
          src="/images/hero-facade.jpg"
          alt="Hotel entrance canopy at dusk with a waiting chauffeur-driven car"
          fill
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div aria-hidden className="absolute inset-0 bg-ink/70" />
        <div className="relative px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <FigureLabel n="04" className="text-ivory/70">
                Chauffeur-driven
              </FigureLabel>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
                Met at arrivals, <em className="italic">by name</em>.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ivory/70">
                Our drivers wait inside the terminal with a card, take your bags before you reach
                the door, and know which route home is clear at 04:00. Return transfers are
                scheduled backwards from your flight, not from a shift pattern.
              </p>
              <Link
                href="/contact"
                className="label group mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 transition-colors hover:text-gold"
              >
                Arrange a transfer
                <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
              <ul>
                {SERVICES.map((item) => (
                  <li key={item.name} className="border-t border-ivory/20 py-5 last:border-b">
                    <div className="flex items-baseline gap-5">
                      <span className="label text-gold">{item.n}</span>
                      <div>
                        <p className="font-display text-2xl leading-none">{item.name}</p>
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-ivory/65">{item.detail}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-sand px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <FigureLabel n="05">Lagos, by design</FigureLabel>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.05]">
              Four plans that <em className="italic">always</em> work.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/70">
              Your host will book, brief the driver and send you a single message in the morning.
              Change any of it — these are starting points, not itineraries.
            </p>
            <Link
              href="/contact"
              className="label group mt-7 inline-flex items-center gap-2 border-b border-gold pb-1 transition-colors hover:text-gold"
            >
              Plan something with your host
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
            <ul>
              {CITY.map((item) => (
                <li
                  key={item.name}
                  className="grid gap-2 border-t border-ink/20 py-6 last:border-b sm:grid-cols-12 sm:gap-6"
                >
                  <p className="label text-gold sm:col-span-2">{item.time}</p>
                  <div className="sm:col-span-10">
                    <p className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight">{item.name}</p>
                    <p className="mt-1 text-sm text-ink/60">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <Image
              src="/images/pool.jpg"
              alt="Poolside loungers on level nine"
              width={1536}
              height={1024}
              className="aspect-[3/2] w-full object-cover"
            />
            <p className="label mt-3 text-ink/45">Fig. 06 — Poolside, 16:20</p>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-6 md:mt-14">
            <Image
              src="/images/lobby.jpg"
              alt="The lobby lounge, where a host greets arriving guests"
              width={1536}
              height={1024}
              className="aspect-[3/2] w-full object-cover"
            />
            <p className="label mt-3 text-ink/45">Fig. 07 — Your host, ground floor</p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-ivory px-5 py-20 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <p className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] lg:col-span-8">
            Every stay comes with <em className="italic">one person</em> who holds the details.
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/reservations"
              className="label border border-gold bg-gold px-7 py-4 text-ink transition-colors hover:bg-transparent hover:text-gold"
            >
              Reserve
            </Link>
            <Link
              href="/gallery"
              className="label border border-ink/30 px-7 py-4 transition-colors hover:border-gold hover:text-gold"
            >
              See the gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
