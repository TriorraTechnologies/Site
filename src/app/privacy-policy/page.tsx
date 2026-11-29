import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-16 dark:bg-midnight sm:py-24">
      <div className="container-page max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric dark:text-cyan-400">
          Legal Documentation
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-midnight dark:text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          Effective Year: {SITE_CONFIG.copyrightYear} &bull; {SITE_CONFIG.name}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          <div>
            <h2 className="font-display text-lg font-bold text-midnight dark:text-white">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a project inquiry through our Contact page, we collect the
              information you voluntarily provide: your full name, email address,
              optional company name, selected service category, optional budget range,
              and project message. Technical request metadata (such as IP address and
              browser user agent) is processed strictly for rate limiting and abuse
              prevention.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-midnight dark:text-white">
              2. How We Use Submitted Information
            </h2>
            <p className="mt-2">
              Submitted contact details are used solely to evaluate and respond to your
              engineering or consulting inquiry. We do not sell, rent, or distribute
              your contact details to third-party data brokers.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-midnight dark:text-white">
              3. Data Storage &amp; Security
            </h2>
            <p className="mt-2">
              Inquiries are validated server-side and stored using parameterized
              PostgreSQL queries in production environments. Local browser storage is used
              only for non-sensitive UI preferences such as color theme selection and
              optional local preview edits on the About page.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-midnight dark:text-white">
              4. Your Rights &amp; Contact
            </h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your inquiry data
              by reaching out via our Contact page or our configured corporate email
              placeholder ({SITE_CONFIG.contactEmail}).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
