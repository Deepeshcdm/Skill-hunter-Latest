import type { Metadata } from "next";

export const SITE_URL = "https://skillhunterproduct.deepeshinnovations.me";
export const SITE_NAME = "Skill Hunter";
export const DEFAULT_TITLE = "Skill Hunter – AI Resume Analyzer & ATS Score Checker";
export const DEFAULT_DESCRIPTION =
  "Analyze your resume, check ATS compatibility, discover skill gaps, and find better job matches with Skill Hunter.";
export const OG_IMAGE_PATH = "/og-image.png";
export const OG_IMAGE_ALT = "Skill Hunter – AI Resume Analyzer, ATS Score Checker, and Job Matching Platform";

export const CORE_KEYWORDS = [
  "AI resume analyzer",
  "ATS resume checker",
  "resume ATS score checker",
  "resume optimization tool",
  "AI job matching tool",
  "resume skill gap analysis",
  "AI resume builder",
  "Skill Hunter"
];

interface PageMetadataOptions {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  noIndex?: boolean;
}

export function buildCanonicalUrl(path: string): string {
  if (!path || path === "/") {
    return `${SITE_URL}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function buildPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  ogTitle,
  ogDescription,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  noIndex = false
}: PageMetadataOptions): Metadata {
  const canonical = buildCanonicalUrl(path);
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ?? CORE_KEYWORDS,
    alternates: {
      canonical
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false
          }
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1
          }
        },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: canonical,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
      images: [
        {
          url: OG_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: OG_IMAGE_ALT
        }
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors
          }
        : {})
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [
        {
          url: OG_IMAGE_PATH,
          alt: OG_IMAGE_ALT
        }
      ]
    }
  };
}
