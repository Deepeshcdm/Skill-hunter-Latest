import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

const productLinks = [
  { href: "/features", label: "Features" },
  { href: "/ats-resume-checker", label: "ATS Resume Checker" },
  { href: "/ai-job-matching", label: "AI Job Matching" },
  { href: "/pricing", label: "Pricing" },
  { href: "/dashboard", label: "Launch App" }
];

const resourceLinks = [
  { href: "/blog", label: "Career & ATS Blog" },
  { href: "/prep", label: "Interview Prep Hub" },
  { href: "/news", label: "Industry News" },
  { href: "/platform", label: "Platform Architecture" }
];

const guideLinks = [
  {
    href: "/blog/how-to-check-your-resume-ats-score-for-free",
    label: "Check Resume ATS Score Free"
  },
  {
    href: "/blog/10-reasons-your-resume-gets-rejected-by-ats",
    label: "10 Reasons ATS Rejects Resumes"
  },
  {
    href: "/blog/how-to-optimize-your-resume-for-ai-recruitment-systems",
    label: "Optimize for AI Recruitment"
  },
  {
    href: "/blog/best-ways-to-identify-skill-gaps-before-applying-for-jobs",
    label: "Identify Skill Gaps"
  },
  {
    href: "/blog/how-ai-job-matching-works",
    label: "How AI Job Matching Works"
  },
  {
    href: "/blog/how-to-create-an-ats-friendly-resume-in-2027",
    label: "ATS-Friendly Resume Guide 2027"
  }
];

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white py-14">
      <div className="container-shell">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center">
              <BrandLogo />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600">
              AI resume analyzer, ATS score checker, skill gap analysis, and job matching platform built for job seekers
              and hiring teams.
            </p>
            <p className="text-sm text-slate-600">
              Contact:{" "}
              <a
                href="mailto:deepesh@deepeshinnovations.me"
                className="font-medium text-[var(--primary)] hover:underline"
              >
                deepesh@deepeshinnovations.me
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-900">Product</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {productLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-slate-950">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-900">Resources</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {resourceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-slate-950">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-900">ATS & Resume Guides</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {guideLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-slate-950">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-100 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Skill Hunter. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/pricing" className="hover:text-slate-900">
              Plans & Pricing
            </Link>
            <Link href="/features" className="hover:text-slate-900">
              Features
            </Link>
            <Link href="/blog" className="hover:text-slate-900">
              Blog
            </Link>
            <Link href="/sitemap.xml" className="hover:text-slate-900">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
