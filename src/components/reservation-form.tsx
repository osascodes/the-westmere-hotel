"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { SelectField, TextAreaField, TextField } from "@/components/form-fields";
import { FigureLabel } from "@/components/section";
import { HOTEL, ROOMS, getRoom, naira } from "@/lib/data";
import { reservationSchema, type ReservationValues } from "@/lib/schemas";

export type BookingInitial = {
  checkIn: string;
  checkOut: string;
  guests: string;
  rooms: string;
  room: string;
};

const dayAfter = (offset: number) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
};

const formatDate = (value?: string) =>
  value
    ? new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

const ROOM_OPTIONS = [
  { value: "any", label: "Any available — Deluxe and above" },
  ...ROOMS.map((room) => ({ value: room.slug, label: `${room.name} — ${naira(room.price)}` })),
];

const makeReference = () => `WM-${Date.now().toString(36).slice(-5).toUpperCase()}`;

export function ReservationForm({ initial }: { initial: BookingInitial }) {
  const [confirmed, setConfirmed] = useState<{ reference: string; total: number } | null>(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ReservationValues>({
    resolver: zodResolver(reservationSchema),
    mode: "onBlur",
    defaultValues: initial,
  });

  const values = useWatch({ control });
  const room = values.room && values.room !== "any" ? getRoom(values.room) : undefined;
  const rate = room ? room.price : ROOMS[0].price;
  const roomsCount = Number(values.rooms) || 1;
  const nights =
    values.checkIn && values.checkOut
      ? Math.max(
          1,
          Math.round(
            (new Date(`${values.checkOut}T00:00:00`).getTime() -
              new Date(`${values.checkIn}T00:00:00`).getTime()) /
              86_400_000,
          ),
        )
      : 1;
  const subtotal = rate * nights * roomsCount;
  const vat = Math.round(subtotal * 0.075);
  const total = subtotal + vat;

  const onSubmit = () => {
    setConfirmed({ reference: makeReference(), total });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (confirmed) {
    return (
      <div className="border-t-2 border-ink pt-8" role="status">
        <p className="label flex items-center gap-3 text-gold">
          <Check size={15} strokeWidth={1.8} /> Reservation request received
        </p>
        <h2 className="mt-6 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">
          Thank you, {values.firstName}. Your reference is{" "}
          <em className="italic text-gold">{confirmed.reference}</em>.
        </h2>

        <dl className="mt-10 grid gap-x-10 gap-y-0 sm:grid-cols-2">
          {[
            ["Room", room ? room.name : "Any available — Deluxe and above"],
            ["Dates", `${formatDate(values.checkIn)} → ${formatDate(values.checkOut)}`],
            ["Nights", `${nights}`],
            ["Guests", `${values.guests} guest${values.guests === "1" ? "" : "s"}`],
            ["Rooms", `${values.rooms}`],
            ["Estimated total", `${naira(confirmed.total)} incl. 7.5% VAT`],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-6 border-b border-ink/15 py-3">
              <dt className="label text-ink/50">{label}</dt>
              <dd className="text-right text-[15px] text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 max-w-2xl border-l-2 border-gold bg-sand/60 px-6 py-5 text-sm leading-relaxed text-ink/70">
          <p>
            A copy of this request has been sent to{" "}
            <span className="text-ink">{values.email}</span>. Our reservations team replies within
            24 hours with availability, a confirmed rate, and cancellation terms — nothing is
            charged until you approve the booking. To speak to someone now, call{" "}
            <a href={HOTEL.phoneHref} className="text-ink underline underline-offset-4">
              {HOTEL.phone}
            </a>{" "}
            or message us on WhatsApp at{" "}
            <a
              href={HOTEL.whatsappHref}
              target="_blank"
              rel="noreferrer noopener"
              className="text-ink underline underline-offset-4"
            >
              {HOTEL.whatsapp}
            </a>
            .
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setConfirmed(null)}
            className="label border border-ink/30 px-7 py-4 transition-colors hover:border-gold hover:text-gold"
          >
            Make another enquiry
          </button>
          <Link
            href="/rooms"
            className="label bg-ink px-7 py-4 text-ivory transition-colors hover:bg-gold hover:text-ink"
          >
            Browse rooms
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="lg:col-span-7">
        <FigureLabel n="02">Stay details</FigureLabel>
        <div className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          <TextField label="Check-in" type="date" error={errors.checkIn?.message} {...register("checkIn")} />
          <TextField label="Check-out" type="date" error={errors.checkOut?.message} {...register("checkOut")} />
          <SelectField
            label="Guests"
            options={["1", "2", "3", "4"].map((value) => ({
              value,
              label: `${value} guest${value === "1" ? "" : "s"}`,
            }))}
            error={errors.guests?.message}
            {...register("guests")}
          />
          <SelectField
            label="Rooms"
            options={["1", "2", "3"].map((value) => ({ value, label: value }))}
            error={errors.rooms?.message}
            {...register("rooms")}
          />
          <div className="sm:col-span-2">
            <SelectField
              label="Room category"
              options={ROOM_OPTIONS}
              error={errors.room?.message}
              {...register("room")}
            />
          </div>
        </div>

        <div className="mt-12 border-t border-ink/15 pt-8">
          <FigureLabel n="03">Guest details</FigureLabel>
          <div className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            <TextField
              label="First name"
              autoComplete="given-name"
              error={errors.firstName?.message}
              {...register("firstName")}
            />
            <TextField
              label="Last name"
              autoComplete="family-name"
              error={errors.lastName?.message}
              {...register("lastName")}
            />
            <TextField
              label="Email address"
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register("email")}
            />
            <TextField
              label="Telephone"
              type="tel"
              autoComplete="tel"
              error={errors.phone?.message}
              {...register("phone")}
            />
            <div className="sm:col-span-2">
              <TextAreaField
                label="Requests (optional)"
                rows={4}
                hint="Arrival time, bedding, celebrations, dietary needs."
                error={errors.requests?.message}
                {...register("requests")}
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="label mt-9 w-full bg-ink px-8 py-5 text-ivory transition-colors duration-300 hover:bg-gold hover:text-ink disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? "Preparing your request…" : "Request this reservation"}
        </button>
        <p className="mt-4 max-w-lg text-xs leading-relaxed text-ink/45">
          Best rate guaranteed · Free cancellation until 48 hours before arrival · No booking fees
        </p>
      </form>

      <aside className="lg:col-span-4 lg:col-start-9">
        <div className="border-t-2 border-ink pt-6 lg:sticky lg:top-44">
          <p className="label text-ink/50">Booking summary</p>

          <div className="mt-5 flex gap-4">
            <Image
              src={(room ?? ROOMS[0]).images[0].src}
              alt=""
              width={384}
              height={288}
              className="aspect-[4/3] w-24 shrink-0 object-cover"
            />
            <div>
              <p className="font-display text-2xl leading-tight">
                {room ? room.name : "Any available room"}
              </p>
              <p className="label mt-1 text-ink/50">
                {room ? `${room.size} · ${room.guests}` : "Deluxe or above, assigned on arrival"}
              </p>
            </div>
          </div>

          <dl className="mt-6 text-sm">
            <div className="flex justify-between gap-4 border-b border-ink/15 py-3">
              <dt className="text-ink/60">Dates</dt>
              <dd className="text-right text-ink">
                {formatDate(values.checkIn)} → {formatDate(values.checkOut)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-ink/15 py-3">
              <dt className="text-ink/60">
                {naira(rate)} × {nights} night{nights === 1 ? "" : "s"} × {roomsCount} room
                {roomsCount === 1 ? "" : "s"}
              </dt>
              <dd className="text-right text-ink">{naira(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-ink/15 py-3">
              <dt className="text-ink/60">VAT (7.5%)</dt>
              <dd className="text-right text-ink">{naira(vat)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-4">
              <dt className="label text-ink">Estimated total</dt>
              <dd className="font-display text-2xl text-ink">{naira(total)}</dd>
            </div>
          </dl>

          <p className="text-xs leading-relaxed text-ink/45">
            Indicative only, in Nigerian naira. Final rates, levies and availability are confirmed
            by the hotel before any booking is held.
          </p>

          <ul className="mt-6 space-y-2 border-t border-ink/15 pt-5 text-xs text-ink/60">
            <li>Check-in from {HOTEL.checkIn} · Check-out by {HOTEL.checkOut}</li>
            <li>Free cancellation until 48 hours before arrival</li>
            <li>Breakfast included with every direct reservation</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
