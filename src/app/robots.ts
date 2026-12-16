import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const disallowedPaths = ["/westendevents-admin-portal", "/admin", "/api/admin/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: disallowedPaths,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "GPTBot",
          "OAI-SearchBot",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
        ],
        allow: "/",
        disallow: disallowedPaths,
      },
    ],
    sitemap: "https://www.westendevent.com/sitemap.xml",
  };
}
