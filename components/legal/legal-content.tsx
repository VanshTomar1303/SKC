import { Reveal } from "@/components/animations/reveal";

interface LegalSection {
  heading: string;
  body: React.ReactNode;
}

export function LegalContent({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <section className="section-y relative pt-40 sm:pt-44">
      <div className="container-px mx-auto max-w-3xl">
        <Reveal>
          <h1 className="font-heading text-4xl font-medium tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-muted-foreground">Last updated: {updated}</p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">{intro}</p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-10">
          {sections.map((section) => (
            <Reveal key={section.heading}>
              <h2 className="font-heading text-xl font-semibold">{section.heading}</h2>
              <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground [&_a]:text-primary [&_a]:underline [&_li]:ml-5 [&_li]:list-disc">
                {section.body}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
