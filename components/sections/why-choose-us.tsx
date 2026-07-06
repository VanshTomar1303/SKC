import { Compass, UserCheck, ClipboardCheck, Landmark, MessageCircle, BookOpen } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

const REASONS = [
  { icon: Compass, title: "Expert Guidance", description: "Professional mentorship and strategic counselling support at every step." },
  { icon: UserCheck, title: "Personalised Planning", description: "Customised solutions based on each student's goals and abilities." },
  { icon: ClipboardCheck, title: "Admission Assistance", description: "Complete admission support and step-by-step guidance for students." },
  { icon: Landmark, title: "Best College Selection", description: "Helping students choose the right college based on their career goals." },
  { icon: MessageCircle, title: "Career Counselling", description: "Personalised counselling to identify the most suitable career opportunities." },
  { icon: BookOpen, title: "Course Selection", description: "Guidance for selecting the right course and academic path for the future." },
];

export function WhyChooseUs() {
  return (
    <section className="section-y relative">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Why Choose Us</Badge>
          <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
            Guiding Students Towards The Right Future
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            We simplify the process by providing strategic guidance, personalised counselling,
            and clear direction based on each student&apos;s unique profile and personality.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => (
            <RevealItem key={reason.title}>
              <div className="hover-glow flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-7">
                <reason.icon className="size-7 text-primary" strokeWidth={1.5} />
                <h3 className="font-heading text-lg font-semibold">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{reason.description}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
