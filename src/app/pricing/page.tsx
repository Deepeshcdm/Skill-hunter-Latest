import type { Metadata } from "next";
import Link from "next/link";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/json-ld";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing – AI Resume Analyzer & ATS Checker Plans",
  description:
    "Compare Skill Hunter Starter (₹199), Pro (₹499), and Custom Enterprise plans for AI resume analysis, ATS score checks, skill gap reports, and job matching.",
  path: "/pricing",
  keywords: [
    "resume analyzer pricing",
    "ATS resume checker pricing",
    "Skill Hunter plans",
    "resume optimization tool cost"
  ]
});

const plans = [
  {
    name: "Starter",
    price: "₹199",
    subtitle: "For targeted job applications",
    highlighted: false,
    ctaLabel: "Choose Starter",
    ctaHref: "/payment",
    features: [
      "10 ATS score reports",
      "Basic resume skill gap analysis",
      "Job match feed access",
      "Actionable keyword recommendations",
      "Email support"
    ]
  },
  {
    name: "Pro",
    price: "₹499",
    subtitle: "For active job seekers & career switchers",
    highlighted: true,
    badge: "Most Popular",
    ctaLabel: "Upgrade to Pro",
    ctaHref: "/payment",
    features: [
      "Unlimited ATS score reports",
      "Versioned optimization history",
      "Priority job matching updates",
      "AI-powered keyword enhancement guidance",
      "Detailed skill gap priority breakdown",
      "Priority support"
    ]
  },
  {
    name: "Enterprise",
    price: "Custom",
    subtitle: "For HR teams, colleges & placement cells",
    highlighted: false,
    ctaLabel: "Contact Sales",
    ctaHref: "mailto:deepesh@deepeshinnovations.me",
    features: [
      "Custom role matching rules",
      "HR & recruiter candidate pipeline dashboard",
      "Dedicated onboarding & setup support",
      "Workflow automations & team controls",
      "Admin audit visibility"
    ]
  }
];

const faqs = [
  {
    q: "Which plan should I pick as a job seeker?",
    a: "If you are tailoring resumes for a small set of target applications, Starter (₹199) covers 10 ATS score reports. If you are actively applying across multiple roles and want unlimited scans with version history, Pro (₹499) offers the best fit."
  },
  {
    q: "How is payment handled?",
    a: "Paid plans are processed through Razorpay checkout inside the Skill Hunter payment page. Check the checkout screen for the current payment gateway mode."
  },
  {
    q: "Do you offer custom setups for hiring teams or campuses?",
    a: "Yes. Reach out to deepesh@deepeshinnovations.me to discuss Enterprise configurations tailored to placement teams, bootcamps, or internal recruiting workflows."
  },
  {
    q: "Can I read ATS guides and use the Prep Hub without upgrading?",
    a: "Yes. All career and ATS blog articles and foundational guides are freely accessible, and you can explore the Prep Hub and platform features directly."
  }
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" }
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
              <span className="text-slate-900">Pricing</span>
            </nav>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
              Resume Analyzer Pricing
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-slate-950 md:text-5xl">
              Simple, Transparent Plans for Job Seekers and Hiring Teams
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              Start with focused ATS resume checks or unlock unlimited optimization reports, version history, and
              priority job matching with Skill Hunter Pro.
            </p>
          </div>
        </section>

        <section className="section-pad pt-4">
          <div className="container-shell grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`card relative flex flex-col justify-between p-7 ${
                  plan.highlighted ? "border-2 border-[var(--primary)] bg-blue-50/70" : "bg-white"
                }`}
              >
                <div>
                  {plan.badge ? (
                    <span className="pill absolute -top-3.5 left-7 bg-[var(--primary)] px-3.5 py-1 text-xs font-semibold text-white">
                      {plan.badge}
                    </span>
                  ) : null}
                  <h2 className="font-heading text-2xl font-bold text-slate-950">{plan.name}</h2>
                  <p className="mt-1 text-sm text-slate-600">{plan.subtitle}</p>
                  <p className="mt-5 font-heading text-4xl font-extrabold text-slate-950">{plan.price}</p>
                  <ul className="mt-6 space-y-3 text-sm text-slate-700">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={plan.ctaHref}
                  className={`pill mt-8 inline-flex w-full items-center justify-center px-6 py-3 text-sm font-semibold transition ${
                    plan.highlighted
                      ? "bg-[var(--primary)] text-white shadow-glow hover:brightness-110"
                      : "border border-slate-300 bg-white text-slate-900 hover:border-slate-900"
                  }`}
                >
                  {plan.ctaLabel}
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="section-pad bg-[var(--section)]">
          <div className="container-shell max-w-4xl">
            <h2 className="text-center font-heading text-3xl font-bold text-slate-950">Pricing FAQs</h2>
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
          <div className="container-shell text-center">
            <h2 className="font-heading text-2xl font-bold text-slate-950">Want to Explore Before Choosing a Plan?</h2>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link href="/features" className="pill border border-slate-300 px-6 py-2.5 text-sm font-semibold hover:border-slate-900">
                Explore All Features
              </Link>
              <Link href="/ats-resume-checker" className="pill border border-slate-300 px-6 py-2.5 text-sm font-semibold hover:border-slate-900">
                ATS Resume Checker
              </Link>
              <Link href="/blog" className="pill border border-slate-300 px-6 py-2.5 text-sm font-semibold hover:border-slate-900">
                Read Free ATS Guides
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
