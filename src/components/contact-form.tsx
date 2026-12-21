"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/schemas";
import { HOTEL } from "@/lib/data";
import { SelectField, TextAreaField, TextField } from "@/components/form-fields";

const SUBJECTS = [
  { value: "", label: "Select a subject" },
  { value: "reservations", label: "Reservations" },
  { value: "dining", label: "Dining at Ìtàn" },
  { value: "events", label: "Meetings & events" },
  { value: "press", label: "Press & partnerships" },
  { value: "other", label: "Something else" },
];

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), mode: "onBlur" });

  const onSubmit = () => {
    setSent(true);
    reset();
  };

  return (
    <div>
      {sent && (
        <div
          role="status"
          className="mb-8 flex items-start gap-3 border border-gold bg-gold/10 px-5 py-4 text-sm text-ink"
        >
          <Check size={16} strokeWidth={1.6} className="mt-0.5 shrink-0 text-gold" />
          <p>
            Thank you — your enquiry has been received. A member of our team will reply within one
            working day. For anything urgent, call{" "}
            <a href={HOTEL.phoneHref} className="underline underline-offset-4">
              {HOTEL.phone}
            </a>
            , message us on WhatsApp at{" "}
            <a
              href={HOTEL.whatsappHref}
              target="_blank"
              rel="noreferrer noopener"
              className="underline underline-offset-4"
            >
              {HOTEL.whatsapp}
            </a>
            , or write to{" "}
            <a href={`mailto:${HOTEL.email}`} className="underline underline-offset-4">
              {HOTEL.email}
            </a>
            .
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid gap-x-8 gap-y-7 sm:grid-cols-2"
      >
        <TextField label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <TextField
          label="Email address"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <TextField
          label="Telephone (optional)"
          type="tel"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <SelectField label="Subject" options={SUBJECTS} error={errors.subject?.message} {...register("subject")} />
        <div className="sm:col-span-2">
          <TextAreaField
            label="Your message"
            rows={5}
            error={errors.message?.message}
            {...register("message")}
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="label bg-ink px-8 py-4 text-ivory transition-colors duration-300 hover:bg-gold hover:text-ink disabled:opacity-60"
          >
            {isSubmitting ? "Sending…" : "Send enquiry"}
          </button>
          <p className="mt-4 max-w-lg text-xs leading-relaxed text-ink/45">
            We reply to every enquiry within one working day.
          </p>
        </div>
      </form>
    </div>
  );
}
