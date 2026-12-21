import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { RoomGallery } from "@/components/room-gallery";
import { FigureLabel, Reveal } from "@/components/section";
import { ROOMS, getRoom, naira } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ROOMS.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) return { title: "Room not found" };
  return {
    title: room.name,
    description: `${room.name} at THE WESTMERE Lagos — ${room.size}, ${room.guests}, from ${naira(room.price)} per night. ${room.tagline}`,
  };
}

export default async function RoomDetailPage({ params }: Props) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();

  const related = ROOMS.filter((item) => item.slug !== room.slug).slice(0, 3);

  const specs = [
    { label: "Size", value: room.size },
    { label: "Occupancy", value: room.guests },
    { label: "Bed", value: room.bed },
    { label: "Location", value: room.floor },
    { label: "Rate", value: `${naira(room.price)} / night` },
  ];

  return (
    <>
      <section className="bg-ink pt-32 pb-12 text-ivory sm:pt-36">
        <div className="px-5 sm:px-8 lg:px-10">
          <Link
            href="/rooms"
            className="label group inline-flex items-center gap-2 text-ivory/60 transition-colors hover:text-gold"
          >
            <ArrowLeft size={14} strokeWidth={1.5} className="transition-transform group-hover:-translate-x-1" />
            All rooms & suites
          </Link>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <FigureLabel n={room.figure} className="text-ivory/70">
                Accommodation
              </FigureLabel>
              <h1 className="mt-5 font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98]">
                {room.name}
              </h1>
              <p className="mt-4 max-w-lg font-display text-2xl italic text-gold">{room.tagline}</p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="label text-ivory/50">From</p>
              <p className="mt-2 font-display text-4xl">{naira(room.price)}</p>
              <p className="label mt-1 text-ivory/50">per night · +7.5% VAT</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-5 pt-10 sm:px-8 lg:px-10">
        <RoomGallery room={room} />
      </section>

      <section className="bg-ivory px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <FigureLabel n="06">The room</FigureLabel>
            <p className="mt-6 max-w-2xl font-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-[1.35] text-ink">
              {room.description}
            </p>

            <div className="mt-12">
              <p className="label text-ink/50">Amenities</p>
              <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {room.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-start gap-3 border-t border-ink/10 pt-3 text-[15px] text-ink/70">
                    <Check size={14} strokeWidth={1.8} className="mt-1 shrink-0 text-gold" />
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <div className="border-t-2 border-ink lg:sticky lg:top-44">
              <p className="label mt-4 text-ink/50">Details</p>
              <dl className="mt-4">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-3"
                  >
                    <dt className="label text-ink/50">{spec.label}</dt>
                    <dd className="text-right text-[15px] text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <Link
                href={`/reservations?room=${room.slug}`}
                className="label mt-6 block bg-ink px-6 py-4 text-center text-ivory transition-colors hover:bg-gold hover:text-ink"
              >
                Reserve this room
              </Link>
              <Link
                href="/contact"
                className="label mt-3 block border border-ink/25 px-6 py-4 text-center transition-colors hover:border-gold hover:text-gold"
              >
                Ask about this room
              </Link>
              <p className="mt-4 text-xs leading-relaxed text-ink/45">
                Best rate guaranteed · Free cancellation until 48 hours before arrival
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink/15 pb-6">
          <FigureLabel n="07">You may also consider</FigureLabel>
          <Link
            href="/rooms"
            className="label group inline-flex items-center gap-2 transition-colors hover:text-gold"
          >
            All accommodation
            <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {related.map((item, index) => (
            <Reveal key={item.slug} delay={index * 0.07}>
              <Link href={`/rooms/${item.slug}`} className="group block">
                <div className="relative overflow-hidden">
                  <Image
                    src={item.images[0].src}
                    alt={item.images[0].alt}
                    width={1536}
                    height={1024}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="label absolute left-0 top-0 bg-sand px-3 py-2 text-gold">
                    Fig. {item.figure}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-ink/20 pt-3">
                  <h3 className="font-display text-2xl transition-colors group-hover:text-gold">
                    {item.name}
                  </h3>
                  <span className="label text-ink/70">{naira(item.price)}</span>
                </div>
                <p className="mt-2 text-sm text-ink/60">
                  {item.size} · {item.guests} · {item.floor}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
