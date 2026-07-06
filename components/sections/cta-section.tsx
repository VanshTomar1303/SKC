import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Aurora } from "@/components/animations/aurora";
import { Reveal } from "@/components/animations/reveal";
import { SITE } from "@/constants/site";

export function CtaSection() {
  return (
    <section className="section-y relative overflow-hidden">
      <Aurora className="opacity-70" />
      <div className="container-px relative z-10 mx-auto max-w-4xl text-center">
        <Reveal>
          <h2 className="font-heading text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
            Start Your <span className="text-gradient-gold">Journey</span> Today
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            Join {SITE.brand} and get expert guidance, structured study plans, and
            result-oriented preparation — built around you.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact" size="lg" className="group">
              Book Free Counselling
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button href={SITE.whatsappHref} size="lg" variant="glass">
              Chat on WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
