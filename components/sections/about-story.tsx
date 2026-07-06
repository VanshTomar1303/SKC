import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { Badge } from "@/components/ui/badge";
import { SITE } from "@/constants/site";

export function AboutStory() {
  return (
    <section className="section-y relative">
      <div className="container-px mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <Reveal direction="right">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
            <Image
              src="/images/programs/career-counselling.jpg"
              alt="Faculty mentoring a student at SKC"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal direction="left">
          <Badge>About SKC</Badge>
          <h2 className="mt-5 font-heading text-3xl font-medium tracking-tight sm:text-4xl">
            Guiding Students Towards The Right Career Path
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              SKC is the brand name under {SITE.legalName}. We understand the weight of the
              decisions students face after Class 10 and Class 12 — and we believe those
              decisions deserve more than guesswork.
            </p>
            <p>
              Today&apos;s career counselling is about true career guidance, not just picking a
              course. Choosing a subject alone does not define a successful career — real
              career planning requires a careful, honest look at a student&apos;s abilities,
              interests, and personality through proper assessment.
            </p>
            <p>
              At SKC, we combine expert counselling with a data-driven, psychometric approach
              to help students discover the right educational and career opportunities — then
              back that guidance with structured JEE, NEET, and competitive exam coaching to
              help them get there.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
