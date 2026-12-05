import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MaskedReveal } from "@/components/ui/MotionPrimitives";

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  title = "Have an Idea? Let's Build It Together.",
  description = "Partner with TRIORRA TECHNOLOGIES to architect intelligent software, resilient SaaS platforms, and practical AI systems tailored to your business.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel = "Explore Our Services",
  secondaryHref = "/services",
}: CtaBannerProps) {
  return (
    <section className="border-t border-ivory/10 bg-abyss py-20 text-ivory sm:py-28">
      <div className="container-page">
        <div className="border border-ivory/15 bg-midnight px-6 py-14 sm:px-14 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
              Three Minds. One Vision. Infinite Possibilities.
            </p>
            <MaskedReveal>
              <h2 className="editorial-display mt-4 font-display text-3xl font-bold text-ivory sm:text-5xl">
                {title}
              </h2>
            </MaskedReveal>
            <p className="mt-5 text-base leading-relaxed text-silver/85 sm:text-lg">
              {description}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={primaryHref}
                className="group inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-semibold text-abyss transition-colors hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>{primaryLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-7 py-3.5 text-sm font-semibold text-ivory transition-colors hover:border-ivory hover:bg-ivory/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
