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
  const slugs = await getAllSlugs("ru");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug, "ru");
  if (!post) return {};

  const alternateEn = await getAlternateSlug(slug, "ru");

  return {
    title: post.meta_title || post.title,
    description: post.meta_description,
    alternates: {
      canonical: `${BLOG_RU_URL}/${post.slug}/`,
      languages: {
        ru: `${BLOG_RU_URL}/${post.slug}/`,
        ...(alternateEn ? { en: `${BLOG_URL}/${alternateEn}/` } : {}),
      },
    },
    openGraph: {
      title: post.og_title || post.meta_title || post.title,
      description: post.og_description || post.meta_description || "",
      url: `${BLOG_RU_URL}/${post.slug}/`,
      type: "article",
      publishedTime: post.published_at || undefined,
      modifiedTime: post.updated_at || post.published_at || undefined,
      locale: "ru_RU",
    },
    twitter: {
      card: "summary_large_image",
      title: post.og_title || post.meta_title || post.title,
      description: post.og_description || post.meta_description || "",
    },
  };
}

export default async function PostPageRu({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug, "ru");
  if (!post) notFound();

  const readingTime = getReadingTime(post.word_count, "ru");

  const crumbs = [
    { name: "Главная", url: SITE_URL },
    { name: "Блог", url: `${BLOG_RU_URL}/` },
    { name: post.title, url: `${BLOG_RU_URL}/${post.slug}/` },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(post, "ru")) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(crumbs)) }}
      />

      <Breadcrumbs
        items={[
          { name: "Главная", href: SITE_URL },
          { name: "Блог", href: "/ru/blog/" },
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
                {new Date(post.published_at).toLocaleDateString("ru-RU", {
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
          <h3 className="font-heading text-xl font-bold">Попробуй F/AI — ИИ фитнес-тренер</h3>
          <p className="mt-2 text-text-muted">
            Персональные программы тренировок, AI-чат с тренером, анализ тела по фото.
          </p>
          <Link
            href="https://fai.fitgpt.pro/"
            className="btn-gradient mt-4 inline-block rounded-lg px-6 py-3 font-medium text-white"
          >
            Скачать бесплатно
          </Link>
        </div>
      </article>
    </>
  );
}
