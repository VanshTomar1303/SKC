import { Hero } from "@/components/sections/hero";
import { StatsBar } from "@/components/sections/stats-bar";
import { Marquee } from "@/components/animations/marquee";
import { ProgramsPreview } from "@/components/sections/programs-preview";
import { WhySkc } from "@/components/sections/why-skc";
import { StudentJourney } from "@/components/sections/student-journey";
import { TestimonialsSection } from "@/components/testimonials/testimonials-section";
import { LocationsTeaser } from "@/components/sections/locations-teaser";
import { CtaSection } from "@/components/sections/cta-section";
import { HOME_STATS } from "@/constants/site";

const EXAM_TICKER = [
  "JEE Main",
  "JEE Advanced",
  "NEET UG",
  "WBJEE",
  "Foundation Batches",
  "Career Counselling",
  "Psychometric Testing",
  "Dropper Batches",
];

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar stats={HOME_STATS} />
      <div className="section-y !py-10">
        <Marquee items={EXAM_TICKER} />
      </div>
      <ProgramsPreview />
      <WhySkc />
      <StudentJourney />
      <TestimonialsSection />
      <LocationsTeaser />
      <CtaSection />
    </>
  );
}
