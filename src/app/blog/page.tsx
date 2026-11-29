import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, User } from "lucide-react";
import { getLiveBlogPosts } from "@/lib/api/backend";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights & Engineering Blog",
  description:
    "Technical architecture notes, applied AI guides, and engineering perspectives from TRIORRA TECHNOLOGIES.",
};

export default async function BlogPage() {
  const posts = await getLiveBlogPosts();

  return (
    <>
      <section className="relative overflow-hidden bg-midnight py-20 text-white sm:py-24">
        <div
          className="absolute inset-0 bg-grid-dark bg-[size:36px_36px] opacity-60"
          aria-hidden="true"
        />
        <div
          className="absolute -top-28 right-1/3 h-72 w-72 rounded-full bg-electric/20 blur-[110px]"
          aria-hidden="true"
        />
        <div className="container-page relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Insights &amp; Engineering Journal
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Perspectives on AI, Systems Architecture &amp; Product Craft
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Publish, edit, and organize engineering notes directly through the TRIORRA
            Admin CMS backed by FastAPI and PostgreSQL.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-midnight sm:py-20">
        <div className="container-page">
          {posts.length === 0 ? (
            <Reveal>
              <div className="surface-card p-10 text-center">
                <BookOpen className="mx-auto h-8 w-8 text-electric dark:text-cyan-400" />
                <h2 className="mt-4 font-display text-xl font-bold text-midnight dark:text-white">
                  No Articles Published Yet
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Publish your first engineering insight from the Admin Dashboard.
                </p>
              </div>
            </Reveal>
          ) : (
            <StaggerGrid className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <StaggerItem key={post.slug}>
                  <article className="surface-card group flex h-full flex-col overflow-hidden p-7 hover:-translate-y-1 hover:border-electric/35 dark:hover:border-cyan-400/35">
                    {post.coverImageUrl && (
                      <div className="mb-5 overflow-hidden rounded-xl border border-midnight/[0.08] dark:border-white/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={post.coverImageUrl}
                          alt={post.title}
                          className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="rounded-full bg-electric/10 px-3 py-1 text-electric dark:bg-cyan-400/10 dark:text-cyan-400">
                        {post.category}
                      </span>
                      {post.publishedAt && (
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {new Date(post.publishedAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold tracking-tight text-midnight transition-colors group-hover:text-electric dark:text-white dark:group-hover:text-cyan-400">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {post.excerpt}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-midnight/[0.07] pt-4 text-xs dark:border-white/[0.08]">
                      <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        <User className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.authorLabel}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-electric dark:text-cyan-400"
                      >
                        Read
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
