"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { useAuth } from "@/context/auth-context";

const publicLinks = [
  { href: "/features", label: "Features" },
  { href: "/ats-resume-checker", label: "ATS Checker" },
  { href: "/ai-job-matching", label: "Job Matching" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/prep", label: "Prep" },
  { href: "/news", label: "News" }
];

const jobSeekerLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/ats-resume-checker", label: "ATS Checker" },
  { href: "/ai-job-matching", label: "Job Matching" },
  { href: "/prep", label: "Prep" },
  { href: "/blog", label: "Blog" },
  { href: "/pricing", label: "Pricing" }
];

const hrLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/news", label: "News" }
];

export function SiteNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, loading, role, signOut } = useAuth();

  const links =
    !loading && user
      ? role === "hr_recruiter"
        ? hrLinks
        : jobSeekerLinks
      : publicLinks;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        isScrolled
          ? "border-b border-slate-100 bg-white/95 shadow-lg backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="container-shell flex h-20 items-center justify-between gap-4"
      >
        <Link href="/" className="inline-flex shrink-0 items-center">
          <BrandLogo />
        </Link>
        <div className="hidden items-center gap-6 lg:gap-7 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-slate-700 transition hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
          {!loading && user ? (
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {role === "hr_recruiter" ? "HR & Recruiter" : "Job Seeker"}
              </span>
              <button
                type="button"
                onClick={() => signOut()}
                className="pill border border-[var(--line)] bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              href="/auth"
              className="pill whitespace-nowrap bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
            >
              Get Started
            </Link>
          )}
        </div>
        {!loading && user ? (
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/blog"
              className="pill border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
            >
              Blog
            </Link>
            {role !== "hr_recruiter" && (
              <Link
                href="/prep"
                className="pill border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
              >
                Prep
              </Link>
            )}
            <Link
              href="/dashboard"
              className="pill bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-white"
            >
              Dashboard
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/features"
              className="pill border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
            >
              Features
            </Link>
            <Link
              href="/blog"
              className="pill border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
            >
              Blog
            </Link>
            <Link
              href="/auth"
              className="pill bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-white"
            >
              Start
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
