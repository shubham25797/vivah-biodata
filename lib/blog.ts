import fs from "fs";
import path from "path";

export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  category: string;
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function parseFrontmatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw.trim());
  if (!match) {
    return { meta: {}, body: raw };
  }

  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const colonIdx = line.indexOf(":");
    if (colonIdx > 0) {
      const key = line.slice(0, colonIdx).trim();
      const val = line
        .slice(colonIdx + 1)
        .trim()
        .replace(/^"(.*)"$/, "$1");
      meta[key] = val;
    }
  }

  return { meta, body: match[2].trim() };
}

export function getAllBlogArticles(): BlogArticle[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const articles = files.map((filename) => {
    const slug = filename.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, filename), "utf8");
    const { meta, body } = parseFrontmatter(raw);

    return {
      slug,
      title: meta.title || slug,
      description: meta.description || "",
      date: meta.date || "2026-12-01",
      readingTime: meta.readingTime || "5 min read",
      category: meta.category || "Guides",
      content: body,
    };
  });

  return articles.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return getAllBlogArticles().find((a) => a.slug === slug);
}
