import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";

import { PageHero } from "@/components/sections/page-hero";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/sections/cta-section";
import { OFFICES, SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Our Locations",
  description: "Visit SKC Education at our New Delhi or Cuttack centres for in-person counselling and coaching.",
};

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit Us"
        title="Two Centres."
        highlight="One Mission."
        description="Meet our counsellors and faculty in person at either of our centres — walk-ins are welcome during working hours."
      />

      <section className="section-y relative !pt-0">
        <div className="container-px mx-auto max-w-6xl">
          <RevealGroup className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {OFFICES.map((office) => (
              <RevealItem key={office.slug}>
                <div className="hover-glow overflow-hidden rounded-3xl border border-border bg-card">
                  <div className="h-64 w-full">
                    <iframe
                      title={`Map to ${office.label}`}
                      src={`https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`}
                      className="h-full w-full grayscale contrast-125 invert-0 dark:invert dark:hue-rotate-180"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="flex flex-col gap-4 p-7">
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {office.city}, {office.state}
                    </span>
                    <h2 className="font-heading text-xl font-semibold">{office.label}</h2>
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
                    <Button
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`}
                      variant="outline"
                      className="mt-2 w-fit"
                    >
                      Get Directions
                    </Button>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
