import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore classroom sessions, counselling moments, and campus life at SKC Education.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Moments"
        title="Explore Our"
        highlight="Gallery"
        description="Discover moments from classrooms, counselling sessions, and exam preparation at SKC."
      />
      <section className="section-y relative !pt-0">
        <div className="container-px mx-auto max-w-6xl">
          <GalleryGrid />
        </div>
      </section>
      <CtaSection />
    </>
  );
}
