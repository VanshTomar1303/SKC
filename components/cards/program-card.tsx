import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import type { Program } from "@/types";
import { Badge } from "@/components/ui/badge";

export function ProgramCard({ program }: { program: Program }) {
  return (
    <Link
      href={`/programs/${program.slug}`}
      className="hover-glow group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={program.heroImage}
          alt={program.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
        <Badge className="absolute left-4 top-4 border-white/30 bg-white/10 text-white backdrop-blur">
          {program.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-semibold">{program.shortName}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {program.summary}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          Explore Program
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
