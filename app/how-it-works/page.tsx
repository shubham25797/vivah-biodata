import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Printer,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "How It Works — Create a Marriage Biodata in 4 Simple Steps",
  description:
    "Learn how to create, customize, translate into 10 Indian languages, and print or share your one-page marriage biodata privately in under 5 minutes.",
  alternates: {
    canonical: "/how-it-works",
  },
};

const PRACTICAL_TIPS = [
  {
    icon: Camera,
    title: "Choosing the Best Portrait Photo",
    points: [
      "Use a clear, recent head-and-shoulders photo taken in natural daylight.",
      "Avoid group crops, sunglasses, or heavy social-media filters.",
      "Our built-in crop tool lets you frame your face cleanly in Arch, Rounded, Circle, or Classic Square shapes — or hide the photo completely.",
    ],
  },
  {
    icon: Smartphone,
    title: "Sharing Gracefully on WhatsApp",
    points: [
      "Use 'Download A4 PDF' when sending formally via WhatsApp Document or email so elders can zoom in with crystal clarity.",
      "Use 'Share via WhatsApp' or 'Download PNG' when sharing a quick visual preview in family chats.",
      "Consider hiding full street address if forwarding in larger community groups.",
    ],
  },
  {
    icon: Printer,
    title: "Printing on Standard A4 Paper",
    points: [
      "Every template is proportioned to exact ISO A4 (210mm × 297mm) at ~300 DPI.",
      "For ceremonial family meetings, print on 100–130 GSM warm ivory or matte cardstock with 'Scale: 100% / Fit to Printable Area'.",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <div className="pb-20">
      {/* Intro Header */}
      <section className="border-b border-border/70 bg-gradient-to-b from-background to-surface/50 py-14 sm:py-20">
        <div className="container mx-auto max-w-3xl text-center space-y-4">
          <Badge variant="gold">Simple, Respectful &amp; Private</Badge>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            How VivahBiodata Works
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            No sign-ups, no Word alignment headaches, and zero personal data sent
            to any server. Create a dignified one-page marriage biodata right on
            your phone or laptop.
          </p>
          <div className="pt-2">
            <Button asChild size="lg">
              <Link href="/create">
                Start Creating Free
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <HowItWorksSection />

      {/* Practical Etiquette & Printing Tips */}
      <section className="py-16 sm:py-20">
        <div className="container space-y-10">
          <div className="mx-auto max-w-2xl text-center space-y-2">
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Helpful Tips for Families
            </h2>
            <p className="text-sm text-muted-foreground">
              Small details that make your marriage biodata warm, readable, and
              trustworthy.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PRACTICAL_TIPS.map((tip) => {
              const Icon = tip.icon;
              return (
                <Card key={tip.title}>
                  <CardHeader className="space-y-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <CardTitle className="text-xl">{tip.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2.5 text-sm text-muted-foreground">
                      {tip.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Privacy Architecture Callout */}
          <div className="mx-auto max-w-3xl rounded-2xl border border-emerald/30 bg-emerald-soft/70 p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <ShieldCheck
                className="h-8 w-8 shrink-0 text-emerald"
                aria-hidden="true"
              />
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  Why Zero-Server Privacy Matters for Matrimonial Biodata
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  A marriage biodata contains deeply personal family information
                  — birth dates, workplace, parents&apos; names, guardian phone
                  numbers, and photographs. Unlike platforms that force you to
                  register or upload photos to cloud buckets,{" "}
                  <strong>VivahBiodata processes everything locally</strong>{" "}
                  inside your browser using HTML5 Canvas and client-side PDF
                  generation. When you click &ldquo;Clear All Data&rdquo;, even
                  your browser&apos;s local draft is permanently erased.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
