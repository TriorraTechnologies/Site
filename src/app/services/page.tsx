import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getLiveServices } from "@/lib/api/backend";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore TRIORRA TECHNOLOGIES capabilities across Artificial Intelligence & Machine Learning, Custom Software, Web & Mobile Apps, SaaS Product Development, Business Process Automation, Cloud & IT Solutions, and Technology Consulting.",
};

export default async function ServicesPage() {
  const services = await getLiveServices();

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-midnight py-20 text-white sm:py-24">
        <div
          className="absolute inset-0 bg-grid-dark bg-[size:36px_36px] opacity-60"
          aria-hidden="true"
        />
        <div
          className="absolute -top-32 left-1/3 h-80 w-80 rounded-full bg-electric/20 blur-[120px]"
          aria-hidden="true"
        />
        <div className="container-page relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Our Services
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            End-to-End Engineering Across AI, Software, Cloud &amp; Automation
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Eight specialized service practices engineered to take ambitious concepts from
            technical architecture to production deployment.
          </p>

          {/* Quick Anchor Navigation */}
          <nav
            aria-label="Service Categories"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-400"
              >
                {service.shortLabel}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Dedicated Service Sections */}
      <section className="bg-white py-16 dark:bg-midnight sm:py-20">
        <div className="container-page space-y-14">
          {services.map((service, idx) => (
            <Reveal key={service.id}>
              <article
                id={service.slug}
                className="surface-card scroll-mt-24 overflow-hidden p-7 sm:p-10"
              >
                <div className="grid gap-10 lg:grid-cols-12">
                  {/* Left Overview Column */}
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-electric/10 text-electric dark:bg-cyan-400/10 dark:text-cyan-400">
                        <ServiceIcon icon={service.icon} className="h-6 w-6" />
                      </div>
                      <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                        Service {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-midnight dark:text-white sm:text-3xl">
                      {service.title}
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.overview}
                    </p>

                    <div className="mt-6">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                        Technologies Used
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-midnight/10 bg-softgray px-3 py-1 text-xs font-medium text-midnight dark:border-white/10 dark:bg-midnight/80 dark:text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8">
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                      >
                        Discuss {service.shortLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Capabilities & Business Benefits Column */}
                  <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                    <div className="rounded-2xl border border-midnight/[0.07] bg-softgray/70 p-6 dark:border-white/[0.08] dark:bg-midnight/60">
                      <h3 className="font-display text-base font-bold text-midnight dark:text-white">
                        Key Capabilities
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {service.capabilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-electric dark:text-cyan-400"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-midnight/[0.07] bg-softgray/70 p-6 dark:border-white/[0.08] dark:bg-midnight/60">
                      <h3 className="font-display text-base font-bold text-midnight dark:text-white">
                        Business Benefits
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {service.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                              aria-hidden="true"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Need a Tailored Architecture?"
        description="Tell us about your technical objectives and we will recommend a practical roadmap spanning software, AI, and cloud infrastructure."
      />
    </>
  );
}
