import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Checkout",
  description: "Upgrade your Skill Hunter plan with secure Razorpay checkout.",
  path: "/payment",
  noIndex: true
});

export default function PaymentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
