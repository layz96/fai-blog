import { getPublishedPosts } from "@/lib/posts";
import { BLOG_URL, SITE_NAME, SITE_DESCRIPTION_EN } from "@/lib/constants";

export const revalidate = 3600;

export async function GET() {
  const posts = await getPublishedPosts("en");

  const items = posts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${BLOG_URL}/${post.slug}/</link>
      <guid isPermaLink="true">${BLOG_URL}/${post.slug}/</guid>
      <description><![CDATA[${post.meta_description || ""}]]></description>
      <pubDate>${post.published_at ? new Date(post.published_at).toUTCString() : ""}</pubDate>
    </item>`
    )
    .join("");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME} Blog</title>
    <link>${BLOG_URL}/</link>
    <description>${SITE_DESCRIPTION_EN}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${BLOG_URL}/feed.xml" rel="self" type="application/rss+xml"/>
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
