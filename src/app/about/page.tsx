import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FigureLabel, Reveal } from "@/components/section";
import { HOTEL } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story, philosophy and architecture of THE WESTMERE — a contemporary luxury hotel built in Victoria Island, Lagos, and opened in 2019.",
};

const HIGHLIGHTS = [
  { value: "84", label: "Rooms and suites" },
  { value: "2019", label: "Year opened" },
  { value: "9", label: "Floors above the island" },
  { value: "6", label: "Treatment rooms" },
  { value: "24h", label: "Studio gym access" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        figure="01"
        label="About the Westmere"
        title={
          <>
            Built for the <em className="italic">long</em> stay.
          </>
        }
        lede="THE WESTMERE is an independent hotel on Ojemai Street, Victoria Island — designed, built and run by people who live in Lagos and travel often enough to know what is missing."
        image="/images/lobby.jpg"
        alt="Lobby lounge of THE WESTMERE with smoked oak panelling and brass lamps"
      />

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <FigureLabel n="02">Our story</FigureLabel>
            <p className="mt-6 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.3]">
              We began with a complaint: that Lagos had beautiful hotels and almost no hotels you
              could actually <em className="italic">live</em> in for a week.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-5 text-[15px] leading-relaxed text-ink/70">
              <p>
                The site on Ojemai Street was a low warehouse when we found it in 2016. What it had
                was light — northern light in the morning, and a clear line to the lagoon from the
                upper floors. We kept the footprint, raised the building, and wrapped the west
                elevation in bronze fins that cut the worst of the afternoon sun without closing
                the view.
              </p>
              <p>
                Construction took three years. The travertine came from two quarries, the oak was
                milled in Ibadan, and the woven pendants in the lobby were made by a co-operative in
                Abeokuta over eleven weeks. Nothing in the building arrives from a catalogue.
              </p>
              <p>
                The hotel opened in March 2019 with forty keys and a restaurant with no name. Ìtàn —
                “story” — came from the chef, on the second night of service, when a guest asked what
                the menu was about.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <Image
              src="/images/hero-facade.jpg"
              alt="Bronze fin facade of THE WESTMERE at blue hour"
              width={1536}
              height={1024}
              className="aspect-[3/2] w-full object-cover"
            />
            <p className="label mt-3 text-ink/45">Fig. 03 — West elevation at dusk</p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5 md:mt-16">
            <Image
              src="/images/terrace.jpg"
              alt="Level nine terrace with filament lighting"
              width={1536}
              height={1024}
              className="aspect-[4/3] w-full object-cover"
            />
            <p className="label mt-3 text-ink/45">Fig. 04 — Level nine, before service</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-ivory sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <FigureLabel n="05" className="text-ivory/70">
          Philosophy
        </FigureLabel>
        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.18]">
              <em className="italic">“Hospitality is attention without interruption.”</em>
            </p>
            <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-ivory/70">
              We train for anticipation, not ceremony. A host should know that you take coffee
              before breakfast, that your meeting runs late, that your flight is at 05:40 — and
              should arrange all of it without ever making a performance of it. The measure of a
              good stay is that you never had to ask twice.
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <ul>
              {[
                "One host assigned to each stay, from booking to departure",
                "Rooms prepared to your preferences before arrival",
                "Kitchen open to residents until 23:00, and after on request",
                "Every colleague on the floor empowered to solve a problem on the spot",
              ].map((item) => (
                <li key={item} className="border-t border-ivory/20 py-4 text-sm text-ivory/75 last:border-b">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-sand px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <FigureLabel n="06">At a glance</FigureLabel>
          <p className="label text-ink/45">{HOTEL.established} · Victoria Island, Lagos</p>
        </div>
        <dl className="mt-10 grid gap-px border-t border-ink/20 sm:grid-cols-3 lg:grid-cols-5">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="border-b border-ink/20 py-8 lg:border-r lg:pr-6 lg:last:border-r-0">
              <dt className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none">{item.value}</dt>
              <dd className="label mt-4 text-ink/55">{item.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <FigureLabel n="07">Architecture & interiors</FigureLabel>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
              Charcoal, travertine, oak, <em className="italic">brass</em>.
            </h2>
            <div className="mt-6 max-w-md space-y-4 text-[15px] leading-relaxed text-ink/70">
              <p>
                The material palette is deliberately short. Dark stone at the base so the building
                sits into its street; ivory travertine through the public floors so the light
                bounces; smoked oak and brass in the rooms so that everything you touch is warm.
              </p>
              <p>
                Interiors were designed with the architecture, not after it — which is why the
                corridors are narrow and the lobbies are not, and why the lift lobby on every floor
                smells faintly of the same candle.
              </p>
            </div>
            <Link
              href="/gallery"
              className="label group mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 transition-colors hover:text-gold"
            >
              See the gallery
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/images/bath.jpg"
                alt="Travertine bathroom with brass fittings"
                width={1536}
                height={1024}
                className="aspect-[3/4] w-full object-cover"
              />
              <Image
                src="/images/suite-junior.jpg"
                alt="Junior Suite with oak screen and ivory linen"
                width={1536}
                height={1024}
                className="mt-10 aspect-[3/4] w-full object-cover"
              />
            </div>
            <p className="label mt-3 text-right text-ink/45">Fig. 08 — Materials in place</p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-ivory px-5 py-20 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <p className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] lg:col-span-8">
            Come and see whether we are <em className="italic">right</em>.
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/reservations"
              className="label border border-gold bg-gold px-7 py-4 text-ink transition-colors hover:bg-transparent hover:text-gold"
            >
              Reserve a room
            </Link>
            <Link
              href="/contact"
              className="label border border-ink/30 px-7 py-4 transition-colors hover:border-gold hover:text-gold"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
