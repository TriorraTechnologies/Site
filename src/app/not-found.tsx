import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { TriorraMark } from "@/components/brand/TriorraLogo";

export default function NotFound() {
  return (
    <section className="flex min-h-[72vh] items-center justify-center bg-white py-20 dark:bg-midnight">
      <div className="container-page flex flex-col items-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-midnight/10 bg-softgray dark:border-white/10 dark:bg-navy">
          <TriorraMark size={48} />
        </div>
        <p className="mt-6 font-display text-xs font-bold uppercase tracking-[0.22em] text-electric dark:text-cyan-400">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-midnight dark:text-white sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-md text-base text-slate-600 dark:text-slate-300">
          The route you requested does not exist or may have moved. Navigate back to
          explore TRIORRA TECHNOLOGIES.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-midnight/15 px-5 py-3 text-sm font-semibold text-midnight transition-colors hover:border-electric hover:text-electric dark:border-white/20 dark:text-white dark:hover:border-cyan-400"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
