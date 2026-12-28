import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Sign In or Create Account",
  description: "Sign in to Skill Hunter to analyze your resume, check ATS compatibility, and track matched job applications.",
  path: "/auth",
  noIndex: true
});

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
