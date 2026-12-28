import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/blog-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
    lastModified: string;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0, lastModified: "2026-12-28" },
    { path: "/features", changeFrequency: "weekly", priority: 0.9, lastModified: "2026-12-28" },
    { path: "/ats-resume-checker", changeFrequency: "weekly", priority: 0.9, lastModified: "2026-12-28" },
    { path: "/ai-job-matching", changeFrequency: "weekly", priority: 0.9, lastModified: "2026-12-28" },
    { path: "/pricing", changeFrequency: "weekly", priority: 0.85, lastModified: "2026-12-28" },
    { path: "/blog", changeFrequency: "weekly", priority: 0.85, lastModified: "2026-12-28" },
    { path: "/prep", changeFrequency: "weekly", priority: 0.75, lastModified: "2026-12-28" },
    { path: "/news", changeFrequency: "daily", priority: 0.7, lastModified: "2026-12-28" },
    { path: "/platform", changeFrequency: "monthly", priority: 0.65, lastModified: "2026-12-28" }
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8
  }));

  return [...staticEntries, ...blogEntries];
}
