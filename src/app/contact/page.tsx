import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone, ShieldCheck, ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { getLiveCompanyInfo } from "@/lib/api/backend";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Let's Build Something Extraordinary. Start a conversation with TRIORRA TECHNOLOGIES about AI, custom software, web & mobile development, SaaS, automation, or cloud & IT consulting.",
};

export default async function ContactPage() {
  const company = await getLiveCompanyInfo();

  const socialChannels = [
    {
      name: "LinkedIn",
      href: company.linkedinUrl || null,
      placeholder: "linkedin.com/company/triorra-technologies (Editable Placeholder)",
    },
    {
      name: "Instagram",
      href: company.instagramUrl || null,
      placeholder: "@triorratechnologies (Editable Placeholder)",
    },
    {
      name: "GitHub",
      href: company.githubUrl || null,
      placeholder: "github.com/triorra-technologies (Editable Placeholder)",
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-midnight py-20 text-white sm:py-24">
        <div
          className="absolute inset-0 bg-grid-dark bg-[size:36px_36px] opacity-60"
          aria-hidden="true"
        />
        <div
          className="absolute -top-28 left-1/4 h-72 w-72 rounded-full bg-electric/20 blur-[110px]"
          aria-hidden="true"
        />
        <div className="container-page relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Contact Us
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s Build Something Extraordinary.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Whether you are exploring an AI initiative, launching a SaaS platform, or
            modernizing core business software, our founding engineers are ready to
            collaborate.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-midnight sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="surface-card p-8 text-sm text-slate-500 dark:text-slate-400">
                  Loading contact form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          {/* Direct Channels & Editable Placeholders */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="surface-card p-7">
              <h2 className="font-display text-xl font-bold text-midnight dark:text-white">
                Corporate Contact Details
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Editable corporate contact placeholders—manageable directly via the{" "}
                <a href="/admin" className="font-semibold text-electric hover:underline dark:text-cyan-400">
                  Admin Dashboard
                </a>{" "}
                or environment variables.
              </p>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric/10 text-electric dark:bg-cyan-400/10 dark:text-cyan-400">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Official Email
                    </p>
                    <p className="mt-1 break-all font-mono text-sm text-midnight dark:text-white">
                      {company.contactEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric/10 text-electric dark:bg-cyan-400/10 dark:text-cyan-400">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Phone Number
                    </p>
                    <p className="mt-1 font-mono text-sm text-midnight dark:text-white">
                      {company.contactPhone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric/10 text-electric dark:bg-cyan-400/10 dark:text-cyan-400">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Business Address
                    </p>
                    <p className="mt-1 text-sm text-midnight dark:text-white">
                      {company.officeAddress}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card p-7">
              <h2 className="font-display text-xl font-bold text-midnight dark:text-white">
                Social Media Channels
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Configure live LinkedIn, Instagram, and GitHub URLs in Company Settings inside the Admin Portal.
              </p>

              <ul className="mt-5 space-y-3">
                {socialChannels.map((channel) => (
                  <li key={channel.name}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-midnight/10 bg-softgray px-4 py-3 text-sm font-medium text-midnight transition-colors hover:border-electric hover:text-electric dark:border-white/10 dark:bg-midnight/70 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-400"
                      >
                        <span>{channel.name}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <div className="flex items-center justify-between rounded-xl border border-dashed border-midnight/15 bg-softgray/60 px-4 py-3 text-sm dark:border-white/15 dark:bg-midnight/40">
                        <div>
                          <span className="font-semibold text-midnight dark:text-white">
                            {channel.name}
                          </span>
                          <span className="mt-0.5 block font-mono text-xs text-slate-500 dark:text-slate-400">
                            {channel.placeholder}
                          </span>
                        </div>
                        <span className="rounded-md bg-midnight/5 px-2 py-1 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                          Editable
                        </span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-electric/20 bg-electric/[0.04] p-6 dark:border-cyan-400/20 dark:bg-cyan-400/[0.05]">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-electric dark:text-cyan-400"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Inquiries are validated on both frontend and FastAPI/PostgreSQL backend
                  endpoints, protected by honeypot spam screening and IP rate limiting.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
