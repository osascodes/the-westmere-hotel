import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOTEL, NAV } from "@/lib/data";
import { WestmereLogo } from "@/components/logo";

const SITEMAP = [
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/offers", label: "Special Offers" },
  { href: "/dining", label: "Ìtàn Restaurant" },
  { href: "/gallery", label: "Gallery" },
  { href: "/wellness", label: "Wellness" },
  { href: "/reservations", label: "Reservations" },
  { href: "/experiences", label: "Experiences" },
  { href: "/contact", label: "Contact" },
  { href: "/meetings-events", label: "Meetings & Events" },
];

const SOCIALS = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://facebook.com", label: "Facebook" },
  { href: "https://youtube.com", label: "YouTube" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="border-b border-ivory/15 px-5 py-14 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="label text-gold">Reservations</p>
            <p className="mt-4 max-w-xl font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] text-ivory">
              <em className="italic">{HOTEL.tagline}</em>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/reservations"
              className="label border border-gold px-6 py-4 text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              Check availability
            </Link>
            <a
              href={HOTEL.phoneHref}
              className="label border border-ivory/35 px-6 py-4 text-ivory transition-colors hover:border-ivory"
            >
              {HOTEL.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="grid gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <WestmereLogo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
            A contemporary luxury hotel in Victoria Island, Lagos — 84 rooms and suites, one
            restaurant, a rooftop pool and a ninth floor that belongs to the sky.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {SOCIALS.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                className="label inline-flex items-center gap-1 text-ivory/70 transition-colors hover:text-gold"
              >
                {label}
                <ArrowUpRight size={13} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-4">
          <p className="label text-gold">Explore</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
            {SITEMAP.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ivory/70 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="label text-gold">Find us</p>
          <address className="mt-5 not-italic text-sm leading-relaxed text-ivory/70">
            {HOTEL.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <ul className="mt-5 space-y-1.5 text-sm text-ivory/70">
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
            <li>
              <a href={`mailto:${HOTEL.email}`} className="transition-colors hover:text-gold">
                {HOTEL.email}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${HOTEL.reservations}`}
                className="transition-colors hover:text-gold"
              >
                {HOTEL.reservations}
              </a>
            </li>
          </ul>
          <p className="label mt-6 text-ivory/45">
            Check-in {HOTEL.checkIn} · Check-out {HOTEL.checkOut}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-ivory/15 px-5 py-6 text-xs text-ivory/45 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <p>© 2026 THE WESTMERE · Victoria Island, Lagos · All rights reserved.</p>
        <ul className="flex flex-wrap gap-6">
          {NAV.slice(1, 6).map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="transition-colors hover:text-gold">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="/westmere-website.zip"
              download
              className="transition-colors hover:text-gold"
            >
              Project files
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
