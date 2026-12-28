import type { Metadata } from "next";
import Link from "next/link";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/json-ld";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Resume Optimization Features – AI Analyzer, Skill Gaps & Tracking",
  description:
    "Explore Skill Hunter's resume optimization features: AI resume parsing, 5-factor ATS scoring, keyword gap detection, skill gap analysis, job matching, and prep tools.",
  path: "/features",
  keywords: [
    "resume optimization tool",
    "AI resume analyzer features",
    "resume skill gap analysis",
    "ATS resume checker",
    "AI job matching tool",
    "application tracking"
  ]
});

const featureGroups = [
  {
    eyebrow: "01 · Resume Parsing",
    title: "Turn PDF & Text Resumes Into Structured Data",
    description:
      "Every optimization workflow starts with clean extraction. Skill Hunter parses your resume into organized fields—contact details, summary, technical and soft skills, work experience, projects, and education—so scoring and matching run on structured signals rather than messy raw text.",
    bullets: [
      "Supports standard PDF and text-based resumes",
      "Highlights what automated applicant tracking systems can actually read",
      "Feeds directly into ATS analysis, job matching, and version logs"
    ],
    href: "/dashboard",
    cta: "Upload a Resume"
  },
  {
    eyebrow: "02 · ATS Resume Checker",
    title: "5-Category ATS Compatibility Scoring",
    description:
      "Instead of returning a single vague percentage, Skill Hunter breaks down ATS readiness into five distinct categories: keyword match, format compliance, experience match, skills match, and education match—paired with high-, medium-, and low-priority fixes.",
    bullets: [
      "Specific missing keywords extracted from the target job description",
      "Action-oriented phrasing suggestions tied to your real experience",
      "Section-by-section update checklist you can apply immediately"
    ],
    href: "/ats-resume-checker",
    cta: "Explore ATS Checker"
  },
  {
    eyebrow: "03 · Skill Gap Analysis",
    title: "Prioritize What to Learn Before You Apply",
    description:
      "Stop wasting weeks studying random courses. Skill Hunter compares your current competencies against role requirements and labels each missing skill as critical, recommended, or nice-to-have, along with a realistic time-to-learn estimate.",
    bullets: [
      "Distinguishes must-have core skills from bonus qualifications",
      "Helps candidates focus preparation on high-impact gaps",
      "Connects directly with interactive coding, aptitude, and verbal prep"
    ],
    href: "/prep",
    cta: "Open Prep Hub"
  },
  {
    eyebrow: "04 · AI Job Matching",
    title: "Focus Applications Where You Have Real Fit",
    description:
      "Quality beats volume in modern hiring. Skill Hunter matches your parsed profile against role requirements so you can spot high-overlap jobs, tailor your resume for each listing, and spend less energy on mismatched applications.",
    bullets: [
      "Matches roles using overlapping skills and experience context",
      "Highlights why a posting fits—and what keyword tweaks can lift alignment",
      "Supports both job seekers and HR recruiter candidate workflows"
    ],
    href: "/ai-job-matching",
    cta: "Explore AI Job Matching"
  },
  {
    eyebrow: "05 · Optimization History",
    title: "Track Every Resume Version & Score Change",
    description:
      "Keep a clear audit trail of modifications so you know which edits improved your compatibility score for each role family—whether you are applying to frontend, backend, data, or product positions.",
    bullets: [
      "Versioned ATS score logs stored per resume iteration",
      "Modification history linking edits to measurable outcomes",
      "Clean dashboard separating job seeker and recruiter views"
    ],
    href: "/platform",
    cta: "View Platform Architecture"
  },
  {
    eyebrow: "06 · Hiring Team Workspace",
    title: "Structured Evaluation for HR & Recruiters",
    description:
      "Recruiters and placement teams can switch into the HR dashboard to review candidate tables, inspect structured candidate drawers, manage pipeline stages, and compare cohort readiness consistently.",
    bullets: [
      "Pipeline board for organized stage progression",
      "Candidate detail drawer powered by parsed resume data",
      "Analytics overview for faster, more consistent screening"
    ],
    href: "/pricing",
    cta: "See Team Plans"
  }
];

