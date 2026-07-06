import { Badge } from "@/components/ui/badge";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { getProgramBySlug } from "@/constants/programs";

export function StudentJourney() {
  const program = getProgramBySlug("career-counselling");
  const steps = program?.roadmap ?? [];

  return (
    <section className="section-y relative">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Student Journey</Badge>
          <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
            From First Conversation to Final Admission
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            A structured, six-step guidance process — so every student always knows what
            comes next.
          </p>
        </Reveal>

        <RevealGroup className="relative mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-border to-transparent lg:block"
            aria-hidden="true"
          />
          {steps.map((step) => (
            <RevealItem key={step.step}>
              <div className="hover-glow relative flex flex-col gap-3 rounded-3xl border border-border bg-card p-6">
                <span className="font-heading text-3xl font-semibold text-primary/40">
                  {step.step}
                </span>
                <h3 className="font-heading text-lg font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
