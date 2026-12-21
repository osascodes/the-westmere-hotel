"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { eventSchema, type EventValues } from "@/lib/schemas";
import { HOTEL, VENUES } from "@/lib/data";
import { SelectField, TextAreaField, TextField } from "@/components/form-fields";

const EVENT_TYPES = [
  { value: "", label: "Select an event type" },
  { value: "conference", label: "Conference or summit" },
  { value: "board", label: "Board or management meeting" },
  { value: "corporate", label: "Corporate dinner or launch" },
  { value: "wedding", label: "Wedding or private celebration" },
  { value: "private", label: "Private party" },
];

const makeReference = () => `WM-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

export function EventForm() {
  const [reference, setReference] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EventValues>({ resolver: zodResolver(eventSchema), mode: "onBlur" });

  const onSubmit = () => {
    setReference(makeReference());
  };

  return (
    <div>
      {reference ? (
        <div role="status" className="border border-ink/20 p-6 sm:p-8">
          <p className="label text-gold">Enquiry received</p>
          <p className="mt-4 font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">
            Thank you — your enquiry has been noted under reference{" "}
            <em className="italic text-gold">{reference}</em>.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/60">
            Our events team will reply within one working day with availability, a suggested floor
            plan and a costed outline. For anything urgent, call{" "}
            <a href={HOTEL.phoneHref} className="text-ink underline underline-offset-4">
              {HOTEL.phone}
            </a>
            , message us on WhatsApp at{" "}
            <a
              href={HOTEL.whatsappHref}
              target="_blank"
              rel="noreferrer noopener"
              className="text-ink underline underline-offset-4"
            >
              {HOTEL.whatsapp}
            </a>
            , or write to{" "}
            <a href={`mailto:${HOTEL.events}`} className="text-ink underline underline-offset-4">
              {HOTEL.events}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setReference(null);
              reset();
            }}
            className="label mt-6 border border-ink/30 px-6 py-3 transition-colors hover:border-gold hover:text-gold"
          >
            Start another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
          <TextField label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
          <TextField
            label="Work email"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />
          <TextField
            label="Organisation"
            autoComplete="organization"
            error={errors.organisation?.message}
            {...register("organisation")}
          />
          <TextField
            label="Telephone"
            type="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register("phone")}
          />
          <SelectField
            label="Event type"
            options={EVENT_TYPES}
            error={errors.eventType?.message}
            {...register("eventType")}
          />
          <TextField label="Preferred date" type="date" error={errors.date?.message} {...register("date")} />
          <TextField
            label="Expected guests"
            type="number"
            min={1}
            inputMode="numeric"
            error={errors.guests?.message}
            {...register("guests", { valueAsNumber: true })}
          />
          <SelectField
            label="Preferred venue (optional)"
            options={[{ value: "", label: "No preference" }, ...VENUES.map((venue) => ({ value: venue.name, label: venue.name }))]}
            {...register("venue")}
          />
          <div className="sm:col-span-2">
            <TextAreaField
              label="Tell us about the event"
              rows={5}
              error={errors.brief?.message}
              {...register("brief")}
            />
          </div>
          <div className="sm:col-span-2 flex flex-wrap items-center gap-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="label bg-ink px-8 py-4 text-ivory transition-colors duration-300 hover:bg-gold hover:text-ink disabled:opacity-60"
            >
              {isSubmitting ? "Preparing…" : "Submit enquiry"}
            </button>
            <p className="text-xs text-ink/45">A reply follows within one working day.</p>
          </div>
        </form>
      )}
    </div>
  );
}
