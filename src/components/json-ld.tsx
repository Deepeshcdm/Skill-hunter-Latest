import { SITE_NAME, SITE_URL, OG_IMAGE_PATH } from "@/lib/seo";

interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c")
      }}
    />
  );
}

export function buildSoftwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "An AI-powered resume analysis, ATS compatibility checking, skill gap analysis, and job matching platform.",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}${OG_IMAGE_PATH}`,
    offers: [
      {
        "@type": "Offer",
        name: "Starter",
        price: "199",
        priceCurrency: "INR",
        url: `${SITE_URL}/pricing`
      },
      {
        "@type": "Offer",
        name: "Pro",
        price: "499",
        priceCurrency: "INR",
        url: `${SITE_URL}/pricing`
      }
    ],
    featureList: [
      "AI resume parsing and structured extraction",
      "ATS resume score checker with category breakdown",
      "Missing keyword and resume optimization suggestions",
      "Resume skill gap analysis with learning priorities",
      "AI job matching tool and application tracking",
      "Versioned resume optimization history"
    ]
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/web-app-manifest-512x512.png`,
    email: "deepesh@deepeshinnovations.me"
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description:
      "Analyze your resume, check ATS compatibility, discover skill gaps, and find better job matches with Skill Hunter."
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`
    }))
  };
}

export interface FaqItem {
  q: string;
  a: string;
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a
      }
    }))
  };
}

export interface BlogSchemaInput {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt: string;
  authorName: string;
  keywords: string[];
}

export function buildBlogPostingSchema(post: BlogSchemaInput) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url
    },
    image: `${SITE_URL}${OG_IMAGE_PATH}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    keywords: post.keywords.join(", "),
    author: {
      "@type": "Organization",
      name: post.authorName,
      url: `${SITE_URL}/`
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/web-app-manifest-512x512.png`
      }
    }
  };
}
