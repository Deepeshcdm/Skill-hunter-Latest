import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Interview Prep Hub – Aptitude, Verbal & Coding Practice",
  description:
    "Prepare for technical and campus hiring rounds with interactive aptitude quizzes, verbal reasoning practice, and structured coding roadmaps in Skill Hunter.",
  path: "/prep",
  keywords: [
    "interview prep hub",
    "aptitude practice quiz",
    "verbal reasoning practice",
    "coding interview roadmap",
    "Skill Hunter"
  ]
});

export default function PrepLayout({ children }: { children: React.ReactNode }) {
  return children;
}
