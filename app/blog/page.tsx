import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getAllBlogArticles } from "@/lib/blog";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Marriage Biodata Guides & Etiquette Tips",
  description: `Practical guides from ${SITE_CONFIG.brandName} on what to include in an Indian marriage biodata, portrait photo tips, and Hindu, Muslim, Christian, Jain & Sikh biodata customs.`,
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogIndexPage() {
  const articles = getAllBlogArticles();

  return (
    <div className="py-14 sm:py-20">
      <div className="container max-w-5xl space-y-12">
        <header className="mx-auto max-w-2xl text-center space-y-3">
          <Badge variant="gold">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Family Matrimonial Guides</span>
          </Badge>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Biodata Guides &amp; Etiquette
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            Helpful, respectful advice for Indian families preparing a clean
            one-page marriage biodata.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-3">
          {articles.map((article) => (
            <Card
              key={article.slug}
              className="flex flex-col justify-between transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-heirloom-lg"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <Badge variant="surface">{article.category}</Badge>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readingTime}
                  </span>
                </div>
                <CardTitle className="text-2xl leading-snug">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="hover:text-primary"
                  >
                    {article.title}
                  </Link>
                </CardTitle>
                <CardDescription>{article.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.date}
                  </span>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    Read Guide
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="rounded-2xl border border-gold/40 bg-surface/60 p-8 text-center space-y-3">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Put these tips into practice right away
          </h2>
          <p className="text-sm text-muted-foreground">
            Choose from 12 original templates and download a print-ready A4 PDF
            for free.
          </p>
          <Button asChild size="lg">
            <Link href="/create">
              Create Biodata Free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
