const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ravienterprisesre.com";
const siteUrl = rawSiteUrl.replace(/\/+$/, "");

const PRIVATE_PATHS = ["/owner", "/api/", "/sign-in", "/register"];

const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
  "Bingbot",
];

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: PRIVATE_PATHS,
      })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
