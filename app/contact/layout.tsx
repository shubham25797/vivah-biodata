import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact Us — Support & Template Feedback",
  description: `Get in touch with the ${SITE_CONFIG.brandName} team for template suggestions, language feedback, or questions.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
