import type { Metadata } from "next";
import Link from "next/link";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd, buildBreadcrumbSchema } from "@/components/json-ld";
import { BLOG_POSTS } from "@/lib/blog-data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Resume, ATS & AI Job Search Blog",
  description:
    "Practical, original guides on checking your resume ATS score, fixing rejection triggers, identifying skill gaps, optimizing for AI recruitment, and matching better jobs.",
  path: "/blog",
  keywords: [
    "ATS resume tips",
    "resume advice blog",
    "how to check resume ATS score",
    "skill gap analysis guide",
    "AI recruitment tips",
    "AI job matching guide"
  ]
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" }
        ])}
      />
      <SiteNavbar />
      <main>
        <section className="section-pad pb-10 pt-12">
          <div className="container-shell max-w-4xl text-center">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs font-medium text-slate-500">
              <Link href="/" className="hover:text-slate-900">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-slate-900">Blog</span>
            </nav>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
              Resume &amp; Career Advice
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-slate-950 md:text-5xl">
              Skill Hunter ATS &amp; Job Search Guides
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
              Clear, actionable advice on passing applicant tracking systems, uncovering skill gaps, writing stronger
              bullets, and matching with better-fit roles.
            </p>
          </div>
        </section>

        <section className="section-pad pt-4">
          <div className="container-shell grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="card group flex flex-col justify-between p-6 transition hover:-translate-y-0.5 hover:border-blue-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="pill inline-flex bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {post.category}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{post.readTime}</span>
                  </div>
                  <h2 className="mt-4 font-heading text-xl font-bold leading-snug text-slate-950 group-hover:text-[var(--primary)]">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{post.description}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <time dateTime={post.publishedAt}>
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric"
                    })}
                  </time>
                  <span className="font-semibold text-[var(--primary)]">Read article →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="section-pad bg-slate-950 text-slate-50">
          <div className="container-shell text-center">
            <h2 className="font-heading text-3xl font-bold">Put These Guides Into Action</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
              Upload your resume to Skill Hunter to run an instant ATS score check, surface skill gaps, and explore
              matched roles.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link
                href="/dashboard"
                className="pill bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
              >
                Analyze My Resume
              </Link>
              <Link
                href="/ats-resume-checker"
                className="pill border border-slate-700 px-8 py-3 text-sm font-semibold text-white transition hover:border-slate-400"
              >
                ATS Resume Checker
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
