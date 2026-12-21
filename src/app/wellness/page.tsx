import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FigureLabel, Reveal } from "@/components/section";

export const metadata: Metadata = {
  title: "Wellness",
  description:
    "The Studio gym, the level nine pool, The Bathhouse spa and the Quiet Room at THE WESTMERE Lagos — facilities, opening hours and treatments.",
};

const STUDIO_HOURS = [
  { day: "Monday – Friday", time: "05:30 – 22:00 staffed" },
  { day: "Saturday – Sunday", time: "06:30 – 20:00 staffed" },
  { day: "Residents", time: "24-hour keycard access" },
];

const TREATMENTS = [
  { name: "Westmere Signature", time: "90 min", price: "₦85,000" },
  { name: "Deep Tissue Recovery", time: "60 min", price: "₦62,000" },
  { name: "Hammam & Clay Ritual", time: "75 min", price: "₦74,000" },
  { name: "Express Refresh (face)", time: "30 min", price: "₦38,000" },
];

export default function WellnessPage() {
  return (
    <>
      <PageHero
        figure="01"
        label="Wellness"
        title={
          <>
            Water, weight, <em className="italic">and</em> stillness.
          </>
        }
        lede="Three floors given to the body: a proper gym on level three, a pool deck on level nine, and The Bathhouse in the quiet half of the ground floor."
        image="/images/pool.jpg"
        alt="The rooftop pool at golden hour with travertine deck and loungers"
      />

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Image
              src="/images/pool.jpg"
              alt="Level nine pool deck with loungers overlooking Lagos"
              width={1536}
              height={1024}
              className="aspect-[3/2] w-full object-cover"
            />
            <p className="label mt-3 text-ink/45">Fig. 02 — Level nine, 17:40</p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
            <FigureLabel n="03">Level nine pool</FigureLabel>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.05]">
              Twenty-five metres of still water.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/70">
              A deck pool cut into the travertine surround, heated from October to March and cooled
              through the height of the year. Loungers are set wide apart, towels are folded at the
              towel desk, and service runs from 07:00 until the sun goes down.
            </p>
            <dl className="mt-6 border-t border-ink/15 text-sm">
              {[
                ["Hours", "07:00 – sunset, daily"],
                ["Length", "25 metres, 1.2 – 1.6 m depth"],
                ["Children", "Welcome until 17:00, supervised"],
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

      <section className="bg-ink px-5 py-20 text-ivory sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <FigureLabel n="04" className="text-ivory/70">
              The Studio — level three
            </FigureLabel>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
              A gym you would <em className="italic">actually</em> use.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ivory/70">
              Fourteen stations of Technogym cardio, a full rack of free weights to 40 kg, a
              functional turf lane and a stretching bay with a view down Ojemai Street. Two
              trainers on the floor each morning; sessions can be booked with your host the evening
              before.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["Treadmills ×6", "Rowers ×3", "Assault bikes ×2", "Squat rack", "Free weights", "Yoga & mobility"].map(
                (item) => (
                  <li key={item} className="label border border-ivory/25 px-3 py-2 text-ivory/75">
                    {item}
                  </li>
                ),
              )}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <div className="border-t-2 border-gold pt-6">
              <p className="label text-gold">Opening hours</p>
              <dl className="mt-4">
                {STUDIO_HOURS.map((entry) => (
                  <div key={entry.day} className="flex justify-between gap-6 border-b border-ivory/20 py-3.5">
                    <dt className="text-[15px] text-ivory/80">{entry.day}</dt>
                    <dd className="label text-ivory/60">{entry.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm leading-relaxed text-ivory/60">
                Towels, water and fruit are laid out from 06:00. Equipment can be reserved in
                thirty-minute blocks through your host; walk-ins are always welcome.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <FigureLabel n="05">The Bathhouse</FigureLabel>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.05]">
              Six rooms, one hammam, no clocks.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/70">
              Treatments are built around Nigerian botanicals — shea, black soap, kola nut and
              hibiscus — and delivered by therapists who have been with the hotel since it opened.
              The relaxation lounge serves zobo and cold towels after every treatment.
            </p>
            <Link
              href="/contact"
              className="label group mt-7 inline-flex items-center gap-2 border-b border-gold pb-1 transition-colors hover:text-gold"
            >
              Book a treatment
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-4">
            <Image
              src="/images/bath.jpg"
              alt="Freestanding stone tub in a travertine treatment bathroom"
              width={1536}
              height={1024}
              className="aspect-[3/4] w-full object-cover"
            />
            <p className="label mt-3 text-ink/45">Fig. 06 — Treatment room three</p>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-3">
            <p className="label text-ink/50">Treatment list</p>
            <ul className="mt-4">
              {TREATMENTS.map((item) => (
                <li key={item.name} className="border-t border-ink/20 py-4 last:border-b">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-display text-xl leading-tight">{item.name}</p>
                    <p className="label shrink-0 text-gold">{item.price}</p>
                  </div>
                  <p className="label mt-1 text-ink/45">{item.time}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-ink/45">Prices in naira, per treatment.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FigureLabel n="07">The Quiet Room</FigureLabel>
            <p className="mt-6 font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.1]">
              Daybeds, cold towels, and a tea list that changes <em className="italic">with the hour</em>.
            </p>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink/70">
              Between the pool and the treatment rooms there is a small lounge with six daybeds, no
              music and no telephones. It is the room guests discover on the second day and then
              protect for the rest of the stay.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/reservations"
              className="label border border-gold bg-gold px-7 py-4 text-ink transition-colors hover:bg-transparent hover:text-gold"
            >
              Reserve a room
            </Link>
            <Link
              href="/experiences"
              className="label border border-ink/30 px-7 py-4 transition-colors hover:border-gold hover:text-gold"
            >
              All experiences
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
