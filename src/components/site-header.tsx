"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV, HOTEL } from "@/lib/data";
import { WestmereLogo, WestmereMark } from "@/components/logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const dark = !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 xl:left-[72px] ${
          dark ? "bg-transparent text-ivory" : "border-b border-ink/10 bg-ivory/95 text-ink backdrop-blur"
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Link href="/" aria-label="THE WESTMERE — home" className="shrink-0">
            <WestmereLogo compact />
          </Link>

          <p className={`label hidden lg:block ${dark ? "text-ivory/60" : "text-ink/45"}`}>
            {HOTEL.established} · Victoria Island
          </p>

          <div className="flex items-center gap-3">
            <Link
              href="/reservations"
              className={`label border px-4 py-2.5 transition-colors duration-300 sm:px-5 ${
                dark
                  ? "border-ivory/40 text-ivory hover:border-gold hover:text-gold"
                  : "border-ink/30 text-ink hover:border-gold hover:bg-gold hover:text-ink"
              }`}
            >
              Reserve
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={`p-2 lg:hidden ${dark ? "text-ivory" : "text-ink"}`}
            >
              <Menu size={22} strokeWidth={1.4} />
            </button>
          </div>
        </div>

        <nav
          aria-label="Primary"
          className={`hidden lg:block border-t ${dark ? "border-ivory/20" : "border-ink/10"}`}
        >
          <ul className="flex items-center justify-between gap-4 px-10 py-3">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`label relative block py-1 transition-colors duration-300 ${
                      active
                        ? "text-gold"
                        : dark
                          ? "text-ivory/75 hover:text-ivory"
                          : "text-ink/65 hover:text-ink"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink text-ivory lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="flex h-16 items-center justify-between px-5 sm:px-8">
              <WestmereMark className="h-7 w-7" stroke="#C0A477" />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="p-2">
                <X size={22} strokeWidth={1.4} />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pb-8 sm:px-8">
              <ul>
                {NAV.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + index * 0.045, duration: 0.45 }}
                    className="border-b border-ivory/15"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between gap-4 py-3.5 font-display text-[30px] leading-tight text-ivory transition-colors hover:text-gold"
                    >
                      {item.label}
                      <span className="label-xs text-ivory/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-4">
                <Link
                  href="/reservations"
                  onClick={() => setOpen(false)}
                  className="label border border-gold px-5 py-4 text-center text-gold transition-colors hover:bg-gold hover:text-ink"
                >
                  Reserve a Room
                </Link>
                <div className="label space-y-1 text-ivory/55">
                  <p>
                    <a href={HOTEL.phoneHref} className="hover:text-gold">
                      {HOTEL.phone}
                    </a>
                  </p>
                  <p>
                    <a
                      href={HOTEL.whatsappHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="hover:text-gold"
                    >
                      WhatsApp {HOTEL.whatsapp}
                    </a>
                  </p>
                  <p>
                    <a href={`mailto:${HOTEL.email}`} className="hover:text-gold">
                      {HOTEL.email}
                    </a>
                  </p>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
