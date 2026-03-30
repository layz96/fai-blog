import { supabase } from "./supabase";
import type { Lang } from "./i18n";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  language: string;
  status: string;
  content: string;
  meta_title: string | null;
  meta_description: string | null;
  og_title: string | null;
  og_description: string | null;
  keyword: string | null;
  secondary_keywords: string[] | null;
  author: string;
  word_count: number | null;
  published_at: string | null;
  created_at: string;
  updated_at: string | null;
}

const LIST_FIELDS =
  "id, slug, title, language, status, meta_title, meta_description, og_title, og_description, keyword, secondary_keywords, author, word_count, published_at, created_at, updated_at";

export function getReadingTime(wordCount: number | null, lang: Lang): string {
  if (!wordCount) return "";
  const wpm = lang === "ru" ? 200 : 250;
  const minutes = Math.max(1, Math.ceil(wordCount / wpm));
  return lang === "ru" ? `${minutes} мин чтения` : `${minutes} min read`;
}

export async function getPublishedPosts(lang: Lang): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select(LIST_FIELDS)
    .eq("status", "published")
    .eq("language", lang)
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
  return (data as BlogPost[]) || [];
}

export async function getPostBySlug(
  slug: string,
  lang: Lang
): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("language", lang)
    .eq("status", "published")
    .single();

  if (error || !data) return null;
  return data as BlogPost;
}

export async function getAllSlugs(lang: Lang): Promise<string[]> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("slug")
    .eq("status", "published")
    .eq("language", lang);

  if (error || !data) return [];
  return data.map((row) => row.slug);
}

export async function getAlternateSlug(
  slug: string,
  fromLang: Lang
): Promise<string | null> {
  const targetLang = fromLang === "en" ? "ru" : "en";
  const { data } = await supabase
    .from("blog_posts")
    .select("slug")
    .eq("slug", slug)
    .eq("language", targetLang)
    .eq("status", "published")
    .single();

  return data?.slug || null;
}
