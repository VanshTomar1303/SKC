import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";
import { FaqExplorer } from "@/components/faq/faq-explorer";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about JEE/NEET coaching, competitive exams, career counselling, and admissions at SKC.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Need Help?"
        title="Frequently Asked"
        highlight="Questions"
        description="Find answers to common questions about coaching programs, career counselling, and admissions at SKC."
      />
      <section className="section-y relative !pt-0">
        <div className="container-px mx-auto max-w-6xl">
          <FaqExplorer />
        </div>
      </section>
      <CtaSection />
    </>
  );
}
