import type { Metadata } from "next";
import { Compass, Target, Eye } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { FounderProfilesSection } from "@/components/about/FounderProfilesSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import {
  ABOUT_CONTENT,
  COMPANY_TIMELINE,
  CORE_VALUES,
} from "@/lib/data/about";
import { TriorraMark } from "@/components/brand/TriorraLogo";
import { getLiveCompanyInfo, getLiveTeam } from "@/lib/api/backend";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Three Minds. One Vision. Infinite Possibilities. Learn about TRIORRA TECHNOLOGIES, our brand philosophy, mission, vision, core values, and three-founder story.",
};

export default async function AboutPage() {
  const [company, team] = await Promise.all([
    getLiveCompanyInfo(),
    getLiveTeam(),
  ]);

  return (
    <>
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-midnight py-20 text-white sm:py-24">
        <div
          className="absolute inset-0 bg-grid-dark bg-[size:36px_36px] opacity-60"
          aria-hidden="true"
        />
        <div
          className="absolute -top-32 right-1/4 h-80 w-80 rounded-full bg-electric/20 blur-[110px]"
          aria-hidden="true"
        />
        <div className="container-page relative z-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                About {company.companyName}
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
                {company.tagline}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {ABOUT_CONTENT.intro}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="flex justify-center lg:col-span-4">
            <div className="surface-glass flex flex-col items-center rounded-3xl p-8 text-center shadow-glow-cyan">
              <TriorraMark size={84} />
              <p className="mt-4 font-display text-sm font-bold tracking-[0.16em] text-white">
                THREE MINDS &bull; ONE VISION
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Brand Philosophy + Mission & Vision */}
      <section className="bg-white py-20 dark:bg-midnight sm:py-24">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Brand Philosophy"
                title="Three Complementary Disciplines Converging as One"
              />
              <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {ABOUT_CONTENT.philosophy}
              </p>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <Reveal delay={0.05}>
                <div className="surface-card h-full p-7">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric/10 text-electric dark:bg-cyan-400/10 dark:text-cyan-400">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-midnight dark:text-white">
                    Our Mission
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    &ldquo;{company.mission}&rdquo;
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="surface-card h-full p-7">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric/10 text-electric dark:bg-cyan-400/10 dark:text-cyan-400">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-midnight dark:text-white">
                    Our Vision
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    &ldquo;{company.vision}&rdquo;
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-midnight/[0.06] bg-softgray py-20 dark:border-white/[0.06] dark:bg-navy/45 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Core Values"
            title="Principles Guiding Every Line of Code"
            align="center"
          />

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, idx) => (
              <StaggerItem key={value.title}>
                <div className="surface-card h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-bold tracking-widest text-electric dark:text-cyan-400">
                      0{idx + 1}
                    </span>
                    <Compass className="h-4 w-4 text-electric dark:text-cyan-400" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-midnight dark:text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Three-Founder Story & Editable Founder Profiles */}
      <section className="bg-white py-20 dark:bg-midnight sm:py-24">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="The Founding Trio"
                title="Three Founders. Shared Ownership."
              />
            </div>
            <div className="space-y-4 lg:col-span-7">
              {ABOUT_CONTENT.founderStory.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <FounderProfilesSection initialFounders={team} />
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="border-t border-midnight/[0.06] bg-softgray py-20 dark:border-white/[0.06] dark:bg-navy/45 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Company Roadmap"
            title="Milestones & Trajectory"
            description="How TRIORRA TECHNOLOGIES structures its progression from founding alignment to global engineering impact."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {COMPANY_TIMELINE.map((milestone, index) => (
              <Reveal key={milestone.phase} delay={index * 0.06}>
                <div className="surface-card relative flex h-full flex-col p-6">
                  <span className="inline-flex w-fit items-center rounded-full bg-electric/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-electric dark:bg-cyan-400/10 dark:text-cyan-400">
                    {milestone.phase}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-midnight dark:text-white">
                    {milestone.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {milestone.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
