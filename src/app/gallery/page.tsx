import type { Metadata } from "next";
import { GalleryView } from "@/components/gallery-view";
import { PageHero } from "@/components/page-hero";
import { FigureLabel } from "@/components/section";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photography of THE WESTMERE Lagos — architecture, rooms and suites, Ìtàn dining, wellness and experiences, with a full-screen viewer.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        figure="01"
        label="Gallery"
        title={
          <>
            The building, <em className="italic">photographed</em>.
          </>
        }
        lede="Sixteen plates from around the hotel — facade, rooms, restaurant, pool and terrace. Select any image to view it full screen; use the arrow keys to move through the set."
        image="/images/hero-facade.jpg"
        alt="Facade of THE WESTMERE at blue hour"
      />

      <section className="bg-ivory px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
          <FigureLabel n="02">Plates</FigureLabel>
          <p className="label text-ink/45">Photographed at the hotel</p>
        </div>
        <GalleryView />
      </section>
    </>
  );
}
