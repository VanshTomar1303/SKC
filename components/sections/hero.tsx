"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Aurora } from "@/components/animations/aurora";
import { SITE } from "@/constants/site";

const FLOATING_CARDS = [
  { label: "Physics", detail: "Mechanics · Optics", top: "18%", left: "8%", depth: 18 },
  { label: "Chemistry", detail: "Organic · Inorganic", top: "62%", left: "6%", depth: -14 },
  { label: "Mathematics", detail: "Calculus · Algebra", top: "22%", left: "82%", depth: -20 },
  { label: "Biology", detail: "Botany · Zoology", top: "66%", left: "80%", depth: 16 },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      <Aurora />

      {FLOATING_CARDS.map((card) => (
        <FloatingCard key={card.label} card={card} mouseX={mouseX} mouseY={mouseY} />
      ))}

      <div className="container-px relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary"
        >
          Est. {SITE.founded} · Trusted by 1000+ Students Across India
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-7 font-heading text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Your Future
          <br />
          <span className="text-gradient-gold">Starts Here.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {SITE.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="/contact" size="lg" className="group">
            Book Free Counselling
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button href="/programs" size="lg" variant="glass">
            Explore Programs
          </Button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-muted-foreground"
      >
        <ChevronDown className="size-6" />
      </motion.div>
    </section>
  );
}

function FloatingCard({
  card,
  mouseX,
  mouseY,
}: {
  card: (typeof FLOATING_CARDS)[number];
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
}) {
  const x = useTransform(mouseX, (v) => v * card.depth);
  const y = useTransform(mouseY, (v) => v * card.depth);
  const springX = useSpring(x, { stiffness: 60, damping: 15 });
  const springY = useSpring(y, { stiffness: 60, damping: 15 });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      style={{ top: card.top, left: card.left, x: springX, y: springY }}
      className="glass hover-glow absolute z-10 hidden w-40 rounded-2xl px-4 py-3 md:block"
    >
      <p className="font-heading text-sm font-semibold">{card.label}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{card.detail}</p>
    </motion.div>
  );
}
