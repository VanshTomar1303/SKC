import { Counter } from "@/components/animations/counter";
import { Reveal } from "@/components/animations/reveal";
import type { Stat } from "@/types";

export function StatsBar({ stats }: { stats: Stat[] }) {
  return (
    <section className="relative border-y border-border bg-card/30">
      <div className="container-px mx-auto grid max-w-6xl grid-cols-2 gap-8 py-14 sm:py-16 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="text-center">
            <p className="font-heading text-4xl font-semibold text-primary sm:text-5xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
