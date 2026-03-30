import Link from "next/link";
import type { BlogPost } from "@/lib/posts";
import { getReadingTime } from "@/lib/posts";
import type { Lang } from "@/lib/i18n";
import { blogBasePath } from "@/lib/i18n";

export default function PostCard({ post, lang }: { post: BlogPost; lang: Lang }) {
  const blogPath = blogBasePath(lang);
  const readingTime = getReadingTime(post.word_count, lang);

  return (
    <article className="feature-card glass group rounded-xl p-6">
      <Link href={`${blogPath}/${post.slug}/`} className="block">
        <div className="flex items-center gap-3 text-xs text-text-dim">
          {post.keyword && (
            <span className="rounded-md bg-primary/10 px-2 py-1 text-primary">
              {post.keyword}
            </span>
          )}
          {post.published_at && (
            <time dateTime={post.published_at}>
              {new Date(post.published_at).toLocaleDateString(
                lang === "ru" ? "ru-RU" : "en-US",
                { day: "numeric", month: "long", year: "numeric" }
              )}
            </time>
          )}
          {readingTime && <span>{readingTime}</span>}
        </div>
        <h2 className="mt-3 font-heading text-xl font-bold text-text-main transition-colors group-hover:text-primary">
          {post.title}
        </h2>
        {post.meta_description && (
          <p className="mt-2 text-sm leading-relaxed text-text-muted line-clamp-3">
            {post.meta_description}
          </p>
        )}
      </Link>
    </article>
  );
}
