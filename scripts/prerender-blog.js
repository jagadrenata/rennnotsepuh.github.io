
import fs from "node:fs/promises";
import path from "node:path";
import { posts } from "../src/pages/blog/data.js";

const DOMAIN = "https://renn.biz.id";
const SITE_NAME = "Jagad Renata | Blogs";
const DIST = path.resolve("dist");

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

const template = await fs.readFile(
  path.join(DIST, "index.html"),
  "utf8"
);

for (const post of posts) {
  if (!post.slug) continue;

  const title = `${post.title} | ${SITE_NAME}`;
  const description = (post.excerpt || "").slice(0, 160);
  const url = `${DOMAIN}/blog/${post.slug}`;
  const image = new URL(post.image, DOMAIN).href;

  const metadata = `
    <title>${escapeHtml(title)}</title>

    <meta name="description" content="${escapeHtml(description)}">
    <meta name="author" content="${escapeHtml(post.author)}">
    <meta name="robots" content="index, follow">

    <link rel="canonical" href="${escapeHtml(url)}">

    <meta property="og:type" content="article">
    <meta property="og:title" content="${escapeHtml(post.title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:image" content="${escapeHtml(image)}">
    <meta property="og:url" content="${escapeHtml(url)}">
    <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}">

    <meta property="article:published_time" content="${escapeHtml(post.date)}">
    <meta property="article:author" content="${escapeHtml(post.author)}">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(post.title)}">
    <meta name="twitter:description" content="${escapeHtml(description)}">
    <meta name="twitter:image" content="${escapeHtml(image)}">
  `;

  // Hapus metadata default Vite jika ada.
  let html = template
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\b[^>]*>/gi, (tag) => {
      const match = tag.match(
        /\b(?:name|property)\s*=\s*["']([^"']+)["']/i
      );

      const key = match?.[1]?.toLowerCase();

      if (
        key === "description" ||
        key === "author" ||
        key?.startsWith("og:") ||
        key?.startsWith("twitter:")
      ) {
        return "";
      }

      return tag;
    })
    .replace(
      /<link\b[^>]*rel=["']canonical["'][^>]*>/gi,
      ""
    );

  // Masukkan metadata artikel ke head.
  html = html.replace(
    /<head\b[^>]*>/i,
    (head) => `${head}\n${metadata}`
  );

  const outputDir = path.join(
    DIST,
    "blog",
    post.slug
  );

  await fs.mkdir(outputDir, { recursive: true });

  await fs.writeFile(
    path.join(outputDir, "index.html"),
    html,
    "utf8"
  );

  console.log(`Generated: /blog/${post.slug}`);
}

console.log(`Successfully generated ${posts.length} blog pages!`);
