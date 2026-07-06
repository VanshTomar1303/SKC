import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";

import { PROGRAMS, getProgramBySlug } from "@/constants/programs";
import { Aurora } from "@/components/animations/aurora";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { Counter } from "@/components/animations/counter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { CtaSection } from "@/components/sections/cta-section";

interface ProgramPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROGRAMS.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return {};
  return {
    title: program.name,
    description: program.summary,
  };
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16 sm:pt-44">
        <Aurora className="opacity-50" />
        <div className="container-px relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <Badge>{program.category}</Badge>
            <h1 className="mt-6 font-heading text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">
              {program.heroTitle} <span className="text-gradient-gold">{program.heroHighlight}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {program.heroDescription}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href="/contact" size="lg" className="group">
                Enroll Now
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button href="/contact" size="lg" variant="glass">
                Free Counselling
              </Button>
            </div>
          </Reveal>
          <Reveal direction="left">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
              <Image
                src={program.heroImage}
                alt={program.name}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-card/30 py-10">
        <div className="container-px mx-auto max-w-6xl">
          <RevealGroup className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {program.highlights.map((h) => (
              <RevealItem key={h.title}>
                <div className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-sm font-medium">{h.title}</span>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section-y relative">
        <div className="container-px mx-auto max-w-4xl">
          <Reveal>
            <Badge>Understanding {program.shortName}</Badge>
            <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl">
              What Is {program.shortName}?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {program.whatIs}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y relative bg-card/30">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Badge>Programs</Badge>
            <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl">
              {program.slug === "career-counselling" ? "Our Services" : "Our Coaching Courses"}
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {program.batches.map((batch) => (
              <RevealItem key={batch.title}>
                <div className="hover-glow flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6">
                  <Badge className="w-fit">{batch.tag}</Badge>
                  <h3 className="font-heading text-lg font-semibold">{batch.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    {batch.description}
                  </p>
                  <Link href="/contact" className="text-sm font-semibold text-primary hover:underline">
                    Enroll Now →
                  </Link>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section-y relative">
        <div className="container-px mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Badge>Subjects Covered</Badge>
            <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl">
              {program.slug === "career-counselling" ? "Career Opportunities We Help With" : "Subject-Wise Preparation"}
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {program.subjects.map((subject) => (
              <RevealItem key={subject.name}>
                <div className="hover-glow flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-7">
                  <h3 className="font-heading text-xl font-semibold text-primary">{subject.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{subject.description}</p>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {subject.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section-y relative bg-card/30">
        <div className="container-px mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Badge>Roadmap</Badge>
            <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl">
              Your Step-by-Step Path
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {program.roadmap.map((step) => (
              <RevealItem key={step.step}>
                <div className="hover-glow flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6">
                  <span className="font-heading text-3xl font-semibold text-primary/40">{step.step}</span>
                  <h3 className="font-heading text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="relative border-y border-border py-16">
        <div className="container-px mx-auto grid max-w-5xl grid-cols-2 gap-8 lg:grid-cols-4">
          {program.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="text-center">
              <p className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-y relative">
        <div className="container-px mx-auto max-w-3xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Badge>FAQ</Badge>
            <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <div className="mt-12">
            <Accordion items={program.faqs} />
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
