import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import {
  JsonLd,
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildFaqSchema
} from "@/components/json-ld";
import { BLOG_POSTS, getBlogPostBySlug, getRelatedPosts } from "@/lib/blog-data";
import { buildPageMetadata } from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested Skill Hunter blog article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true
    });
  }

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: [post.authorName]
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedPosts(post.relatedSlugs);

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` }
          ]),
          buildBlogPostingSchema({
            title: post.title,
            description: post.description,
            slug: post.slug,
            publishedAt: post.publishedAt,
            updatedAt: post.updatedAt,
            authorName: post.authorName,
            keywords: post.keywords
          }),
          buildFaqSchema(post.faqs)
        ]}
      />
      <SiteNavbar />
      <main className="bg-white">
        <article className="section-pad pt-12">
          <div className="container-shell max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-xs font-medium text-slate-500">
              <Link href="/" className="hover:text-slate-900">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/blog" className="hover:text-slate-900">Blog</Link>
              <span className="mx-2">/</span>
              <span className="text-slate-900">{post.category}</span>
            </nav>

            <header>
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
                <span className="pill bg-blue-50 px-3 py-1 font-semibold text-blue-700">{post.category}</span>
                <span>{post.readTime}</span>
                <span aria-hidden="true">•</span>
                <time dateTime={post.publishedAt}>
                  Published{" "}
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })}
                </time>
              </div>

              <h1 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-slate-950 md:text-5xl">
                {post.title}
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-slate-600">{post.intro}</p>
              <p className="mt-3 text-xs font-medium text-slate-500">By {post.authorName}</p>
            </header>

            {/* Key Takeaways */}
            <aside className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/70 p-6">
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-blue-900">
                Key Takeaways
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-800">
                {post.takeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Table of Contents */}
            <nav aria-label="Article contents" className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">In This Guide</p>
              <ol className="mt-3 space-y-1.5 text-sm font-medium text-slate-700">
                {post.sections.map((section, idx) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="transition hover:text-[var(--primary)]">
                      {idx + 1}. {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Sections */}
            <div className="mt-10 space-y-10">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-heading text-2xl font-bold text-slate-950 md:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-700">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                  </div>
                  {section.bullets ? (
                    <ul className="mt-5 space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-sm leading-relaxed text-slate-700">
                      {section.bullets.map((item) => (
                        <li key={item.slice(0, 40)} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.callout ? (
                    <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
                      <p className="font-heading text-base font-bold text-slate-950">{section.callout.title}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{section.callout.body}</p>
                      {section.callout.linkHref && section.callout.linkLabel ? (
                        <Link
                          href={section.callout.linkHref}
                          className="mt-3 inline-flex items-center text-sm font-semibold text-emerald-800 hover:underline"
                        >
                          {section.callout.linkLabel} →
                        </Link>
                      ) : null}
                    </div>
                  ) : null}
                </section>
              ))}
            </div>

            {/* Article FAQs */}
            <section className="mt-12 border-t border-slate-200 pt-10">
              <h2 className="font-heading text-2xl font-bold text-slate-950">Frequently Asked Questions</h2>
              <div className="mt-5 space-y-4">
                {post.faqs.map((faq) => (
                  <details key={faq.q} className="card p-5" open={faq.q === post.faqs[0].q}>
                    <summary className="cursor-pointer list-none font-semibold text-slate-900">{faq.q}</summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* In-article CTA */}
            <section className="mt-12 rounded-2xl bg-slate-950 p-8 text-center text-slate-50">
              <h2 className="font-heading text-2xl font-bold">{post.cta.heading}</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300">{post.cta.body}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Link
                  href={post.cta.primaryHref}
                  className="pill bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                >
                  {post.cta.primaryLabel}
                </Link>
                <Link
                  href={post.cta.secondaryHref}
                  className="pill border border-slate-700 px-7 py-3 text-sm font-semibold text-white transition hover:border-slate-400"
                >
                  {post.cta.secondaryLabel}
                </Link>
              </div>
            </section>
          </div>
        </article>

        {/* Related Guides */}
        {related.length > 0 ? (
          <section className="section-pad border-t border-slate-100 bg-[var(--section)]">
            <div className="container-shell max-w-5xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-heading text-2xl font-bold text-slate-950">Related Guides</h2>
                <Link href="/blog" className="text-sm font-semibold text-[var(--primary)] hover:underline">
                  View all articles →
                </Link>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="card group flex flex-col justify-between bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue-300"
                  >
                    <div>
                      <span className="text-xs font-semibold text-blue-700">{item.category}</span>
                      <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-slate-950 group-hover:text-[var(--primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.description}</p>
                    </div>
                    <span className="mt-4 text-xs font-semibold text-[var(--primary)]">Read guide →</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
