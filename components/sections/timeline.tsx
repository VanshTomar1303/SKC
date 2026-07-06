import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { Badge } from "@/components/ui/badge";

interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

const MILESTONES: TimelineEntry[] = [
  {
    year: "2011",
    title: "SKC Is Founded",
    description:
      "Soumyakalpana Consultancy Pvt. Ltd. begins operations, coaching its first batches of JEE and NEET aspirants.",
  },
  {
    year: "2015",
    title: "Career Counselling Introduced",
    description:
      "Psychometric testing and structured career counselling are added alongside exam coaching, for students who need clarity before a course.",
  },
  {
    year: "2019",
    title: "Cuttack Centre Opens",
    description:
      "A second centre opens in Cuttack, Odisha, extending our mentorship model to more students closer to home.",
  },
  {
    year: "2022",
    title: "New Delhi Centre Opens",
    description:
      "SKC expands to Hari Nagar, New Delhi, bringing our JEE, NEET and counselling programs to a new region.",
  },
  {
    year: "Today",
    title: "1000+ Students Mentored",
    description:
      "Across both centres, SKC continues to guide students through JEE, NEET, competitive exams, and confident career decisions.",
  },
];

export function Timeline() {
  return (
    <section className="section-y relative">
      <div className="container-px mx-auto max-w-4xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Our Journey</Badge>
          <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
            Established 2011. Growing Since.
          </h2>
        </Reveal>

        <RevealGroup className="relative mt-16 flex flex-col gap-10">
          <div
            className="absolute left-[27px] top-2 bottom-2 hidden w-px bg-border sm:block"
            aria-hidden="true"
          />
          {MILESTONES.map((m) => (
            <RevealItem key={m.year} direction="left">
              <div className="relative flex gap-6 sm:gap-8">
                <div className="relative z-10 hidden size-14 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-card font-heading text-xs font-semibold text-primary sm:flex">
                  {m.year}
                </div>
                <div className="hover-glow flex-1 rounded-2xl border border-border bg-card p-6">
                  <span className="font-heading text-sm font-semibold text-primary sm:hidden">
                    {m.year}
                  </span>
                  <h3 className="font-heading text-lg font-semibold">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {m.description}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
