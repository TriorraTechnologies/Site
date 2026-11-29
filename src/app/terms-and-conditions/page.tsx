import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions for ${SITE_CONFIG.name}.`,
};

export default function TermsAndConditionsPage() {
  return (
    <section className="bg-white py-16 dark:bg-midnight sm:py-24">
      <div className="container-page max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric dark:text-cyan-400">
          Legal Documentation
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-midnight dark:text-white sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          Effective Year: {SITE_CONFIG.copyrightYear} &bull; {SITE_CONFIG.name}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          <div>
            <h2 className="font-display text-lg font-bold text-midnight dark:text-white">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing the {SITE_CONFIG.name} website, you agree to use this site
              for lawful informational and business inquiry purposes in accordance with
              these Terms &amp; Conditions.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-midnight dark:text-white">
              2. Intellectual Property &amp; Demonstration Concepts
            </h2>
            <p className="mt-2">
              All original branding, geometric marks, architectural descriptions, and
              demonstration project concepts presented on this website remain the
              intellectual property of {SITE_CONFIG.name}. Demonstration projects are
              provided strictly to illustrate engineering capabilities and do not
              represent third-party client endorsements.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-midnight dark:text-white">
              3. Project Engagements
            </h2>
            <p className="mt-2">
              Submitting an inquiry via the Contact form initiates a preliminary
              technical conversation and does not establish a binding service contract.
              Formal engagements are governed by mutually executed statements of work
              and master service agreements.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-midnight dark:text-white">
              4. Acceptable Use
            </h2>
            <p className="mt-2">
              Automated scraping, denial-of-service attempts, unauthorized administrative
              access attempts, or submission of fraudulent or malicious payloads to our API
              endpoints is strictly prohibited.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
