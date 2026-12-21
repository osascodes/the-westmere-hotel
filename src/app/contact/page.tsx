import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { LagosMap } from "@/components/lagos-map";
import { PageHero } from "@/components/page-hero";
import { FigureLabel, Reveal } from "@/components/section";
import { HOTEL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact THE WESTMERE Lagos — address in Victoria Island, telephone and email, departmental contacts, hotel information and an enquiry form.",
};

const DEPARTMENTS = [
  { label: "Reservations", value: HOTEL.reservations, href: `mailto:${HOTEL.reservations}` },
  { label: "Dining, Ìtàn", value: HOTEL.dining, href: `mailto:${HOTEL.dining}` },
  { label: "Meetings & events", value: HOTEL.events, href: `mailto:${HOTEL.events}` },
  { label: "General", value: HOTEL.email, href: `mailto:${HOTEL.email}` },
];

const INFORMATION = [
  ["Check-in", `From ${HOTEL.checkIn}`],
  ["Check-out", `Until ${HOTEL.checkOut}`],
  ["Airport", HOTEL.airport],
  ["Parking", "Valet and self-park, complimentary for residents"],
  ["Children", "Welcome; cots and extra beds on request"],
  ["Pets", "Not accommodated, except registered assistance animals"],
  ["Currency", "Nigerian naira (₦); cards accepted"],
  ["Wi-Fi", "Complimentary throughout the building"],
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        figure="01"
        label="Contact"
        title={
          <>
            Find us on <em className="italic">Ojemai</em> Street.
          </>
        }
        lede="Victoria Island, Lagos — five minutes from the lagoon crossing, thirty-five from the airport. The front desk answers within three rings, day or night."
        image="/images/hero-facade.jpg"
        alt="Arrival court and entrance canopy of THE WESTMERE at dusk"
      />

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <FigureLabel n="02">The hotel</FigureLabel>
            <address className="mt-6 not-italic font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.35]">
              {HOTEL.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <ul className="mt-8 space-y-3 border-t border-ink/15 pt-6 text-[15px]">
              <li className="flex flex-wrap items-baseline justify-between gap-3">
                <span className="label text-ink/50">Telephone</span>
                <a href={HOTEL.phoneHref} className="transition-colors hover:text-gold">
                  {HOTEL.phone}
                </a>
              </li>
              <li className="flex flex-wrap items-baseline justify-between gap-3">
                <span className="label text-ink/50">WhatsApp</span>
                <a
                  href={HOTEL.whatsappHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-gold"
                >
                  {HOTEL.whatsapp}
                </a>
              </li>
              <li className="flex flex-wrap items-baseline justify-between gap-3">
                <span className="label text-ink/50">Email</span>
                <a href={`mailto:${HOTEL.email}`} className="transition-colors hover:text-gold">
                  {HOTEL.email}
                </a>
              </li>
            </ul>

            <p className="label mt-8 border-t border-ink/15 pt-6 text-ink/45">
              Front desk staffed 24 hours
            </p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-4">
            <FigureLabel n="03">Direct lines</FigureLabel>
            <ul className="mt-6">
              {DEPARTMENTS.map((item) => (
                <li key={item.label} className="border-t border-ink/15 py-4 last:border-b">
                  <p className="label text-ink/50">{item.label}</p>
                  <a
                    href={item.href}
                    className="mt-1 block font-display text-xl transition-colors hover:text-gold"
                  >
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>

            <p className="label mt-8 text-ink/45">Enquiries answered within one working day</p>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-3 lg:col-start-10">
            <FigureLabel n="04">Getting here</FigureLabel>
            <p className="mt-6 text-[15px] leading-relaxed text-ink/70">
              From Murtala Muhammed International, take the Epe–Lekki corridor west and cross at
              the Third Mainland bridge — usually thirty-five minutes outside rush hour.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/70">
              Drivers met at arrivals with a name card; ask for the Westmere desk inside the
              terminal.
            </p>
            <Link
              href="/reservations"
              className="label group mt-7 inline-flex items-center gap-2 border-b border-gold pb-1 transition-colors hover:text-gold"
            >
              Reserve a stay
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <LagosMap className="w-full" />
            <p className="label mt-4 text-ink/45">Fig. 05 — Schematic map, not to scale</p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
            <FigureLabel n="06">Useful information</FigureLabel>
            <dl className="mt-6">
              {INFORMATION.map(([label, value]) => (
                <div key={label} className="border-t border-ink/20 py-3.5 last:border-b">
                  <dt className="label text-ink/50">{label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink/70">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <FigureLabel n="07">Send an enquiry</FigureLabel>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.05]">
              Write to us, and we will <em className="italic">write back</em>.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/70">
              Questions about rooms, dining, accessibility or a celebration — one form, read by a
              person in the reservations office rather than a queue.
            </p>
            <p className="label mt-6 text-ink/45">Replies within one working day</p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
