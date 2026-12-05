import type { Metadata } from "next";
import { TECHNOLOGY_CATEGORIES } from "@/lib/data/technologies";
import { TechIcon } from "@/components/ui/TechIcon";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "Explore the modern open-standards technology stack at TRIORRA TECHNOLOGIES across Frontend, Backend, AI & ML, Databases, and Engineering Tools.",
};

export default function TechnologiesPage() {
  return (
    <>
      <section className="bg-abyss py-20 text-ivory sm:py-24">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
            Technology Stack
          </p>
          <h1 className="editorial-display mt-4 max-w-4xl font-display text-4xl font-bold text-ivory sm:text-6xl">
            Proven Open-Standards Engineering Foundations
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-silver/90 sm:text-lg">
            We select mature, well-supported technologies across frontend, backend,
            artificial intelligence, data persistence, and DevOps—avoiding fragile hype
            in favor of long-term reliability.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-midnight sm:py-20">
        <div className="container-page space-y-16">
          {TECHNOLOGY_CATEGORIES.map((category) => (
            <div key={category.id} id={category.id} className="scroll-mt-24">
              <Reveal>
                <div className="border-b border-midnight/[0.08] pb-4 dark:border-white/[0.08]">
                  <h2 className="font-display text-2xl font-bold text-midnight dark:text-white sm:text-3xl">
                    {category.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                    {category.subtitle}
                  </p>
                </div>
              </Reveal>

              <StaggerGrid className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {category.items.map((tech) => (
                  <StaggerItem key={`${category.id}-${tech.name}`}>
                    <article className="surface-card flex h-full flex-col p-5 hover:-translate-y-0.5 hover:border-electric/35 dark:hover:border-cyan-400/35">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-midnight/[0.07] bg-softgray dark:border-white/10 dark:bg-midnight/80">
                          <TechIcon id={tech.iconId} className="h-7 w-7" />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-midnight dark:text-white">
                            {tech.name}
                          </h3>
                          <p className="text-[11px] font-medium text-electric dark:text-cyan-400">
                            {tech.role}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {tech.description}
                      </p>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Have an Architecture Question?"
        description="Not sure which stack fits your product roadmap? Our founding engineers can evaluate trade-offs and design a practical plan."
      />
    </>
  );
}
