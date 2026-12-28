import Link from "next/link";
import Image from "next/image";

import { SiteFooter } from "@/components/site-footer";
import { JsonLd, buildFaqSchema } from "@/components/json-ld";

const capabilities = [
  { label: "Structured Parsing", detail: "Skills, experience & education" },
  { label: "ATS Compatibility", detail: "5-category score breakdown" },
  { label: "Keyword Gaps", detail: "Missing terms from target roles" },
  { label: "Skill Gap Analysis", detail: "Critical vs. nice-to-have skills" },
  { label: "AI Job Matching", detail: "Ranked role-fit discovery" },
  { label: "Version History", detail: "Track every score change" }
];

const benefits = [
  {
    icon: "01",
    title: "AI Resume Analyzer & Parsing",
    body: "Extract skills, projects, work history, and education into clean structured data so you can spot weak sections before recruiters do.",
    href: "/features",
    linkLabel: "Explore features"
  },
  {
    icon: "02",
    title: "ATS Resume Checker & Scoring",
    body: "Run a targeted resume ATS score checker against a job description and inspect keyword match, format compliance, experience, skills, and education scores.",
    href: "/ats-resume-checker",
    linkLabel: "Check ATS compatibility"
  },
  {
    icon: "03",
    title: "Resume Skill Gap Analysis",
    body: "See which required skills are missing, prioritized as critical, recommended, or nice-to-have, along with estimated time to build them.",
    href: "/features",
    linkLabel: "See skill gap tools"
  },
  {
    icon: "04",
    title: "AI Job Matching Tool",
    body: "Compare your parsed resume profile against open roles to focus your applications where your experience and skills truly overlap.",
    href: "/ai-job-matching",
    linkLabel: "How matching works"
  },
  {
    icon: "05",
    title: "Guided Resume Optimization",
    body: "Review prioritized issues, suggested action phrases, and section-by-section edits to tailor your resume without guesswork.",
    href: "/features",
    linkLabel: "View optimization flow"
  },
  {
    icon: "06",
    title: "Prep & Application Tracking",
    body: "Practice aptitude, verbal reasoning, and coding roadmaps while tracking every application stage and resume version in one workspace.",
    href: "/prep",
    linkLabel: "Open Prep Hub"
  }
];

const featuredArticles = [
  {
    slug: "how-to-check-your-resume-ats-score-for-free",
    category: "ATS Guide",
    title: "How to Check Your Resume ATS Score for Free",
    excerpt: "Learn what an ATS score actually measures and follow a step-by-step checklist to evaluate your resume against any job description."
  },
  {
    slug: "10-reasons-your-resume-gets-rejected-by-ats",
    category: "ATS Troubleshooting",
    title: "10 Reasons Your Resume Gets Rejected by ATS",
    excerpt: "Discover the formatting mistakes, missing keywords, and layout traps that stop qualified candidates from reaching human reviewers."
  },
  {
    slug: "best-ways-to-identify-skill-gaps-before-applying-for-jobs",
    category: "Career Strategy",
    title: "Best Ways to Identify Skill Gaps Before Applying for Jobs",
    excerpt: "Turn job postings into a focused learning roadmap so you spend your preparation time on the exact capabilities hiring teams ask for."
  }
];

export const homepageFaqs = [
  {
    q: "What does Skill Hunter's AI resume analyzer do?",
    a: "Skill Hunter parses your resume into structured sections—including skills, experience, projects, and education—then compares it against target job descriptions to produce an ATS compatibility score, missing keyword list, skill gap breakdown, and prioritized improvement suggestions."
  },
  {
    q: "How does the ATS resume checker calculate compatibility?",
    a: "The ATS resume checker evaluates five areas: keyword match, format compliance, experience match, skills match, and education match. Each area receives a 0–100 score alongside actionable recommendations so you know exactly what to update first."
  },
  {
    q: "Can Skill Hunter help with resume skill gap analysis?",
    a: "Yes. When you analyze a resume against a job posting, Skill Hunter flags missing skills labeled as critical, recommended, or nice-to-have and provides a rough estimate of the time required to learn critical gaps."
  },
  {
    q: "Is Skill Hunter an AI resume builder or a resume optimization tool?",
    a: "Skill Hunter focuses on resume optimization: it analyzes existing PDF and text resumes, surfaces missing keywords and action-oriented phrases, and recommends section-by-section updates so you can tailor your resume accurately for each role while keeping your experience truthful."
  },
  {
    q: "Who is Skill Hunter built for?",
    a: "Skill Hunter serves both job seekers preparing applications and HR or recruiter teams reviewing candidate pipelines, offering tailored dashboards, aptitude and coding prep tools, and structured evaluation workflows."
  },
  {
    q: "How much does Skill Hunter cost?",
    a: "You can explore the platform and view Starter (₹199) and Pro (₹499) plans on the pricing page, with custom Enterprise options available for hiring teams and placement programs."
  }
];

