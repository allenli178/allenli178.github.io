import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { site } from "../config/site";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = async ({ site: astroSite }) => {
  const origin = astroSite?.origin ?? "https://example.com";
  // 项目页挂在 /Astron 下，站内绝对地址要把 base 带上
  const prefix = import.meta.env.BASE_URL.replace(/\/$/, "");

  const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const items = posts
    .map((post) =>
      [
        "    <item>",
        "      <title>" + escapeXml(post.data.title) + "</title>",
        "      <description>" + escapeXml(post.data.description) + "</description>",
        "      <link>" + origin + prefix + "/blog/" + post.id + "/</link>",
        '      <guid isPermaLink="true">' + origin + prefix + "/blog/" + post.id + "/</guid>",
        "      <pubDate>" + post.data.pubDate.toUTCString() + "</pubDate>",
        "    </item>",
      ].join("\n"),
    )
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    "  <channel>",
    "    <title>" + escapeXml(site.name) + "</title>",
    "    <link>" + origin + prefix + "/</link>",
    "    <description>" + escapeXml(site.description) + "</description>",
    "    <language>zh-CN</language>",
    "    <lastBuildDate>" + new Date().toUTCString() + "</lastBuildDate>",
    items,
    "  </channel>",
    "</rss>",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
