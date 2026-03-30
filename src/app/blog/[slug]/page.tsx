import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllSlugs, getPostBySlug, getAlternateSlug, getReadingTime } from "@/lib/posts";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE_URL, BLOG_URL, BLOG_RU_URL } from "@/lib/constants";
import Breadcrumbs from "@/components/Breadcrumbs";
import MarkdownContent from "@/components/MarkdownContent";
import Link from "next/link";

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs("en");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug, "en");
  if (!post) return {};

  const alternateRu = await getAlternateSlug(slug, "en");

  return {
    title: post.meta_title || post.title,
    description: post.meta_description,
    alternates: {
      canonical: `${BLOG_URL}/${post.slug}/`,
      languages: {
        en: `${BLOG_URL}/${post.slug}/`,
        ...(alternateRu ? { ru: `${BLOG_RU_URL}/${alternateRu}/` } : {}),
      },
    },
    openGraph: {
      title: post.og_title || post.meta_title || post.title,
      description: post.og_description || post.meta_description || "",
      url: `${BLOG_URL}/${post.slug}/`,
      type: "article",
      publishedTime: post.published_at || undefined,
      modifiedTime: post.updated_at || post.published_at || undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.og_title || post.meta_title || post.title,
      description: post.og_description || post.meta_description || "",
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug, "en");
  if (!post) notFound();

  const readingTime = getReadingTime(post.word_count, "en");

  const crumbs = [
    { name: "Home", url: SITE_URL },
    { name: "Blog", url: `${BLOG_URL}/` },
    { name: post.title, url: `${BLOG_URL}/${post.slug}/` },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(post, "en")) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(crumbs)) }}
      />

      <Breadcrumbs
        items={[
          { name: "Home", href: SITE_URL },
          { name: "Blog", href: "/blog/" },
          { name: post.title },
        ]}
      />

      <article className="mt-8">
        <header className="mb-8">
          <div className="flex items-center gap-3 text-sm text-text-dim">
            {post.keyword && (
              <span className="rounded-md bg-primary/10 px-2 py-1 text-primary">
                {post.keyword}
              </span>
            )}
            {post.published_at && (
              <time dateTime={post.published_at}>
                {new Date(post.published_at).toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            )}
            {readingTime && <span>{readingTime}</span>}
          </div>
          <h1 className="gradient-text mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
            {post.title}
          </h1>
          {post.meta_description && (
            <p className="mt-4 text-lg text-text-muted">{post.meta_description}</p>
          )}
        </header>

        <MarkdownContent content={post.content} />

        {post.secondary_keywords && post.secondary_keywords.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2">
            {post.secondary_keywords.map((tag) => (
              <span key={tag} className="rounded-lg border border-border px-3 py-1 text-sm text-text-dim">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="section-divider mt-12" />
        <div className="glass mt-8 rounded-xl p-6 text-center">
          <h3 className="font-heading text-xl font-bold">Try F/AI — AI Fitness Trainer</h3>
          <p className="mt-2 text-text-muted">
            Personal workout programs, AI chat with trainer, body analysis from photos.
          </p>
          <Link
            href="https://fai.fitgpt.pro/"
            className="btn-gradient mt-4 inline-block rounded-lg px-6 py-3 font-medium text-white"
          >
            Download for free
          </Link>
        </div>
      </article>
    </>
  );
}
