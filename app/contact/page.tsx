import type { Metadata } from "next";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";

import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { OFFICES, SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Have questions about career counselling, admission guidance, or JEE/NEET coaching? Get in touch with SKC Education.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact SKC"
        title="Let's Build Your"
        highlight="Future Together"
        description="Have questions about career counselling, admission guidance, JEE/NEET coaching, or educational services? Our experts are here to guide you at every step."
      >
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={SITE.phoneHref} size="lg">
            Call Now
          </Button>
          <Button href={SITE.whatsappHref} size="lg" variant="glass">
            <MessageCircle className="size-4" />
            Chat on WhatsApp
          </Button>
        </div>
      </PageHero>

      <section className="section-y relative !pt-0">
        <div className="container-px mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-5">
          <Reveal direction="right" className="lg:col-span-2">
            <h2 className="font-heading text-2xl font-semibold">Get In Touch</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Whether you need career counselling, admission guidance, or coaching support, our
              expert team is ready to help you.
            </p>

            <div className="mt-8 flex flex-col gap-5">
              <a href={SITE.phoneHref} className="hover-glow flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Phone className="size-5" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">Call Us</p>
                  <p className="font-medium">{SITE.phone}</p>
                </div>
              </a>

              <a href={`mailto:${SITE.email}`} className="hover-glow flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail className="size-5" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">Email Address</p>
                  <p className="font-medium break-all">{SITE.email}</p>
                </div>
              </a>

              {OFFICES.map((office) => (
                <div key={office.slug} className="hover-glow flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <MapPin className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs text-muted-foreground">{office.label}</p>
                    <p className="font-medium">{office.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="left" className="lg:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
