import {
  Award,
  Users,
  Target,
  ShieldCheck,
  LineChart,
  HeartHandshake,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { SITE } from "@/constants/site";

const BENTO_ITEMS = [
  {
    icon: Award,
    title: `${new Date().getFullYear() - SITE.founded}+ Years of Mentorship`,
    description:
      "Since 2011, we've refined a coaching system purpose-built for JEE, NEET and competitive exams.",
    className: "sm:col-span-2",
  },
  {
    icon: Users,
    title: "Expert Faculty",
    description: "Mentors who specialise in exam-level Physics, Chemistry, Mathematics and Biology.",
    className: "",
  },
  {
    icon: Target,
    title: "Personalised Guidance",
    description: "Psychometric testing and one-on-one counselling, not generic advice.",
    className: "",
  },
  {
    icon: LineChart,
    title: "Transparent Progress",
    description: "Weekly mock tests and detailed performance reports so growth is always visible.",
    className: "sm:col-span-2 lg:col-span-1",
  },
  {
    icon: ShieldCheck,
    title: "Admission Support",
    description: "Complete, hand-held guidance from course selection through to final admission.",
    className: "sm:col-span-2 lg:col-span-1",
  },
  {
    icon: HeartHandshake,
    title: "Student-First Culture",
    description: "Doubt-clearing, mentorship and support built around each student — not a batch average.",
    className: "sm:col-span-2",
  },
];

export function WhySkc() {
  return (
    <section className="section-y relative bg-card/30">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Why SKC</Badge>
          <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
            Guiding Students Towards The Right Future
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENTO_ITEMS.map((item) => (
            <RevealItem key={item.title} className={item.className}>
              <div className="hover-glow group flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-7">
                <item.icon className="size-8 text-primary" strokeWidth={1.5} />
                <div className="mt-8">
                  <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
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
