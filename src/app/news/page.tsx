import type { Metadata } from "next";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { NewsContent } from "@/components/news-content";
import { fetchNewsForCategory, parseCategory } from "@/lib/services/news-service";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Career, Technology & Business News for Job Seekers",
  description:
    "Stay updated with curated technology, business, and career market news while optimizing your resume and applying for new roles.",
  path: "/news",
  keywords: [
    "career news",
    "technology job market",
    "hiring trends",
    "Skill Hunter news"
  ]
});

// Opt into ISR: the server-rendered HTML is cached for 5 minutes.
// Category switches that land server-side get a fresh render after TTL.
export const revalidate = 300;

type Props = {
  searchParams: Promise<{ category?: string }>;
};

export default async function NewsPage({ searchParams }: Props) {
  const params = await searchParams;
  const category = parseCategory(params.category);
  const { articles, error } = await fetchNewsForCategory(category, 12);

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteNavbar />
      <NewsContent
        initialArticles={articles}
        initialCategory={category}
        initialError={error}
      />
      <SiteFooter />
    </div>
  );
}

