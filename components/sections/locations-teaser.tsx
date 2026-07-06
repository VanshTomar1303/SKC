import { MapPin, Phone, Clock } from "lucide-react";

import { OFFICES, SITE } from "@/constants/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

export function LocationsTeaser() {
  return (
    <section className="section-y relative">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Visit Us</Badge>
          <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
            Two Centres. One Mission.
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {OFFICES.map((office) => (
            <RevealItem key={office.slug}>
              <div className="hover-glow flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-7">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {office.city}, {office.state}
                </span>
                <h3 className="font-heading text-xl font-semibold">{office.label}</h3>
                <p className="flex gap-2.5 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                  {office.address}
                </p>
                <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Clock className="size-4 shrink-0 text-primary" />
                  {office.timings}
                </p>
                <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Phone className="size-4 shrink-0 text-primary" />
                  <a href={SITE.phoneHref} className="hover:text-primary">
                    {SITE.phone}
                  </a>
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-10 flex justify-center">
          <Button href="/locations" variant="outline" size="lg">
            View Locations & Map
          </Button>
        </div>
      </div>
    </section>
  );
}
