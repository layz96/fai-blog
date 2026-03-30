import { getPublishedPosts } from "@/lib/posts";
import { BLOG_RU_URL, SITE_NAME, SITE_DESCRIPTION_RU } from "@/lib/constants";

export const revalidate = 3600;

export async function GET() {
  const posts = await getPublishedPosts("ru");

  const items = posts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${BLOG_RU_URL}/${post.slug}/</link>
      <guid isPermaLink="true">${BLOG_RU_URL}/${post.slug}/</guid>
      <description><![CDATA[${post.meta_description || ""}]]></description>
      <pubDate>${post.published_at ? new Date(post.published_at).toUTCString() : ""}</pubDate>
    </item>`
    )
    .join("");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME} Блог</title>
    <link>${BLOG_RU_URL}/</link>
    <description>${SITE_DESCRIPTION_RU}</description>
    <language>ru</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${BLOG_RU_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`;

  return new Response(feed.trim(), {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
