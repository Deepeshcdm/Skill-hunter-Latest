import type { Metadata } from "next";
import Link from "next/link";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/json-ld";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "ATS Resume Checker – Check Your Resume ATS Score & Compatibility",
  description:
    "Test your resume against real job descriptions with Skill Hunter's ATS resume checker. Get a 5-category ATS score, missing keyword list, format feedback, and skill gap report.",
  path: "/ats-resume-checker",
  keywords: [
    "ATS resume checker",
    "resume ATS score checker",
    "ATS compatibility check",
    "AI resume analyzer",
    "resume keyword checker",
    "resume optimization tool"
  ]
});

const scoreFactors = [
  {
    name: "Keyword Match",
    desc: "Checks whether the core technical terms, tools, methodologies, and domain phrases mentioned in the target job posting appear naturally in your resume."
  },
  {
    name: "Format Compliance",
    desc: "Evaluates whether headings, bullet points, dates, and layout structure are clean and easily parsed by automated applicant tracking systems."
  },
  {
    name: "Experience Match",
    desc: "Compares the depth, relevance, and progression of your past roles and projects against what the employer requires for the position."
  },
  {
    name: "Skills Match",
    desc: "Maps your listed hard and soft skills against mandatory and preferred requirements—flagging critical gaps before you submit."
  },
  {
    name: "Education Match",
    desc: "Verifies degrees, fields of study, certifications, and academic qualifications referenced in the job description."
  }
];

const commonFixes = [
  {
    issue: "Missing Exact Role Keywords",
    fix: "Include the exact phrasing used by employers (for example, 'REST APIs' or 'TypeScript') where you genuinely have hands-on experience."
  },
  {
    issue: "Complex Tables or Multi-Column Layouts",
    fix: "Switch to a clean, single-column layout with standard section headings so parsers read your work history in the right order."
  },
  {
    issue: "Task-Only Bullet Points",
    fix: "Replace generic responsibilities with specific action verbs, technologies used, and measurable outcomes."
  },
  {
    issue: "Unexplained Skill Gaps",
    fix: "Review Skill Hunter's missing-skill priority tiers and strengthen critical competencies or highlight relevant projects."
  }
];

const faqs = [
  {
    q: "What is a good ATS resume score?",
    a: "There is no universal pass/fail threshold because every employer configures its hiring workflow differently. As a practical benchmark, scores above 80 typically indicate strong keyword, skills, and formatting alignment for a specific job description."
  },
  {
    q: "Should I check my ATS score against a specific job description?",
    a: "Yes. A generic score only checks basic formatting. True ATS compatibility depends on how well your resume matches the keywords, skills, and experience requested in the specific posting you are applying for."
  },
  {
    q: "Will stuffing keywords improve my ATS score?",
    a: "No. Modern recruiting platforms and human reviewers both look for natural, evidence-backed usage. Place relevant keywords inside project descriptions, experience bullets, and a focused skills section—never hide or repeat terms artificially."
  },
  {
    q: "What file format works best with ATS resume checkers?",
    a: "Standard text-selectable PDF or DOCX files work best. Avoid scanned image PDFs, where text cannot be extracted accurately by parsing software."
  }
];

export default function AtsResumeCheckerPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "ATS Resume Checker", path: "/ats-resume-checker" }
          ]),
          buildFaqSchema(faqs)
        ]}
      />
      <SiteNavbar />
      <main>
        <section className="section-pad pb-12 pt-12">
          <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <nav aria-label="Breadcrumb" className="mb-5 text-xs font-medium text-slate-500">
                <Link href="/" className="hover:text-slate-900">Home</Link>
                <span className="mx-2">/</span>
                <span className="text-slate-900">ATS Resume Checker</span>
              </nav>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                Resume ATS Score Checker
              </p>
              <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-slate-950 md:text-5xl">
                Check Your Resume ATS Score Before You Apply
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                Upload your resume, compare it directly against a target job description, and get a transparent
                compatibility report with missing keywords, formatting fixes, and skill gap priorities.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/dashboard"
                  className="pill bg-[var(--primary)] px-7 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
                >
                  Check My Resume Now
                </Link>
                <Link
                  href="/blog/how-to-check-your-resume-ats-score-for-free"
                  className="pill border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-900"
                >
                  Read Step-by-Step Guide
                </Link>
              </div>
            </div>

            <div className="card bg-slate-950 p-7 text-slate-100">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                Inside Every ATS Report
              </p>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <p className="font-semibold text-white">Overall Score (0–100)</p>
                  <p className="mt-1 text-slate-300">Honest assessment across five weighted compatibility categories.</p>
                </li>
                <li className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <p className="font-semibold text-white">Keywords &amp; Action Phrases</p>
                  <p className="mt-1 text-slate-300">Specific terms from the job posting missing in your current draft.</p>
                </li>
                <li className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <p className="font-semibold text-white">Skill Gap Priority Tiers</p>
                  <p className="mt-1 text-slate-300">Missing capabilities tagged critical, recommended, or nice-to-have.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section-pad bg-[var(--section)]">
          <div className="container-shell">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-bold text-slate-950 md:text-4xl">
                What Our ATS Resume Checker Evaluates
              </h2>
              <p className="mt-3 text-base text-slate-600">
                A trustworthy resume ATS score checker should tell you why a score is high or low—not just print a
                number. Skill Hunter evaluates five clear pillars on every scan.
              </p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {scoreFactors.map((factor, idx) => (
                <article key={factor.name} className="card p-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-[var(--primary)]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">{factor.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{factor.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="container-shell">
            <h2 className="font-heading text-3xl font-bold text-slate-950 md:text-4xl">
              Common ATS Blockers &amp; How to Fix Them
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {commonFixes.map((item) => (
                <article key={item.issue} className="card p-6">
                  <h3 className="font-heading text-lg font-bold text-slate-900">{item.issue}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.fix}</p>
                </article>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold text-[var(--primary)]">
              <Link href="/blog/10-reasons-your-resume-gets-rejected-by-ats" className="hover:underline">
                10 Reasons Your Resume Gets Rejected by ATS →
              </Link>
              <Link href="/blog/how-to-create-an-ats-friendly-resume-in-2027" className="hover:underline">
                How to Create an ATS-Friendly Resume in 2027 →
              </Link>
            </div>
          </div>
        </section>

        <section className="section-pad bg-[var(--section)]">
          <div className="container-shell max-w-4xl">
            <h2 className="text-center font-heading text-3xl font-bold text-slate-950">ATS Resume Checker FAQs</h2>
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
            <h2 className="font-heading text-3xl font-bold">Run Your ATS Compatibility Check Today</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
              See how well your resume matches your target job and get prioritized steps to improve before applying.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link
                href="/dashboard"
                className="pill bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
              >
                Open Dashboard
              </Link>
              <Link
                href="/ai-job-matching"
                className="pill border border-slate-700 px-8 py-3 text-sm font-semibold text-white transition hover:border-slate-400"
              >
                See AI Job Matching
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