export function LandingPage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(homepageFaqs)} />

      {/* Hero Section */}
      <section className="section-pad pb-16 pt-10">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr]">
          <div>
            <p className="fade-up text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
              AI Resume Analyzer &amp; Career Platform
            </p>
            <h1 className="fade-up fade-delay-1 mt-4 font-heading text-4xl font-extrabold leading-tight text-slate-950 md:text-5xl lg:text-6xl">
              AI Resume Analyzer &amp; ATS Score Checker Built for Real Job Matches
            </h1>
            <p className="fade-up fade-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              Analyze your resume in seconds, run a reliable ATS compatibility check, uncover skill gaps, and discover
              better-fit roles with Skill Hunter&apos;s guided resume optimization tool.
            </p>
            <div className="fade-up fade-delay-3 mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/dashboard"
                className="pill bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
              >
                Analyze Your Resume
              </Link>
              <Link
                href="/ats-resume-checker"
                className="pill border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-900"
              >
                Explore ATS Checker
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
              <span>PDF &amp; text resume parsing</span>
              <span aria-hidden="true">•</span>
              <span>5-category ATS scoring</span>
              <span aria-hidden="true">•</span>
              <span>Job-specific skill gap reports</span>
            </div>
          </div>

          {/* Illustrative ATS Preview Card */}
          <div className="card gradient-ring grid-overlay overflow-hidden p-5 sm:p-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-slate-50 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Sample ATS Report Preview
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-white">Compatibility Breakdown</p>
                </div>
                <span className="pill bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  Illustrative
                </span>
              </div>

              <div className="mt-5 grid items-center gap-5 sm:grid-cols-[auto_1fr]">
                <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-emerald-400 bg-slate-900 text-center">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Score</span>
                  <span className="font-heading text-3xl font-extrabold text-white">85</span>
                </div>
                <div className="space-y-2 text-xs text-slate-300">
                  <p className="font-semibold text-emerald-300">What Skill Hunter Checks:</p>
                  <p>• Missing role keywords from the job description</p>
                  <p>• Clean, parser-friendly resume formatting</p>
                  <p>• Prioritized skill gaps &amp; section edits</p>
                </div>
              </div>

              <div className="mt-6 space-y-3.5 text-xs">
                {[
                  { label: "Keyword Match", value: 84, color: "bg-blue-500" },
                  { label: "Format Compliance", value: 94, color: "bg-emerald-400" },
                  { label: "Skills Match", value: 78, color: "bg-sky-400" },
                  { label: "Experience Match", value: 88, color: "bg-emerald-300" }
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="flex justify-between font-medium text-slate-200">
                      <span>{metric.label}</span>
                      <span>{metric.value}%</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className={`h-full rounded-full ${metric.color}`} style={{ width: `${metric.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-[11px] text-slate-400">
                Example breakdown shown for illustration. Upload your own resume in the dashboard for a personalized analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities Strip */}
      <section className="section-pad border-y border-slate-100 bg-white/70 py-12">
        <div className="container-shell">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            One Connected Resume Optimization Workflow
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {capabilities.map((cap) => (
              <div key={cap.label} className="card p-4 text-center">
                <p className="text-sm font-bold text-slate-900">{cap.label}</p>
                <p className="mt-1 text-xs text-slate-500">{cap.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Old vs New Way */}
      <section id="features" className="section-pad">
        <div className="container-shell">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-bold text-slate-950 md:text-4xl">
              Stop Guessing Why Qualified Resumes Get Filtered Out
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Replace generic advice with structured diagnostics tied directly to the roles you want to land.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="card bg-slate-900 p-7 text-slate-100">
              <h3 className="font-heading text-2xl font-semibold">Manual Resume Guesswork</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                <li>• Sending the same generic resume to every job posting.</li>
                <li>• No visibility into missing keywords or ATS formatting blockers.</li>
                <li>• Discovering skill gaps only after receiving rejection emails.</li>
                <li>• Losing track of which resume edit actually improved fit.</li>
              </ul>
            </article>
            <article className="card border-emerald-100 bg-emerald-50 p-7">
              <h3 className="font-heading text-2xl font-semibold text-slate-950">With Skill Hunter</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-700">
                <li>• Structured AI parsing across skills, projects, education, and roles.</li>
                <li>• Transparent 5-factor ATS resume checker against target descriptions.</li>
                <li>• Clear resume skill gap analysis with learning priority tiers.</li>
                <li>• Versioned optimization logs connected to your job applications.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="section-pad bg-[var(--section)]">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-bold text-slate-950 md:text-4xl">
                Complete Resume Optimization &amp; Job Matching Suite
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Every tool works off the same parsed resume profile—from initial ATS scoring to interview preparation.
              </p>
            </div>
            <Link
              href="/features"
              className="text-sm font-semibold text-[var(--primary)] hover:underline"
            >
              See all features →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item) => (
              <article key={item.title} className="card flex flex-col justify-between p-6">
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                    {item.icon}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
                </div>
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center text-sm font-semibold text-[var(--primary)] hover:underline"
                >
                  {item.linkLabel} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="section-pad">
        <div className="container-shell">
          <h2 className="font-heading text-3xl font-bold text-slate-950 md:text-4xl">How Skill Hunter Works</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <article className="card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">Step 1</p>
              <h3 className="mt-3 font-heading text-xl font-semibold">Upload &amp; Parse Your Resume</h3>
              <p className="mt-2 text-sm text-slate-600">
                Upload a PDF or text resume. Our AI resume analyzer converts it into structured skills, experience,
                projects, and education records.
              </p>
            </article>
            <article className="card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">Step 2</p>
              <h3 className="mt-3 font-heading text-xl font-semibold">Score ATS Fit &amp; Skill Gaps</h3>
              <p className="mt-2 text-sm text-slate-600">
                Compare against target job postings to generate a resume ATS score, keyword checklist, and prioritized
                skill gap insights.
              </p>
            </article>
            <article className="card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">Step 3</p>
              <h3 className="mt-3 font-heading text-xl font-semibold">Match &amp; Apply Confidently</h3>
              <p className="mt-2 text-sm text-slate-600">
                Refine your resume with suggested action phrases, discover stronger job matches, and track every
                application stage.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Architecture Preview */}
      <section className="section-pad bg-white/80">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="card flex flex-col justify-center overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 shadow-lg shadow-slate-100/80 sm:p-6">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Skill Hunter Architecture
              </span>
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                End-to-End Workflow
              </span>
            </div>
            <div className="relative flex items-center justify-center rounded-xl border border-slate-100 bg-slate-50/50 p-2 sm:p-4">
              <Image
                src="/workflow.png"
                alt="Skill Hunter end-to-end AI resume analyzer, ATS scoring, and job matching workflow diagram"
                width={700}
                height={950}
                className="h-auto w-full max-w-[480px] rounded-lg object-contain shadow-sm"
                priority
              />
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="font-heading text-3xl font-bold text-slate-950">See the Resume Pipeline in Action</h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Instead of treating resume parsing, ATS scoring, and job matching as separate tools, Skill Hunter links
              every stage into one traceable workflow built for both candidates and recruiters.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li>• Structured extraction for reliable keyword and skill comparisons</li>
              <li>• Repeatable ATS diagnostics with versioned modification logs</li>
              <li>• Connected job matching, prep quizzes, and application tracking</li>
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/ai-job-matching"
                className="pill inline-flex bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
              >
                Explore AI Job Matching
              </Link>
              <Link
                href="/platform"
                className="pill inline-flex border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-900"
              >
                View Architecture
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Summary */}
      <section id="pricing" className="section-pad">
        <div className="container-shell">
          <h2 className="text-center font-heading text-3xl font-bold text-slate-950 md:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-2 text-center text-sm text-slate-500">
            Choose the plan that fits your job search or hiring workflow
          </p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <article className="card p-6">
              <h3 className="font-heading text-xl font-semibold">Starter</h3>
              <p className="mt-3 text-3xl font-bold">₹199</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>10 ATS score reports</li>
                <li>Basic skill gap analysis</li>
                <li>Job match feed access</li>
                <li>Email support</li>
              </ul>
              <Link
                href="/payment"
                className="pill mt-6 inline-flex border border-slate-300 px-5 py-2.5 text-sm font-semibold hover:border-slate-900"
              >
                Choose Starter
              </Link>
            </article>
            <article className="card relative border-2 border-[var(--primary)] bg-blue-50 p-6">
              <span className="pill absolute -top-3 left-6 bg-[var(--primary)] px-3 py-1 text-xs font-semibold text-white">
                Most Popular
              </span>
              <h3 className="font-heading text-xl font-semibold">Pro</h3>
              <p className="mt-3 text-3xl font-bold">₹499</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>Unlimited ATS score reports</li>
                <li>Versioned optimization history</li>
                <li>Priority job matching updates</li>
                <li>AI keyword enhancement suggestions</li>
                <li>Priority support</li>
              </ul>
              <Link
                href="/payment"
                className="pill mt-6 inline-flex bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-glow hover:brightness-110"
              >
                Upgrade to Pro
              </Link>
            </article>
            <article className="card p-6">
              <h3 className="font-heading text-xl font-semibold">Enterprise</h3>
              <p className="mt-3 text-3xl font-bold">Custom</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>Custom role matching rules</li>
                <li>Dedicated onboarding &amp; setup</li>
                <li>Recruiter pipeline workflows</li>
                <li>Team audit controls</li>
              </ul>
              <Link
                href="mailto:deepesh@deepeshinnovations.me"
                className="pill mt-6 inline-flex border border-slate-300 px-5 py-2.5 text-sm font-semibold hover:border-slate-900"
              >
                Contact Sales
              </Link>
            </article>
          </div>
          <p className="mt-6 text-center text-sm">
            <Link href="/pricing" className="font-semibold text-[var(--primary)] hover:underline">
              Compare all plans &amp; pricing FAQs →
            </Link>
          </p>
        </div>
      </section>

      {/* Featured Career & ATS Blog Guides */}
      <section className="section-pad border-t border-slate-100 bg-white">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-bold text-slate-950 md:text-4xl">
                Resume &amp; ATS Optimization Guides
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Practical advice on applicant tracking systems, keyword strategy, skill gap planning, and AI recruiting.
              </p>
            </div>
            <Link href="/blog" className="text-sm font-semibold text-[var(--primary)] hover:underline">
              Read all articles →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="card group flex flex-col justify-between p-6 transition hover:-translate-y-0.5 hover:border-blue-200"
              >
                <div>
                  <span className="pill inline-flex bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {article.category}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-semibold text-slate-900 group-hover:text-[var(--primary)]">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
                </div>
                <span className="mt-5 text-sm font-semibold text-[var(--primary)]">Read guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section-pad bg-[var(--section)]">
        <div className="container-shell max-w-4xl">
          <h2 className="text-center font-heading text-3xl font-bold text-slate-950 md:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-4">
            {homepageFaqs.map((item) => (
              <details key={item.q} className="card p-5" open={item.q === homepageFaqs[0].q}>
                <summary className="cursor-pointer list-none font-semibold text-slate-900">{item.q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/dashboard"
              className="pill bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
            >
              Get Started Today
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="final-cta" className="section-pad bg-slate-950 text-slate-50">
        <div className="container-shell text-center">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            Ready to Improve Your ATS Score and Find Better Job Matches?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
            Upload your resume, inspect skill gaps, and turn every revision into a stronger, role-ready application.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/dashboard"
              className="pill inline-flex bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
            >
              Start Analyzing Now
            </Link>
            <Link
              href="/ats-resume-checker"
              className="pill inline-flex border border-slate-700 px-8 py-3 text-sm font-semibold text-white transition hover:border-slate-400"
            >
              Learn About ATS Scoring
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
