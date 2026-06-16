import type { MetadataRoute } from "next";

// IMPORTANT: change this to your real domain after deploying to Vercel.
const BASE_URL = "https://your-store.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
