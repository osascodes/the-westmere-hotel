import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BookingBar } from "@/components/booking-bar";
import { HomeHero } from "@/components/home-hero";
import { LagosMap } from "@/components/lagos-map";
import { RoomIndex } from "@/components/room-index";
import { FigureLabel, Reveal, Rule } from "@/components/section";
import { Testimonials } from "@/components/testimonials";
import { GALLERY, HOTEL, MENU, OFFERS, ROOMS } from "@/lib/data";

const WELLNESS = [
  { n: "01", name: "The Studio", detail: "Technogym floor, free weights, open 24 hours for residents." },
  { n: "02", name: "Level Nine Pool", detail: "25-metre deck pool, travertine surround, service until sunset." },
  { n: "03", name: "The Bathhouse", detail: "Six treatment rooms, steam, and a hammam bench in Nigerian clay." },
  { n: "04", name: "The Quiet Room", detail: "Daybeds, cold towels, and a tea list that changes with the hour." },
];

const EXPERIENCE = [
  { n: "01", name: "The Ninth", detail: "Rooftop bar and pool deck. Small plates, cold wine, city lights until late." },
  { n: "02", name: "Chauffeur", detail: "Airport arrivals met airside by name. Mercedes E-Class or Alphard on request." },
  { n: "03", name: "The Westmere Host", detail: "One person, from booking to departure, holding every detail of your stay." },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section id="reserve" className="scroll-mt-32 bg-ivory px-5 pt-14 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <FigureLabel n="02">Reserve your stay</FigureLabel>
          <p className="label text-ink/45">Best rate guaranteed when you book direct</p>
        </div>
        <div className="mt-5">
          <BookingBar />
        </div>
      </section>

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <FigureLabel n="03">The hotel</FigureLabel>
            <h2 className="mt-6 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.03]">
              A city hotel built for <em className="italic">long</em> stays and quiet mornings.
            </h2>
            <div className="mt-7 max-w-md space-y-4 text-[15px] leading-relaxed text-ink/70">
              <p>
                THE WESTMERE opened in 2019 on Ojemai Street, a short walk from the water and a
                shorter one from the business district. Eighty-four keys, one restaurant, and a
                ninth floor given to a pool and a bar.
              </p>
              <p>
                The building is deliberately quiet: bronze fins that cut the afternoon glare,
                travertine that holds the cool, and rooms that face away from the noise of the
                island. What happens inside them is the point.
              </p>
            </div>
            <Link
              href="/about"
              className="label group mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 text-ink transition-colors hover:text-gold"
            >
              Our story
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="relative lg:col-span-6 lg:col-start-7 lg:-mr-10">
            <Image
              src="/images/lobby.jpg"
              alt="The Westmere lobby lounge with smoked oak, ivory linen and brass lamps"
              width={1536}
              height={1024}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute -bottom-7 left-6 hidden w-56 border-t border-gold bg-ivory px-4 py-4 lg:block">
              <p className="label text-gold">Fig. 04</p>
              <p className="mt-2 text-sm leading-snug text-ink/70">The lobby lounge, 18:00</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory px-5 pb-20 sm:px-8 sm:pb-24 lg:px-10 lg:pb-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-ink/15 pt-10">
          <FigureLabel n="05">Rooms & suites</FigureLabel>
          <Link
            href="/rooms"
            className="label group inline-flex items-center gap-2 text-ink transition-colors hover:text-gold"
          >
            All accommodation
            <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.03]">
          Five ways to stay, each one <em className="italic">proportioned</em> differently.
        </h2>
        <div className="mt-12">
          <RoomIndex rooms={ROOMS} />
        </div>
      </section>

      <section className="hero-flush relative overflow-hidden bg-ink text-ivory">
        <Image
          src="/images/terrace.jpg"
          alt="The rooftop terrace set for an evening reception above Lagos"
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div aria-hidden className="absolute inset-0 bg-ink/65" />
        <div className="relative px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <FigureLabel n="06" className="text-ivory/70">
            The experience
          </FigureLabel>
          <p className="mt-8 max-w-4xl font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.15]">
            <em className="italic">
              “Everything arranged before you thought to ask — and nothing else in the way.”
            </em>
          </p>

          <div className="mt-14 grid gap-px border-t border-ivory/20 sm:grid-cols-3">
            {EXPERIENCE.map((item, index) => (
              <Reveal
                key={item.name}
                delay={index * 0.08}
                className={`border-b border-ivory/20 py-8 sm:border-b-0 sm:pr-8 ${
                  index > 0 ? "sm:border-l sm:border-ivory/20 sm:pl-8" : ""
                }`}
              >
                <p className="label text-gold">{item.n}</p>
                <h3 className="mt-4 font-display text-3xl">{item.name}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/70">{item.detail}</p>
              </Reveal>
            ))}
          </div>

          <Link
            href="/experiences"
            className="label group mt-12 inline-flex items-center gap-2 border-b border-gold pb-1 text-ivory transition-colors hover:text-gold"
          >
            All experiences
            <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <Image
                src="/images/dining.jpg"
                alt="Ìtàn dining room at night with brass pendants and oak tables"
                width={1536}
                height={1024}
                className="aspect-[5/4] w-full object-cover"
              />
              <span className="label absolute left-4 top-4 bg-ivory px-3 py-1.5 text-ink">
                Ìtàn · Level 2
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <FigureLabel n="07">Dining</FigureLabel>
            <h2 className="mt-6 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.03]">
              Ìtàn — a kitchen that <em className="italic">reads</em> the market.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/70">
              Chef Amaka Bassey cooks contemporary Nigerian food with a French brigade behind her:
              charcoal, palm oil, and a fortnightly menu written around what the Lagos markets
              actually have that week.
            </p>

            <ul className="mt-8">
              {MENU[1].dishes.slice(0, 3).map((dish) => (
                <li
                  key={dish.name}
                  className="flex items-baseline justify-between gap-6 border-t border-ink/15 py-3.5 last:border-b"
                >
                  <span className="text-[15px] text-ink">
                    {dish.name}
                    <span className="block text-xs text-ink/50">{dish.detail}</span>
                  </span>
                  <span className="label shrink-0 text-gold">₦{dish.price.toLocaleString("en-NG")}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/dining"
                className="label group inline-flex items-center gap-2 border-b border-gold pb-1 transition-colors hover:text-gold"
              >
                The restaurant & menu
                <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <p className="label text-ink/45">Dinner 18:30 – 23:00</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <FigureLabel n="08">Wellness</FigureLabel>
            <h2 className="mt-6 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.03]">
              Water, weight, <em className="italic">and</em> stillness.
            </h2>
            <ul className="mt-8">
              {WELLNESS.map((item) => (
                <li key={item.name} className="border-t border-ink/15 py-4 last:border-b">
                  <div className="flex items-baseline gap-4">
                    <span className="label text-gold">{item.n}</span>
                    <div>
                      <p className="font-display text-2xl leading-none">{item.name}</p>
                      <p className="mt-2 text-sm text-ink/60">{item.detail}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href="/wellness"
              className="label group mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 transition-colors hover:text-gold"
            >
              Wellness at the Westmere
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="relative lg:col-span-6 lg:col-start-7">
            <Image
              src="/images/pool.jpg"
              alt="Rooftop pool at golden hour with travertine deck"
              width={1536}
              height={1024}
              className="aspect-[4/3] w-full object-cover"
            />
            <Image
              src="/images/bath.jpg"
              alt="Freestanding stone tub in a travertine bathroom"
              width={1536}
              height={1024}
              className="absolute -bottom-10 left-4 hidden w-48 border-8 border-sand object-cover shadow-none sm:block lg:-left-16 lg:w-60"
            />
            <p className="label mt-4 text-right text-ink/45">Fig. 09 — Level nine, 17:40</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <FigureLabel n="09">The building</FigureLabel>
          <Link
            href="/gallery"
            className="label group inline-flex items-center gap-2 transition-colors hover:text-gold"
          >
            Open the gallery
            <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="hide-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
          {GALLERY.slice(0, 7).map((item) => (
            <Link
              key={`${item.figure}-${item.caption}`}
              href="/gallery"
              className="group relative w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw]"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={1536}
                  height={1024}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25" />
              </div>
              <p className="label mt-3 flex items-baseline gap-3 text-ink/60">
                <span className="text-gold">{item.figure}</span>
                {item.caption}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-ivory px-5 pb-20 sm:px-8 sm:pb-24 lg:px-10 lg:pb-28">
        <Rule className="bg-ink/15" />
        <div className="flex flex-wrap items-baseline justify-between gap-4 pt-8">
          <FigureLabel n="10">Offers</FigureLabel>
          <Link
            href="/offers"
            className="label group inline-flex items-center gap-2 transition-colors hover:text-gold"
          >
            All offers
            <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {OFFERS.slice(0, 4).map((offer, index) => (
            <Reveal
              key={offer.slug}
              delay={index * 0.06}
              className={index % 2 === 1 ? "md:mt-16" : ""}
            >
              <Link href="/offers" className="group block">
                <div className="relative overflow-hidden">
                  <Image
                    src={offer.image.src}
                    alt={offer.image.alt}
                    width={1536}
                    height={1024}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="label absolute left-0 top-0 bg-ivory px-3 py-2 text-gold">
                    Fig. {offer.figure}
                  </span>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-4">
                  <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.25rem)] leading-none transition-colors group-hover:text-gold">
                    {offer.name}
                  </h3>
                  <span className="label shrink-0 text-ink">{offer.price}</span>
                </div>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/60">
                  {offer.description}
                </p>
                <p className="label mt-3 text-ink/40">{offer.unit}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-ivory sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ivory/20 pb-8">
          <FigureLabel n="11" className="text-ivory/70">
            Guest book
          </FigureLabel>
          <p className="label text-ivory/45">Selected notes from recent stays</p>
        </div>
        <div className="mt-12">
          <Testimonials />
        </div>
      </section>

      <section className="bg-sand px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <FigureLabel n="12">Location</FigureLabel>
            <h2 className="mt-6 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.03]">
              Victoria Island, <em className="italic">between</em> lagoon and sea.
            </h2>

            <address className="mt-8 not-italic text-[15px] leading-relaxed text-ink/70">
              {HOTEL.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <ul className="mt-6 space-y-2 text-[15px] text-ink/70">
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
                <a href={`mailto:${HOTEL.email}`} className="transition-colors hover:text-gold">
                  {HOTEL.email}
                </a>
              </li>
            </ul>

            <dl className="mt-8 border-t border-ink/15 pt-5 text-sm">
              <div className="flex justify-between gap-6 border-b border-ink/15 py-2.5">
                <dt className="label text-ink/50">Airport</dt>
                <dd className="max-w-[60%] text-right text-ink/70">{HOTEL.airport}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-ink/15 py-2.5">
                <dt className="label text-ink/50">Check-in</dt>
                <dd className="text-ink/70">{HOTEL.checkIn} · Checkout {HOTEL.checkOut}</dd>
              </div>
            </dl>

            <Link
              href="/contact"
              className="label group mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 transition-colors hover:text-gold"
            >
              Directions & contact
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <LagosMap className="w-full" />
            <p className="label mt-4 text-ink/45">
              Fig. 13 — Schematic map, not to scale
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-ivory/15 bg-ink px-5 py-24 text-ivory sm:px-8 lg:px-10 lg:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FigureLabel n="13" className="text-ivory/70">
              Reservations
            </FigureLabel>
            <p className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1]">
              Your room is <em className="italic">waiting</em> on Ojemai Street.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/reservations"
              className="label border border-gold px-7 py-4 text-gold transition-colors duration-300 hover:bg-gold hover:text-ink"
            >
              Reserve a room
            </Link>
            <a
              href={HOTEL.phoneHref}
              className="label border border-ivory/35 px-7 py-4 transition-colors duration-300 hover:border-ivory"
            >
              Call the hotel
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
