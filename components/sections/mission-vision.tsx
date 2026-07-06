import { Target, Compass, Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

const MISSION_POINTS = [
  "Assist every student in achieving their academic and career goals.",
  "Achieve excellent academic results and maintain a strong success rate.",
  "Create new benchmarks in competitive exam performance.",
  "Help students develop analytical thinking and problem-solving ability.",
  "Help students overcome fear and stress related to entrance exams.",
  "Provide valuable guidance for career-related decisions and opportunities.",
];

export function MissionVision() {
  return (
    <section className="section-y relative bg-card/30">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Our Purpose</Badge>
          <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
            Mission &amp; Vision
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Centered around empowering students with confidence, knowledge, and the right
            guidance to build a successful future.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <RevealItem>
            <div className="hover-glow flex h-full flex-col gap-5 rounded-3xl border border-border bg-card p-8">
              <Target className="size-8 text-primary" strokeWidth={1.5} />
              <h3 className="font-heading text-xl font-semibold">Our Mission</h3>
              <ul className="flex flex-col gap-3">
                {MISSION_POINTS.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </RevealItem>

          <RevealItem>
            <div className="hover-glow flex h-full flex-col gap-5 rounded-3xl border border-border bg-card p-8">
              <Compass className="size-8 text-primary" strokeWidth={1.5} />
              <h3 className="font-heading text-xl font-semibold">Our Vision</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                To inspire and guide students towards meaningful careers by combining expert
                mentorship, structured learning, and confidence building — creating
                future-ready individuals who can excel academically and professionally.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                We believe every student has unique potential. With the right guidance,
                dedication, and support system, success becomes achievable for everyone.
              </p>
              <blockquote className="gradient-border rounded-2xl p-5 text-sm italic leading-relaxed text-foreground/90">
                &ldquo;If you know exactly what you want, and if you are willing to put your
                heart and soul into your work, then we&apos;ll make certain you don&apos;t fall
                behind.&rdquo;
              </blockquote>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
