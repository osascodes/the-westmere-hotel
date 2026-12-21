import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ReservationForm } from "@/components/reservation-form";
import { FigureLabel } from "@/components/section";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Plan a stay at THE WESTMERE Lagos — choose dates, guests and room category, review an estimated total in naira and send a reservation request to our reservations team.",
};

type SearchParams = Promise<{
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  rooms?: string;
  room?: string;
}>;

const dateAfter = (offset: number) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
};

export default async function ReservationsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const initial = {
    checkIn: params.checkIn ?? dateAfter(1),
    checkOut: params.checkOut ?? dateAfter(3),
    guests: params.guests ?? "2",
    rooms: params.rooms ?? "1",
    room: params.room ?? "any",
  };

  return (
    <>
      <PageHero
        figure="01"
        label="Reservations"
        title={
          <>
            Reserve your <em className="italic">stay</em>.
          </>
        }
        lede="Choose your dates and room category, review the estimated total, and send your request. Our reservations team replies within 24 hours with availability and a confirmed rate."
        image="/images/room-executive.jpg"
        alt="Executive Room at THE WESTMERE prepared for an arriving guest"
      />

      <section className="bg-ivory px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-ink/15 pb-6">
          <FigureLabel n="04">Direct reservations</FigureLabel>
          <p className="label text-ink/45">Best rate guaranteed · No booking fees</p>
        </div>

        <ReservationForm initial={initial} />
      </section>
    </>
  );
}
