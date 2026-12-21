"use client";

import { forwardRef, useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

const controlClass =
  "w-full border-b border-ink/25 bg-transparent py-3 text-[15px] text-ink transition-colors placeholder:text-ink/35 focus:border-gold focus:outline-none";

function FieldShell({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="label block text-ink/50">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs text-[#9a3b25]">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-2 text-xs text-ink/45">{hint}</p>
      ) : null}
    </div>
  );
}

type FieldProps = { label: string; error?: string; hint?: string };

export const TextField = forwardRef<HTMLInputElement, FieldProps & ComponentPropsWithRef<"input">>(
  function TextField({ label, error, hint, id, ...props }, ref) {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    return (
      <FieldShell id={fieldId} label={label} error={error} hint={hint}>
        <input
          {...props}
          ref={ref}
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={`${controlClass} ${props.type === "date" ? "font-sans" : ""}`}
        />
      </FieldShell>
    );
  },
);

export const TextAreaField = forwardRef<
  HTMLTextAreaElement,
  FieldProps & ComponentPropsWithRef<"textarea">
>(function TextAreaField({ label, error, hint, id, ...props }, ref) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <FieldShell id={fieldId} label={label} error={error} hint={hint}>
      <textarea
        {...props}
        ref={ref}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={`${controlClass} min-h-28 resize-y`}
      />
    </FieldShell>
  );
});

export const SelectField = forwardRef<
  HTMLSelectElement,
  FieldProps & { options: { value: string; label: string }[] } & ComponentPropsWithRef<"select">
>(function SelectField({ label, error, hint, id, options, ...props }, ref) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <FieldShell id={fieldId} label={label} error={error} hint={hint}>
      <div className="relative">
        <select
          {...props}
          ref={ref}
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={`${controlClass} appearance-none pr-8`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          strokeWidth={1.5}
          aria-hidden
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink/50"
        />
      </div>
    </FieldShell>
  );
});
