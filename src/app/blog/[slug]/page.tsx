import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { DEFAULT_BLOG_POSTS, getLiveBlogPostBySlug } from "@/lib/api/backend";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const dynamic = "force-dynamic";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return DEFAULT_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getLiveBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getLiveBlogPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = post.content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      <section className="bg-midnight py-16 text-white sm:py-20">
        <div className="container-page max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Insights
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium">
            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-cyan-400">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              {post.authorLabel}
            </span>
            {post.publishedAt && (
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            )}
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {post.excerpt}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-midnight sm:py-20">
        <article className="container-page max-w-4xl">
          {post.coverImageUrl && (
            <div className="mb-10 overflow-hidden rounded-2xl border border-midnight/10 dark:border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImageUrl}
                alt={post.title}
                className="max-h-[420px] w-full object-cover"
              />
            </div>
          )}

          <div className="space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
            {paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </article>
      </section>

      <CtaBanner />
    </>
  );
}
