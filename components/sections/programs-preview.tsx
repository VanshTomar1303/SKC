import { PROGRAMS } from "@/constants/programs";
import { ProgramCard } from "@/components/cards/program-card";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function ProgramsPreview() {
  return (
    <section className="section-y relative">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Programs & Guidance</Badge>
          <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
            Coaching Built Around Your Goal
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Whether you&apos;re preparing for JEE, NEET, another competitive exam, or simply
            need clarity on which path to take — we have a structured program for it.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((program) => (
            <RevealItem key={program.slug}>
              <ProgramCard program={program} />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-12 flex justify-center">
          <Button href="/programs" variant="outline" size="lg">
            View All Programs
          </Button>
        </div>
      </div>
    </section>
  );
}
