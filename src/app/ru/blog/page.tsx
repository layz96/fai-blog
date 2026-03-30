import type { Metadata } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { blogListSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE_URL, BLOG_URL, BLOG_RU_URL, SITE_DESCRIPTION_RU } from "@/lib/constants";
import PostCard from "@/components/PostCard";
import Breadcrumbs from "@/components/Breadcrumbs";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Блог — Фитнес, питание и ИИ-технологии",
  description: SITE_DESCRIPTION_RU,
  alternates: {
    canonical: `${BLOG_RU_URL}/`,
    languages: { en: `${BLOG_URL}/`, ru: `${BLOG_RU_URL}/` },
  },
  openGraph: {
    title: "F/AI Блог — Фитнес, питание и ИИ-технологии",
    description: SITE_DESCRIPTION_RU,
    url: `${BLOG_RU_URL}/`,
    type: "website",
    locale: "ru_RU",
  },
};

export default async function BlogPageRu() {
  const posts = await getPublishedPosts("ru");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema("ru")) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Главная", url: SITE_URL },
              { name: "Блог", url: `${BLOG_RU_URL}/` },
            ])
          ),
        }}
      />

      <Breadcrumbs items={[{ name: "Главная", href: SITE_URL }, { name: "Блог" }]} />

      <section className="mt-8">
        <h1 className="gradient-text font-heading text-4xl font-bold">Блог F/AI</h1>
        <p className="mt-3 max-w-2xl text-lg text-text-muted">
          Статьи о фитнесе, правильном питании, эффективных тренировках и ИИ-технологиях для здорового образа жизни.
        </p>
      </section>

      <section className="mt-10">
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} lang="ru" />
          ))}
        </div>
        {posts.length === 0 && (
          <p className="text-center text-text-muted py-20">Статьи скоро появятся!</p>
        )}
      </section>
    </>
  );
}
