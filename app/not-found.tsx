import { ArrowRight } from "lucide-react";

import { Aurora } from "@/components/animations/aurora";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden">
      <Aurora className="opacity-50" />
      <div className="container-px relative z-10 mx-auto max-w-2xl text-center">
        <p className="font-heading text-8xl font-semibold text-primary/40">404</p>
        <h1 className="mt-4 font-heading text-3xl font-medium tracking-tight sm:text-4xl">
          This Page Doesn&apos;t Exist
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          The page you&apos;re looking for may have moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/" size="lg" className="group">
            Back to Home
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button href="/contact" size="lg" variant="glass">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
