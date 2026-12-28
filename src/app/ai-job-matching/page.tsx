import type { Metadata } from "next";
import Link from "next/link";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/json-ld";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Job Matching Tool – Match Your Resume to Better-Fit Roles",
  description:
    "Discover roles that truly fit your skills and experience with Skill Hunter's AI job matching tool. Compare parsed resumes against job requirements and close skill gaps faster.",
  path: "/ai-job-matching",
  keywords: [
    "AI job matching tool",
    "resume job matcher",
    "AI resume analyzer",
    "resume skill gap analysis",
    "job fit scoring",
    "ATS resume checker"
  ]
});

const steps = [
  {
    step: "Step 01",
    title: "Structured Skill & Experience Extraction",
    body: "Rather than matching on a single job title keyword, Skill Hunter parses your skills, projects, tools, work history, and education into a rich candidate profile."
  },
  {
    step: "Step 02",
    title: "Requirement Overlap & Fit Scoring",
    body: "Each job opportunity is compared against your parsed resume profile to identify overlapping strengths, relevant domains, and missing requirements."
  },
  {
    step: "Step 03",
    title: "Actionable Gap & Tailoring Guidance",
    body: "Before you apply, inspect whether a gap is simply a missing keyword or a real skill to build—then tailor your resume with clear, truthful updates."
  }
];

const comparisons = [
  {
    aspect: "Discovery Signal",
    traditional: "Exact job title keyword searches",
    skillHunter: "Structured overlap across skills, experience, projects & education"
  },
  {
    aspect: "Application Strategy",
    traditional: "High-volume applying with low visibility",
    skillHunter: "Targeted applications focused on realistic role fit"
  },
  {
    aspect: "Gap Awareness",
    traditional: "Find out after rejection (or never)",
    skillHunter: "Critical vs. recommended skill gaps surfaced before applying"
  },
  {
    aspect: "Follow-Through",
    traditional: "Scattered spreadsheets and bookmarks",
    skillHunter: "Connected ATS score checks, prep quizzes & application tracking"
  }
];

const faqs = [
  {
    q: "How does an AI job matching tool differ from a normal job board search?",
    a: "Standard job boards rely mainly on title and location filters. An AI job matching tool reads your full parsed resume—including tools, projects, and transferable skills—to surface roles aligned with your actual capabilities."
  },
  {
    q: "What if I only match part of a job posting?",
    a: "Partial matches are often still worth pursuing if your core fundamentals align. Skill Hunter helps distinguish between critical requirements and nice-to-have bonuses so you can decide whether to tailor your resume now or upskill first."
  },
  {
    q: "Can recruiters use Skill Hunter for candidate matching too?",
    a: "Yes. HR and recruiter accounts get a dedicated dashboard with structured candidate tables, pipeline boards, and resume analysis drawers to evaluate fit consistently."
  }
];

export default function AiJobMatchingPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "AI Job Matching", path: "/ai-job-matching" }
          ]),
          buildFaqSchema(faqs)
        ]}
      />
      <SiteNavbar />
      <main>
        <section className="section-pad pb-12 pt-12">
          <div className="container-shell max-w-4xl text-center">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs font-medium text-slate-500">
              <Link href="/" className="hover:text-slate-900">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-slate-900">AI Job Matching</span>
            </nav>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
              AI Job Matching Tool
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-slate-950 md:text-5xl">
              Match Your Resume to Roles Where Your Skills Truly Stand Out
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              Stop applying blindly to hundreds of listings. Skill Hunter compares your parsed resume against real role
              requirements to surface stronger job matches and highlight what to optimize before applying.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/dashboard"
                className="pill bg-[var(--primary)] px-7 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
              >
                Find Your Job Matches
              </Link>
              <Link
                href="/blog/how-ai-job-matching-works"
                className="pill border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-900"
              >
                How AI Job Matching Works
              </Link>
            </div>
          </div>
        </section>

        <section className="section-pad bg-[var(--section)]">
          <div className="container-shell">
            <h2 className="text-center font-heading text-3xl font-bold text-slate-950 md:text-4xl">
              How Skill Hunter Matches Resumes to Jobs
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {steps.map((item) => (
                <article key={item.step} className="card p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">{item.step}</p>
                  <h3 className="mt-3 font-heading text-xl font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="container-shell max-w-5xl">
            <h2 className="text-center font-heading text-3xl font-bold text-slate-950 md:text-4xl">
              Keyword Job Search vs. AI Job Matching
            </h2>
            <div className="mt-8 overflow-x-auto card">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-slate-950 text-slate-100">
                  <tr>
                    <th className="p-4 font-semibold">Dimension</th>
                    <th className="p-4 font-semibold">Traditional Search</th>
                    <th className="p-4 font-semibold text-emerald-300">Skill Hunter AI Matching</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {comparisons.map((row) => (
                    <tr key={row.aspect} className="bg-white">
                      <td className="p-4 font-semibold text-slate-900">{row.aspect}</td>
                      <td className="p-4 text-slate-600">{row.traditional}</td>
                      <td className="p-4 font-medium text-slate-900">{row.skillHunter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm font-semibold text-[var(--primary)]">
              <Link href="/ats-resume-checker" className="hover:underline">
                Pair with ATS Resume Checker →
              </Link>
              <Link href="/blog/best-ways-to-identify-skill-gaps-before-applying-for-jobs" className="hover:underline">
                Learn Skill Gap Analysis →
              </Link>
            </div>
          </div>
        </section>

        <section className="section-pad bg-[var(--section)]">
          <div className="container-shell max-w-4xl">
            <h2 className="text-center font-heading text-3xl font-bold text-slate-950">AI Job Matching FAQs</h2>
            <div className="mt-8 space-y-4">
              {faqs.map((item) => (
                <details key={item.q} className="card p-5" open={item.q === faqs[0].q}>
                  <summary className="cursor-pointer list-none font-semibold text-slate-900">{item.q}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad bg-slate-950 text-slate-50">
          <div className="container-shell text-center">
            <h2 className="font-heading text-3xl font-bold">Ready to Focus on Roles That Actually Fit?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
              Upload your resume once, uncover strong matches, and tailor each application with confidence.
            </p>
            <Link
              href="/dashboard"
              className="pill mt-7 inline-flex bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
            >
              Launch Dashboard
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
