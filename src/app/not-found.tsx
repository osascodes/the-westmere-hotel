import Link from "next/link";
import { FigureLabel } from "@/components/section";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] flex-col justify-center bg-ink px-5 py-32 text-ivory sm:px-8 lg:px-10">
      <FigureLabel n="404" className="text-ivory/70">
        Page not found
      </FigureLabel>
      <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.5rem,7vw,5rem)] leading-[1.02]">
        This corridor does not <em className="italic text-gold">lead anywhere</em>.
      </h1>
      <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ivory/70">
        The page you asked for is not part of the hotel. Try the rooms, the restaurant, or the
        front desk.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link
          href="/"
          className="label border border-gold px-7 py-4 text-gold transition-colors hover:bg-gold hover:text-ink"
        >
          Return home
        </Link>
        <Link
          href="/contact"
          className="label border border-ivory/35 px-7 py-4 transition-colors hover:border-ivory"
        >
          Contact the front desk
        </Link>
      </div>
    </section>
  );
}
