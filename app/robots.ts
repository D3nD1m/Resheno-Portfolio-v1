import type { MetadataRoute } from "next";

const site = "https://resheno-portfolio-v1.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/proto/" },
    sitemap: `${site}/sitemap.xml`,
    host: site,
  };
}
