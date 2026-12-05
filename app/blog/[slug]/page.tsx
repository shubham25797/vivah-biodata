import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllBlogArticles, getBlogArticleBySlug } from "@/lib/blog";
import { SITE_CONFIG } from "@/lib/config";

export async function generateStaticParams() {
  return getAllBlogArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      url: `${SITE_CONFIG.url}/blog/${article.slug}`,
    },
  };
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Supports **bold**, *italic*, and `code` cleanly
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic text-foreground/90">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-primary"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderMdxBody(markdown: string) {
  const blocks = markdown.split(/\n\n+/);
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("## ")) {
      return (
        <h2
          key={i}
          className="mt-8 font-serif text-2xl font-bold text-foreground sm:text-3xl"
        >
          {trimmed.slice(3)}
        </h2>
      );
    }
    if (trimmed.startsWith("- ")) {
      const items = trimmed
        .split("\n")
        .map((line) => line.replace(/^- /, "").trim());
      return (
        <ul
          key={i}
          className="my-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground"
        >
          {items.map((item, j) => (
            <li key={j}>{renderInlineFormatting(item)}</li>
          ))}
        </ul>
      );
    }
    return (
      <p
        key={i}
        className="my-4 text-base leading-relaxed text-muted-foreground"
      >
        {renderInlineFormatting(trimmed)}
      </p>
    );
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
  };

  return (
    <article className="py-12 sm:py-20">
      <JsonLd data={articleSchema} />
      <div className="container max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Guides
        </Link>

        <header className="mt-4 space-y-4 border-b border-border/80 pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <Badge variant="gold">{article.category}</Badge>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readingTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl font-bold leading-tight text-foreground sm:text-5xl">
            {article.title}
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {article.description}
          </p>
        </header>

        <div className="mt-6">{renderMdxBody(article.content)}</div>

        <div className="mt-12 rounded-2xl border border-gold/40 bg-card p-6 sm:p-8 shadow-heirloom text-center space-y-3">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Create Your One-Page Marriage Biodata Free
          </h2>
          <p className="text-sm text-muted-foreground">
            12 original templates • 10 Indian languages • Instant A4 PDF &amp;
            WhatsApp export with zero watermark.
          </p>
          <Button asChild size="lg">
            <Link href="/create">
              Start Creating Free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
