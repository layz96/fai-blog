import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { BLOG_URL, BLOG_RU_URL } from "@/lib/constants";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [enPosts, ruPosts] = await Promise.all([
    getPublishedPosts("en"),
    getPublishedPosts("ru"),
  ]);

  const enEntries = enPosts.map((post) => ({
    url: `${BLOG_URL}/${post.slug}/`,
    lastModified: new Date(post.updated_at || post.published_at || post.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: {
      languages: {
        en: `${BLOG_URL}/${post.slug}/`,
        ru: `${BLOG_RU_URL}/${post.slug}/`,
      },
    },
  }));

  const ruEntries = ruPosts.map((post) => ({
    url: `${BLOG_RU_URL}/${post.slug}/`,
    lastModified: new Date(post.updated_at || post.published_at || post.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: {
      languages: {
        en: `${BLOG_URL}/${post.slug}/`,
        ru: `${BLOG_RU_URL}/${post.slug}/`,
      },
    },
  }));

  return [
    {
      url: `${BLOG_URL}/`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
      alternates: {
        languages: { en: `${BLOG_URL}/`, ru: `${BLOG_RU_URL}/` },
      },
    },
    {
      url: `${BLOG_RU_URL}/`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
      alternates: {
        languages: { en: `${BLOG_URL}/`, ru: `${BLOG_RU_URL}/` },
      },
    },
    ...enEntries,
    ...ruEntries,
  ];
}