const faqs = [
  {
    q: "Can I use Skill Hunter for multiple job titles with one account?",
    a: "Yes. You can analyze your resume against different job descriptions and review versioned ATS scores and keyword suggestions for each target role."
  },
  {
    q: "Does Skill Hunter replace my judgment when rewriting my resume?",
    a: "No. Skill Hunter is a guided resume optimization tool—it highlights missing keywords, format issues, and suggested action phrases so you can update your resume truthfully based on your actual experience."
  },
  {
    q: "Are interview preparation tools included?",
    a: "Yes. The Job Seeker Prep Hub provides aptitude quizzes, verbal reasoning practice, and coding roadmaps alongside your resume optimization dashboard."
  }
];

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Features", path: "/features" }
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
              <span className="text-slate-900">Features</span>
            </nav>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
              Resume Optimization Features
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-slate-950 md:text-5xl">
              Every Tool You Need to Optimize Your Resume and Land Better Roles
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              From structured PDF parsing and 5-category ATS scoring to resume skill gap analysis and AI job matching,
              Skill Hunter brings your entire application workflow into one connected platform.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/dashboard"
                className="pill bg-[var(--primary)] px-7 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
              >
                Launch Skill Hunter
              </Link>
              <Link
                href="/pricing"
                className="pill border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-900"
              >
                Compare Plans
              </Link>
            </div>
          </div>
        </section>

        <section className="section-pad pt-6">
          <div className="container-shell grid gap-6 lg:grid-cols-2">
            {featureGroups.map((group) => (
              <article key={group.title} className="card flex flex-col justify-between p-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
                    {group.eyebrow}
                  </p>
                  <h2 className="mt-3 font-heading text-2xl font-bold text-slate-950">{group.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{group.description}</p>
                  <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                    {group.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <Link
                    href={group.href}
                    className="inline-flex items-center text-sm font-semibold text-[var(--primary)] hover:underline"
                  >
                    {group.cta} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-pad bg-[var(--section)]">
          <div className="container-shell max-w-4xl">
            <h2 className="text-center font-heading text-3xl font-bold text-slate-950">Feature Questions</h2>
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

        <section className="section-pad bg-white">
          <div className="container-shell grid gap-5 md:grid-cols-3">
            <Link href="/ats-resume-checker" className="card p-6 transition hover:border-blue-300">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">Deep Dive</p>
              <h3 className="mt-2 font-heading text-xl font-bold text-slate-900">ATS Resume Checker</h3>
              <p className="mt-2 text-sm text-slate-600">See how the 5-category compatibility check scores your resume.</p>
            </Link>
            <Link href="/ai-job-matching" className="card p-6 transition hover:border-blue-300">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">Deep Dive</p>
              <h3 className="mt-2 font-heading text-xl font-bold text-slate-900">AI Job Matching Tool</h3>
              <p className="mt-2 text-sm text-slate-600">Understand how skill overlap connects you to stronger roles.</p>
            </Link>
            <Link href="/blog" className="card p-6 transition hover:border-blue-300">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">Guides</p>
              <h3 className="mt-2 font-heading text-xl font-bold text-slate-900">Resume &amp; Career Blog</h3>
              <p className="mt-2 text-sm text-slate-600">Read practical tutorials on passing modern ATS screens.</p>
            </Link>
          </div>
        </section>

        <section className="section-pad bg-slate-950 text-slate-50">
          <div className="container-shell text-center">
            <h2 className="font-heading text-3xl font-bold">Put Skill Hunter to Work on Your Next Application</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
              Upload your resume, review your compatibility report, and optimize every section before you hit apply.
            </p>
            <Link
              href="/dashboard"
              className="pill mt-7 inline-flex bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
            >
              Get Started Now
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
