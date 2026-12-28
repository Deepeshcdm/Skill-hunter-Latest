import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { SiteNavbar } from "@/components/site-navbar";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  buildPageMetadata
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: DEFAULT_TITLE,
  absoluteTitle: true,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  ogTitle: "Skill Hunter – AI Resume Analyzer",
  ogDescription:
    "Optimize your resume, improve ATS compatibility, and discover better job matches."
});

export default function HomePage() {
  return (
    <main>
      <SiteNavbar />
      <LandingPage />
    </main>
  );
}
