import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Dashboard",
  description: "Manage your resumes, ATS score reports, skill gap analyses, and job applications in Skill Hunter.",
  path: "/dashboard",
  noIndex: true
});

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
