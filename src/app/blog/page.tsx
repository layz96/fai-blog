import type { Metadata } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { blogListSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE_URL, BLOG_URL, BLOG_RU_URL, SITE_DESCRIPTION_EN } from "@/lib/constants";
import PostCard from "@/components/PostCard";
import Breadcrumbs from "@/components/Breadcrumbs";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog — Fitness, Nutrition & AI Technologies",
  description: SITE_DESCRIPTION_EN,
  alternates: {
    canonical: `${BLOG_URL}/`,
    languages: { en: `${BLOG_URL}/`, ru: `${BLOG_RU_URL}/` },
  },
  openGraph: {
    title: "F/AI Blog — Fitness, Nutrition & AI Technologies",
    description: SITE_DESCRIPTION_EN,
    url: `${BLOG_URL}/`,
    type: "website",
  },
};

export default async function BlogPage() {
  const posts = await getPublishedPosts("en");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema("en")) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: SITE_URL },
              { name: "Blog", url: `${BLOG_URL}/` },
            ])
          ),
        }}
      />

      <Breadcrumbs items={[{ name: "Home", href: SITE_URL }, { name: "Blog" }]} />

      <section className="mt-8">
        <h1 className="gradient-text font-heading text-4xl font-bold">F/AI Blog</h1>
        <p className="mt-3 max-w-2xl text-lg text-text-muted">
          Articles about fitness, nutrition, workouts, and AI technologies for a healthy lifestyle.
        </p>
      </section>

      <section className="mt-10">
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} lang="en" />
          ))}
        </div>
        {posts.length === 0 && (
          <p className="text-center text-text-muted py-20">Articles coming soon!</p>
        )}
      </section>
    </>
  );
}
