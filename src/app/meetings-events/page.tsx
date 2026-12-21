import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EventForm } from "@/components/event-form";
import { PageHero } from "@/components/page-hero";
import { FigureLabel, Reveal } from "@/components/section";
import { HOTEL, VENUES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Meetings & Events",
  description:
    "Five event venues at THE WESTMERE Lagos — The Atrium, The Coral Room, The Library, The Terrace and Ìtàn Private Dining — with capacities and an enquiry form.",
};

const FACTS = [
  { value: "5", label: "Event venues" },
  { value: "320 m²", label: "Largest single room" },
  { value: "150", label: "Reception capacity" },
  { value: "120", label: "Theatre capacity" },
];

export default function MeetingsEventsPage() {
  return (
    <>
      <PageHero
        figure="01"
        label="Meetings & events"
        title={
          <>
            Rooms that <em className="italic">behave</em> properly.
          </>
        }
        lede="Five spaces for boards, launches, dinners and weddings — daylight where you want it, blackout where you do not, and a kitchen that can feed all of them at once."
        image="/images/terrace.jpg"
        alt="The rooftop terrace arranged for an evening reception"
      />

      <section className="bg-ivory px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <dl className="grid gap-px border-y border-ink/20 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((fact) => (
            <div key={fact.label} className="border-b border-ink/20 py-8 lg:border-b-0 lg:border-r lg:pr-6 lg:last:border-r-0">
              <dt className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none">{fact.value}</dt>
              <dd className="label mt-4 text-ink/55">{fact.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <FigureLabel n="02">The venues</FigureLabel>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
              Capacities, plainly <em className="italic">stated</em>.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/70">
              All figures are seated or standing maximums with standard staging. We do not double-book
              a floor: if The Atrium is yours, the level is yours.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <caption className="sr-only">Venue capacities at THE WESTMERE</caption>
                <thead>
                  <tr className="border-b-2 border-ink">
                    <th scope="col" className="label pb-3 text-ink/55">Venue</th>
                    <th scope="col" className="label pb-3 text-ink/55">Size</th>
                    <th scope="col" className="label pb-3 text-ink/55">Theatre</th>
                    <th scope="col" className="label pb-3 text-ink/55">Boardroom</th>
                    <th scope="col" className="label pb-3 text-ink/55">Reception</th>
                  </tr>
                </thead>
                <tbody>
                  {VENUES.map((venue) => (
                    <tr key={venue.name} className="border-b border-ink/15 align-top">
                      <th scope="row" className="py-4 pr-4 font-display text-xl font-normal">
                        <span className="label mr-3 text-gold">{venue.figure}</span>
                        {venue.name}
                      </th>
                      <td className="py-4 pr-4 text-sm text-ink/70">{venue.size}</td>
                      <td className="py-4 pr-4 text-sm text-ink/70">{venue.theatre}</td>
                      <td className="py-4 pr-4 text-sm text-ink/70">{venue.boardroom}</td>
                      <td className="py-4 text-sm text-ink/70">{venue.reception}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="mt-6">
              {VENUES.map((venue) => (
                <li key={venue.name} className="border-b border-ink/10 py-2.5 text-sm text-ink/60">
                  <span className="label mr-3 text-ink/45">{venue.figure}</span>
                  <span className="text-ink/75">{venue.name}</span> — {venue.note}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <Image
              src="/images/dining.jpg"
              alt="Ìtàn dining room arranged for a private corporate dinner"
              width={1536}
              height={1024}
              className="aspect-[3/2] w-full object-cover"
            />
            <p className="label mt-3 text-ink/45">Fig. 03 — Corporate dinner, Ìtàn</p>
            <h2 className="mt-8 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1]">
              Corporate, <em className="italic">properly</em> hosted.
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink/70">
              Registration desks, a dedicated router, simultaneous interpretation booths and a
              break menu that is not a tray of sandwiches. Day delegates from ₦85,000 per person;
              residential packages include a room and dinner.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8 lg:mt-20">
            <Image
              src="/images/lobby.jpg"
              alt="Lobby lounge set for a private celebration"
              width={1536}
              height={1024}
              className="aspect-[4/3] w-full object-cover"
            />
            <p className="label mt-3 text-ink/45">Fig. 04 — Private celebration</p>
            <h2 className="mt-8 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1]">
              Weddings and <em className="italic">family</em> occasions.
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink/70">
              The Atrium holds 150 standing with the terrace doors open; the rooftop takes the
              after-party until 01:00. One event per day, so the hotel is never running two
              celebrations at once.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <FigureLabel n="05">Enquiry</FigureLabel>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.05]">
              Tell us what you are <em className="italic">planning</em>.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/70">
              Our events team answers within one working day with availability, a suggested floor
              plan and a costed outline. Nothing is contracted until you have seen it in writing.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-ink/70">
              <li>
                <a href={`mailto:${HOTEL.events}`} className="transition-colors hover:text-gold">
                  {HOTEL.events}
                </a>
              </li>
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
            </ul>
            <p className="label mt-6 text-ink/45">A reply follows within one working day</p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
            <EventForm />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-ivory px-5 py-20 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <p className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] lg:col-span-8">
            Delegate staying the night? <em className="italic">Rooms</em> are held at a reduced rate.
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/rooms"
              className="label border border-gold bg-gold px-7 py-4 text-ink transition-colors hover:bg-transparent hover:text-gold"
            >
              Rooms & suites
            </Link>
            <Link
              href="/contact"
              className="label border border-ink/30 px-7 py-4 transition-colors hover:border-gold hover:text-gold"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
