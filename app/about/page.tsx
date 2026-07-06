import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";
import { AboutStory } from "@/components/sections/about-story";
import { MissionVision } from "@/components/sections/mission-vision";
import { Timeline } from "@/components/sections/timeline";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "SKC Education (Soumyakalpana Consultancy Pvt. Ltd.) has guided Indian students through JEE, NEET, competitive exams, and career counselling since 2011.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Future Ready"
        title="Empowering Students"
        highlight="For Academic Excellence"
        description="SKC is dedicated to guiding students towards success in JEE, NEET, and competitive examinations through expert mentorship, structured learning, and result-oriented preparation."
      />
      <AboutStory />
      <MissionVision />
      <Timeline />
      <WhyChooseUs />
      <CtaSection />
    </>
  );
}
