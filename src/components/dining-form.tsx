"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { diningSchema, type DiningValues } from "@/lib/schemas";
import { HOTEL, HOURS } from "@/lib/data";
import { SelectField, TextField } from "@/components/form-fields";

const SITTINGS = [
  { value: "", label: "Select a sitting" },
  ...HOURS.filter((entry) => entry.service !== "Afternoon tea").map((entry) => ({
    value: `${entry.service} ${entry.time}`,
    label: `${entry.service} — ${entry.time}`,
  })),
];

const PARTY = [
  { value: "", label: "Party size" },
  ...["1", "2", "3", "4", "5", "6", "7", "8"].map((value) => ({
    value,
    label: `${value} ${value === "1" ? "guest" : "guests"}`,
  })),
  { value: "9+", label: "9 or more — please call" },
];

export function DiningForm() {
  const [confirmed, setConfirmed] = useState<DiningValues | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DiningValues>({ resolver: zodResolver(diningSchema), mode: "onBlur" });

  const onSubmit = (values: DiningValues) => setConfirmed(values);

  return (
    <div>
      {confirmed ? (
        <div role="status" className="border border-ink/20 p-6 sm:p-8">
          <p className="label text-gold">Table requested</p>
          <p className="mt-4 font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">
            {confirmed.name}, a table for {confirmed.party} on {confirmed.date} at{" "}
            {confirmed.time.split(" ")[1]}.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink/60">
            Thank you — we have your request and will confirm the table by email within a few
            hours. Reservations are held for fifteen minutes past the sitting. To change or cancel,
            call{" "}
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
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              reset();
            }}
            className="label mt-6 border border-ink/30 px-6 py-3 transition-colors hover:border-gold hover:text-gold"
          >
            Book another table
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
          <TextField label="Name" autoComplete="name" error={errors.name?.message} {...register("name")} />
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
          <TextField label="Date" type="date" error={errors.date?.message} {...register("date")} />
          <SelectField label="Sitting" options={SITTINGS} error={errors.time?.message} {...register("time")} />
          <SelectField label="Party" options={PARTY} error={errors.party?.message} {...register("party")} />
          <div className="sm:col-span-2">
            <TextField
              label="Dietary notes (optional)"
              placeholder="Allergies, celebrations, seating preference"
              error={errors.notes?.message}
              {...register("notes")}
            />
          </div>
          <div className="sm:col-span-2 flex flex-wrap items-center gap-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="label bg-ink px-8 py-4 text-ivory transition-colors duration-300 hover:bg-gold hover:text-ink disabled:opacity-60"
            >
              {isSubmitting ? "Holding table…" : "Request a table"}
            </button>
            <p className="text-xs text-ink/45">Confirmation by email within a few hours.</p>
          </div>
        </form>
      )}
    </div>
  );
}
