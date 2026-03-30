import { SITE_URL, BLOG_URL, BLOG_RU_URL, SITE_NAME, AUTHOR } from "./constants";
import type { BlogPost } from "./posts";
import type { Lang } from "./i18n";

export function articleSchema(post: BlogPost, lang: Lang) {
  const base = lang === "ru" ? BLOG_RU_URL : BLOG_URL;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.meta_description,
    datePublished: post.published_at,
    dateModified: post.updated_at || post.published_at,
    author: {
      "@type": "Organization",
      name: AUTHOR,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${base}/${post.slug}/`,
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function blogListSchema(lang: Lang) {
  const base = lang === "ru" ? BLOG_RU_URL : BLOG_URL;
  const desc =
    lang === "ru"
      ? "Статьи о фитнесе, питании, тренировках и ИИ-технологиях"
      : "Articles about fitness, nutrition, workouts, and AI technologies";
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_NAME} Blog`,
    description: desc,
    url: `${base}/`,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}
