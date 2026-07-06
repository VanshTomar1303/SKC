import { Aurora } from "@/components/animations/aurora";
import { Reveal } from "@/components/animations/reveal";
import { Badge } from "@/components/ui/badge";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, highlight, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-40 pb-20 sm:pt-44 sm:pb-24">
      <Aurora className="opacity-60" />
      <div className="container-px relative z-10 mx-auto max-w-4xl text-center">
        <Reveal>
          <Badge>{eyebrow}</Badge>
          <h1 className="mt-6 font-heading text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
            {title} {highlight && <span className="text-gradient-gold">{highlight}</span>}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
