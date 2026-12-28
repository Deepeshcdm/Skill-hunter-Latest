import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { AuthProvider } from "@/context/auth-context";
import {
  JsonLd,
  buildOrganizationSchema,
  buildSoftwareApplicationSchema,
  buildWebSiteSchema
} from "@/components/json-ld";
import {
  CORE_KEYWORDS,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  OG_IMAGE_ALT,
  OG_IMAGE_PATH,
  SITE_NAME,
  SITE_URL
} from "@/lib/seo";
import "./globals.css";

const heading = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700", "800"]
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"]
});

export const viewport: Viewport = {
  themeColor: "#0c6cf2",
  width: "device-width",
  initialScale: 1
};

export const metadata: Metadata = {
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Skill Hunter"
  },
  description: DEFAULT_DESCRIPTION,
  keywords: CORE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: `${SITE_URL}/` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: `${SITE_URL}/`
  },
  robots: {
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
    title: "Skill Hunter – AI Resume Analyzer",
    description: "Optimize your resume, improve ATS compatibility, and discover better job matches.",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Skill Hunter – AI Resume Analyzer & ATS Score Checker",
    description:
      "Analyze your resume, check ATS compatibility, discover skill gaps, and find better job matches with Skill Hunter.",
    images: [
      {
        url: OG_IMAGE_PATH,
        alt: OG_IMAGE_ALT
      }
    ]
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" }
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  },
  manifest: "/site.webmanifest"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable}`}>
        <JsonLd
          data={[
            buildSoftwareApplicationSchema(),
            buildOrganizationSchema(),
            buildWebSiteSchema()
          ]}
        />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
