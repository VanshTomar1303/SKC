import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";
import { ProgramCard } from "@/components/cards/program-card";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { PROGRAMS } from "@/constants/programs";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore SKC's coaching programs — JEE Main & Advanced, NEET, competitive exams, and career counselling — built for Indian students.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs & Guidance"
        title="Coaching Built"
        highlight="Around Your Goal"
        description="Explore our career-focused coaching programs and counselling services, designed to help students achieve academic excellence and career success."
      />

      <section className="section-y relative !pt-0">
        <div className="container-px mx-auto max-w-7xl">
          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMS.map((program) => (
              <RevealItem key={program.slug}>
                <ProgramCard program={program} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
