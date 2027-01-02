const fs = require("node:fs");
const path = require("node:path");
const { INFO_PAGES, REVIEW_ISO, renderSocialIconsRow, renderPolicyFooterLinks } = require("./site-meta.js");

const ROOT = __dirname;
const POSTS_DIR = path.join(ROOT, "posts");
const ARTICLES_DIR = path.join(ROOT, "articles");
const DATA_DIR = path.join(ROOT, "data");
const SITE_URL = "https://dlnews-sketch.github.io/meridian-magazine/";
const SITE_NAME = "Meridian Magazine";
const LOGO_URL = `${SITE_URL}icons/icon-192.png`;
const FALLBACK_OG_IMAGE = `${SITE_URL}images/og-cover.jpg`;
const ADSENSE_ACCOUNT = "ca-pub-3140022125658069";

const ARTICLES_START = "/* MERIDIAN-ARTICLES-START */";
const ARTICLES_END = "/* MERIDIAN-ARTICLES-END */";

function readAssignedValue(source, assignment) {
  const assignmentIndex = source.indexOf(assignment);
  if (assignmentIndex < 0) throw new Error(`Could not find ${assignment}`);

  const start = source.indexOf(assignment.includes("ARTICLES") ? "[" : "{", assignmentIndex);
  if (start < 0) throw new Error(`Could not find the value for ${assignment}`);

  const opening = source[start];
  const closing = opening === "[" ? "]" : "}";
  let depth = 0;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;

  for (let index = start; index < source.length; index += 1) {
    const character = source[index];
    const next = source[index + 1];

    if (lineComment) {
      if (character === "\n") lineComment = false;
      continue;
    }
    if (blockComment) {
      if (character === "*" && next === "/") {
        blockComment = false;
        index += 1;
      }
      continue;
    }
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = null;
      continue;
    }

    if (character === "/" && next === "/") {
      lineComment = true;
      index += 1;
      continue;
    }
    if (character === "/" && next === "*") {
      blockComment = true;
      index += 1;
      continue;
    }
    if (character === "'" || character === '"' || character === "`") {
      quote = character;
      continue;
    }
    if (character === opening) depth += 1;
    else if (character === closing) {
      depth -= 1;
      if (depth === 0) return source.slice(start, index + 1);
    }
  }

  throw new Error(`Could not find the end of ${assignment}`);
}

function readArtworks(indexSource) {
  const artworksSource = readAssignedValue(indexSource, "const ARTWORKS =");
  return Function(`"use strict"; return (${artworksSource});`)();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function safeJsonForScript(obj) {
  return JSON.stringify(obj, null, 2)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function stripTags(html) {
  return String(html || "")
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function estimateReadTime(html) {
  const words = stripTags(html).split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

function parseDateInfo(dateInput, fallbackMs) {
  if (dateInput) {
    const raw = String(dateInput).trim();
    const isShortDisplay = /^[A-Za-z]{3,9}\s+\d{1,2},\s+\d{4}$/.test(raw);
    const normalized = isShortDisplay ? `${raw} 00:00:00 UTC` : raw;
    const parsed = new Date(normalized);
    if (!Number.isNaN(parsed.getTime())) {
      const iso = parsed.toISOString().slice(0, 10);
      const display = parsed.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
        timeZone: "UTC"
      });
      return { ms: parsed.getTime(), iso, display: raw.match(/^[A-Za-z]{3}\s+\d{1,2},\s+\d{4}$/) ? raw : display };
    }
  }
  const fallback = new Date(fallbackMs || Date.now());
  return {
    ms: fallback.getTime(),
    iso: fallback.toISOString().slice(0, 10),
    display: fallback.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      timeZone: "UTC"
    })
  };
}

function absoluteUrl(filePath) {
  if (!filePath) return "";
  if (/^https?:\/\//i.test(filePath)) return filePath;
  return new URL(String(filePath).replace(/^\.\//, ""), SITE_URL).href;
}

function getImageMimeType(url) {
  const clean = String(url).split("?")[0].toLowerCase();
  if (clean.endsWith(".svg")) return "image/svg+xml";
  if (clean.endsWith(".png")) return "image/png";
  if (clean.endsWith(".webp")) return "image/webp";
  if (clean.endsWith(".gif")) return "image/gif";
  return "image/jpeg";
}

function rewriteRelativeMediaUrls(html) {
  return String(html || "").replace(
    /(\b(?:src|href)\s*=\s*["'])(\.\/(?:images|icons|articles)\/[^"']+)(["'])/gi,
    (_, prefix, relPath, suffix) => `${prefix}${absoluteUrl(relPath)}${suffix}`
  );
}

function parsePostFile(filePath, fileName) {
  const raw = fs.readFileSync(filePath, "utf8");
  const stat = fs.statSync(filePath);
  const metaMatch = raw.match(/<!--\s*MERIDIAN-META\s*([\s\S]*?)\s*MERIDIAN-META\s*-->/i);

  let meta = {};
  let bodyHtml = raw;
  if (metaMatch) {
    try {
      meta = JSON.parse(metaMatch[1].trim());
    } catch (err) {
      throw new Error(`Invalid MERIDIAN-META JSON in ${fileName}: ${err.message}`);
    }
    bodyHtml = raw.slice(metaMatch.index + metaMatch[0].length).trim();
  }

  const baseId = fileName.replace(/\.html$/i, "");
  const id = slugify(meta.id || baseId);
  if (!id || !/^[a-z0-9-]+$/.test(id)) {
    throw new Error(`Invalid article id "${id}" in ${fileName}`);
  }

  const h1Match = bodyHtml.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const title = String(meta.title || (h1Match ? stripTags(h1Match[1]) : baseId)).trim();
  const plainText = stripTags(bodyHtml);
  const deck = String(meta.deck || meta.description || plainText.slice(0, 155)).trim();
  const category = String(meta.category || "Essays").trim();
  const author = String(meta.author || "Meridian Editorial Desk").trim();
  const authorRole = String(meta.authorRole || "Contributing Writer").trim();
  const dateInfo = parseDateInfo(meta.isoDate || meta.date, stat.mtimeMs);
  const modifiedInfo = parseDateInfo(meta.modifiedDate || meta.dateModified || meta.isoDate || meta.date, stat.mtimeMs);

  const tags = Array.isArray(meta.tags)
    ? meta.tags.map((t) => String(t).trim()).filter(Boolean)
    : typeof meta.tags === "string"
      ? meta.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : [category];

  const article = {
    id,
    category,
    title,
    deck,
    author,
    authorRole,
    ...(meta.authorBio ? { authorBio: String(meta.authorBio).trim() } : {}),
    date: dateInfo.display,
    isoDate: dateInfo.iso,
    dateModified: modifiedInfo.iso,
    _sortMs: dateInfo.ms,
    readTime: String(meta.readTime || estimateReadTime(bodyHtml)).trim(),
    ...(meta.art ? { art: String(meta.art).trim() } : {}),
    ...(meta.image ? { image: String(meta.image).trim() } : {}),
    ...(meta.imageAlt ? { imageAlt: String(meta.imageAlt).trim() } : {}),
    caption: String(meta.caption || "").trim(),
    featured: Boolean(meta.featured),
    pick: Boolean(meta.pick),
    ...(meta.essayFeature ? { essayFeature: true } : {}),
    tags: tags.length ? tags : [category],
    bodyHtml
  };

  return article;
}

function readPosts() {
  if (!fs.existsSync(POSTS_DIR)) {
    throw new Error(`Missing posts directory at ${POSTS_DIR}`);
  }
  const files = fs.readdirSync(POSTS_DIR)
    .filter((name) => name.toLowerCase().endsWith(".html") && !name.startsWith("_") && !name.startsWith("."))
    .sort();

  const articles = files.map((fileName) => parsePostFile(path.join(POSTS_DIR, fileName), fileName));
  articles.sort((a, b) => {
    if (b._sortMs !== a._sortMs) return b._sortMs - a._sortMs;
    return a.id.localeCompare(b.id);
  });

  // Verify unique IDs
  const seen = new Set();
  for (const article of articles) {
    if (seen.has(article.id)) {
      throw new Error(`Duplicate article id "${article.id}" found in posts/`);
    }
    seen.add(article.id);
  }
  return articles;
}

function getFeaturedImage(article, artworks) {
  if (article.art && artworks[article.art]) {
    const artwork = artworks[article.art];
    const image = artwork.match(/<img\b[^>]*\bsrc="([^"]+)"/i);
    if (image) {
      const fullUrl = absoluteUrl(image[1]);
      return {
        url: fullUrl,
        alt: artwork.match(/\balt="([^"]*)"/i)?.[1] || article.imageAlt || article.caption || article.title,
        hero: artwork.replace(image[1], fullUrl)
      };
    }

    const svg = artwork.match(/<svg\b[\s\S]*?<\/svg>/i);
    if (svg) {
      const imagePath = `images/article-previews/${article.id}.svg`;
      fs.mkdirSync(path.dirname(path.join(ROOT, imagePath)), { recursive: true });
      fs.writeFileSync(path.join(ROOT, imagePath), `${svg[0].trim()}\n`);
      return {
        url: absoluteUrl(imagePath),
        alt: svg[0].match(/\baria-label="([^"]*)"/i)?.[1] || article.imageAlt || article.caption || article.title,
        hero: svg[0]
      };
    }
  }

  if (article.image) {
    const fullUrl = absoluteUrl(article.image);
    const alt = article.imageAlt || article.caption || article.title;
    return {
      url: fullUrl,
      alt,
      hero: `<img src="${escapeHtml(fullUrl)}" alt="${escapeHtml(alt)}" />`
    };
  }

  return {
    url: FALLBACK_OG_IMAGE,
    alt: article.title,
    hero: ""
  };
}

function getRelatedArticles(current, allArticles) {
  return allArticles
    .filter((a) => a.id !== current.id)
    .sort((a, b) => {
      const sameA = a.category.toLowerCase() === current.category.toLowerCase() ? 1 : 0;
      const sameB = b.category.toLowerCase() === current.category.toLowerCase() ? 1 : 0;
      if (sameB !== sameA) return sameB - sameA;
      return b._sortMs - a._sortMs;
    })
    .slice(0, 3);
}

function renderArticlePage(article, allArticles, artworks) {
  const featuredImage = getFeaturedImage(article, artworks);
  const url = absoluteUrl(`articles/${article.id}/`);
  const categoryUrl = `${SITE_URL}?category=${encodeURIComponent(article.category)}`;
  const title = escapeHtml(article.title);
  const description = escapeHtml(article.deck);
  const category = escapeHtml(article.category);
  const author = escapeHtml(article.author);
  const date = escapeHtml(article.date);
  const image = escapeHtml(featuredImage.url);
  const imageType = getImageMimeType(featuredImage.url);
  const imageAlt = escapeHtml(featuredImage.alt);
  const bodyHtml = rewriteRelativeMediaUrls(article.bodyHtml);
  const related = getRelatedArticles(article, allArticles);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL
      },
      {
        "@type": "ListItem",
        position: 2,
        name: article.category,
        item: categoryUrl
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: url
      }
    ]
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url
    },
    headline: article.title,
    description: article.deck,
    image: [featuredImage.url],
    articleSection: article.category,
    keywords: article.tags.join(", "),
    datePublished: article.isoDate,
    dateModified: article.dateModified || article.isoDate,
    author: {
      "@type": "Person",
      name: article.author
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL
      }
    }
  };

  const heroSection = featuredImage.hero
    ? `<figure class="hero">${featuredImage.hero}${article.caption ? `<figcaption>${escapeHtml(article.caption)}</figcaption>` : ""}</figure>`
    : "";

  const tagsSection = article.tags.length
    ? `<div class="tags" aria-label="Topics">${article.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>`
    : "";

  const relatedSection = related.length
    ? `
    <section class="related" aria-label="Continue reading">
      <h2>Continue Reading</h2>
      <div class="related-grid">
        ${related.map((item) => `
          <a class="related-card" href="${absoluteUrl(`articles/${item.id}/`)}">
            <span class="related-cat">${escapeHtml(item.category)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.author)} · ${escapeHtml(item.readTime)}</p>
          </a>
        `).join("")}
      </div>
    </section>`
    : "";

  const authorInitials = article.author
    .replace(/^Dr\.\s+/i, "")
    .split(/\s+/)
    .map((p) => p[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="google-adsense-account" content="${ADSENSE_ACCOUNT}">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} — ${SITE_NAME}</title>
  <meta name="description" content="${description}">
  <meta name="keywords" content="${escapeHtml(article.tags.join(", "))}">
  <link rel="canonical" href="${url}">
  <link rel="icon" type="image/png" sizes="192x192" href="${SITE_URL}icons/icon-192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="${SITE_URL}icons/apple-touch-icon.png">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">
  <meta property="og:url" content="${url}">
  <meta property="og:image:secure_url" content="${image}">
  <meta property="og:image:type" content="${imageType}">
  <meta property="og:image:alt" content="${imageAlt}">
  <meta property="article:published_time" content="${article.isoDate}">
  <meta property="article:modified_time" content="${article.dateModified || article.isoDate}">
  <meta property="article:section" content="${category}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:url" content="${url}">
  <script type="application/ld+json">
${safeJsonForScript(breadcrumbSchema)}
  </script>
  <script type="application/ld+json">
${safeJsonForScript(articleSchema)}
  </script>
  <style>
    :root {
      color-scheme: light;
      --paper: #fafaf7;
      --surface: #ffffff;
      --surface-subtle: #f3f0e8;
      --ink: #16181a;
      --ink-secondary: #4c5158;
      --ink-muted: #6c727a;
      --rule: #e3dfd6;
      --accent: #b84a2f;
      --pine: #244c44;
      --serif: "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Palatino, Georgia, "Times New Roman", serif;
      --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--paper);
      color: var(--ink);
      font-family: var(--serif);
      line-height: 1.75;
      -webkit-font-smoothing: antialiased;
    }
    a { color: var(--pine); }
    .topbar {
      position: sticky;
      top: 0;
      z-index: 10;
      background: rgba(250, 250, 247, 0.94);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--rule);
    }
    .topbar-inner {
      max-width: 960px;
      margin: 0 auto;
      padding: 14px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      font-family: var(--sans);
    }
    .brand {
      color: var(--ink);
      font-family: var(--serif);
      font-size: 1.2rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-decoration: none;
      text-transform: uppercase;
    }
    .back-link {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--ink-secondary);
      text-decoration: none;
    }
    .back-link:hover { color: var(--accent); }
    main {
      max-width: 740px;
      margin: 0 auto;
      padding: 28px 20px 64px;
    }
    .breadcrumbs {
      margin-bottom: 24px;
      font-family: var(--sans);
      font-size: 0.82rem;
      color: var(--ink-muted);
    }
    .breadcrumbs ol {
      list-style: none;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px 8px;
      margin: 0;
      padding: 0;
    }
    .breadcrumbs li {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .breadcrumbs li + li::before {
      content: "›";
      color: #a6a298;
      font-size: 0.95rem;
      line-height: 1;
    }
    .breadcrumbs a {
      color: var(--ink-secondary);
      text-decoration: none;
      border-bottom: 1px solid transparent;
    }
    .breadcrumbs a:hover {
      color: var(--accent);
      border-bottom-color: var(--accent);
    }
    .breadcrumbs li[aria-current="page"] {
      color: var(--ink);
      font-weight: 500;
    }
    .category {
      display: inline-block;
      color: var(--accent);
      font: 700 0.75rem/1 var(--sans);
      letter-spacing: 0.14em;
      text-transform: uppercase;
      text-decoration: none;
    }
    h1 {
      margin: 12px 0 14px;
      font-size: clamp(2.1rem, 6vw, 3.25rem);
      line-height: 1.08;
      letter-spacing: -0.02em;
    }
    .deck {
      margin: 0 0 18px;
      color: var(--ink-secondary);
      font-size: 1.2rem;
      line-height: 1.5;
    }
    .byline {
      margin: 0;
      color: var(--ink-muted);
      font: 0.9rem/1.4 var(--sans);
    }
    .byline strong { color: var(--ink); font-weight: 600; }
    .hero { margin: 32px 0 36px; }
    .hero img, .hero svg {
      display: block;
      width: 100%;
      height: auto;
      border-radius: 3px;
      background: var(--surface-subtle);
    }
    figcaption {
      margin-top: 8px;
      color: var(--ink-muted);
      font: 0.84rem/1.45 var(--sans);
    }
    .prose {
      font-size: 1.125rem;
      line-height: 1.8;
    }
    .prose > *:first-child { margin-top: 0; }
    .prose p, .prose ul, .prose ol, .prose blockquote, .prose figure, .prose pre, .prose table {
      margin: 1.4em 0;
    }
    .prose p.lead {
      font-size: 1.24rem;
      line-height: 1.7;
      color: var(--ink);
    }
    .prose h2 {
      margin: 2em 0 0.6em;
      font-size: 1.65rem;
      line-height: 1.22;
      letter-spacing: -0.015em;
    }
    .prose h3 {
      margin: 1.6em 0 0.5em;
      font-size: 1.3rem;
      line-height: 1.28;
    }
    .prose blockquote {
      margin: 1.8em 0;
      padding: 4px 0 4px 22px;
      border-left: 3px solid var(--accent);
      font-size: 1.3rem;
      font-style: italic;
      color: var(--ink);
    }
    .prose img, .prose svg {
      display: block;
      max-width: 100%;
      height: auto;
      border-radius: 3px;
    }
    .prose ul, .prose ol { padding-left: 1.4em; }
    .prose li { margin: 0.35em 0; }
    .prose a { color: var(--pine); text-decoration: underline; text-underline-offset: 3px; }
    .prose a:hover { color: var(--accent); }
    .prose hr {
      border: 0;
      border-top: 1px solid var(--rule);
      margin: 2.2em 0;
    }
    .prose table {
      width: 100%;
      border-collapse: collapse;
      font-family: var(--sans);
      font-size: 0.94rem;
    }
    .prose th, .prose td {
      padding: 10px 12px;
      border: 1px solid var(--rule);
      text-align: left;
    }
    .prose th {
      background: var(--surface-subtle);
      font-weight: 600;
    }
    .prose pre {
      padding: 14px 16px;
      overflow-x: auto;
      border-radius: 4px;
      background: #1c1f22;
      color: #f4f1ea;
      font: 0.88rem/1.55 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    }
    .prose .callout {
      padding: 16px 20px;
      background: var(--surface-subtle);
      border-left: 3px solid var(--pine);
      border-radius: 0 4px 4px 0;
    }
    .prose iframe {
      max-width: 100%;
      border: 0;
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 38px;
      padding-top: 22px;
      border-top: 1px solid var(--rule);
      font-family: var(--sans);
    }
    .tag {
      padding: 4px 10px;
      border: 1px solid var(--rule);
      border-radius: 999px;
      font-size: 0.78rem;
      color: var(--ink-secondary);
      background: var(--surface);
    }
    .author-bio {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-top: 28px;
      padding: 20px;
      background: var(--surface);
      border: 1px solid var(--rule);
      border-radius: 4px;
      font-family: var(--sans);
    }
    .author-avatar {
      width: 48px;
      height: 48px;
      flex-shrink: 0;
      border-radius: 50%;
      background: var(--pine);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.9rem;
    }
    .author-name { margin: 0 0 4px; font-weight: 700; font-size: 0.95rem; }
    .author-text { margin: 0; font-size: 0.88rem; color: var(--ink-secondary); line-height: 1.5; }
    .article-comments {
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid var(--rule);
      font-family: var(--sans);
    }
    .article-comments h2 {
      margin: 0 0 14px;
      font-family: var(--serif);
      font-size: 1.45rem;
    }
    .article-comments-note {
      margin: 0 0 12px;
      color: var(--ink-muted);
      font-size: 0.82rem;
    }
    .utterances {
      max-width: 100%;
    }
    .related {
      margin-top: 48px;
      padding-top: 28px;
      border-top: 2px solid var(--ink);
      font-family: var(--sans);
    }
    .related h2 {
      margin: 0 0 18px;
      font-family: var(--serif);
      font-size: 1.45rem;
    }
    .related-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }
    .related-card {
      display: block;
      padding: 16px;
      background: var(--surface);
      border: 1px solid var(--rule);
      border-radius: 4px;
      color: inherit;
      text-decoration: none;
      transition: border-color 150ms ease;
    }
    .related-card:hover { border-color: var(--accent); }
    .related-cat {
      display: block;
      color: var(--accent);
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    .related-card h3 {
      margin: 0 0 8px;
      font-family: var(--serif);
      font-size: 1.05rem;
      line-height: 1.3;
    }
    .related-card p {
      margin: 0;
      font-size: 0.8rem;
      color: var(--ink-muted);
    }
    .article-site-footer {
      border-top: 1px solid var(--ink);
      background: var(--paper);
      padding: 36px 20px 44px;
      font-family: var(--sans);
    }
    .article-footer-inner {
      max-width: 960px;
      margin: 0 auto;
    }
    .article-footer-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.4fr);
      gap: 28px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--rule);
    }
    .article-footer-brand {
      margin: 0 0 8px;
      font-family: var(--serif);
      font-size: 1.55rem;
      font-weight: 700;
      color: var(--ink);
    }
    .article-footer-desc {
      margin: 0 0 14px;
      font-size: 0.86rem;
      line-height: 1.55;
      color: var(--ink-secondary);
      max-width: 38ch;
    }
    .footer-social-label {
      display: block;
      margin: 0 0 8px;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--ink);
    }
    .footer-social-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .footer-social-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid var(--rule);
      background: var(--surface);
      color: var(--social-color, var(--ink));
      text-decoration: none;
    }
    .footer-social-link:hover { border-color: var(--accent); }
    .footer-social-link svg { width: 17px; height: 17px; display: block; }
    .article-footer-col h4 {
      margin: 0 0 10px;
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--ink);
    }
    .footer-links--two-col {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px 14px;
    }
    .footer-links--two-col a {
      font-size: 0.84rem;
      color: var(--ink-secondary);
      text-decoration: none;
    }
    .footer-links--two-col a:hover { color: var(--accent); }
    .article-footer-bottom {
      padding-top: 18px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 10px;
      font-size: 0.8rem;
      color: var(--ink-muted);
    }
    .article-footer-bottom a { color: var(--ink-secondary); text-decoration: none; font-weight: 600; }
    .article-footer-bottom a:hover { color: var(--accent); }
    @media (max-width: 720px) {
      .article-footer-grid { grid-template-columns: 1fr; }
      .footer-links--two-col { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="${SITE_URL}">Meridian</a>
      <a class="back-link" href="${SITE_URL}">&larr; All Stories</a>
    </div>
  </header>

  <main>
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="${SITE_URL}">Home</a></li>
        <li><a href="${categoryUrl}">${category}</a></li>
        <li aria-current="page">${title}</li>
      </ol>
    </nav>

    <article>
      <header>
        <a class="category" href="${categoryUrl}">${category}</a>
        <h1>${title}</h1>
        <p class="deck">${description}</p>
        <p class="byline"><strong>${author}</strong> &middot; <time datetime="${article.isoDate}">${date}</time> &middot; ${escapeHtml(article.readTime)}</p>
      </header>
      ${heroSection}
      <div class="prose">
        ${bodyHtml}
      </div>
      ${tagsSection}
      <section class="author-bio" aria-label="About the author">
        <div class="author-avatar" aria-hidden="true">${escapeHtml(authorInitials)}</div>
        <div>
          <p class="author-name">${author}</p>
          <p class="author-text">${escapeHtml(article.authorBio || `${article.authorRole} at ${SITE_NAME}, writing about the intersection of everyday spaces, craft, and contemporary life.`)}</p>
        </div>
      </section>
      <section class="article-comments" aria-labelledby="article-comments-title">
        <h2 id="article-comments-title">Comments</h2>
        <p class="article-comments-note">Sign in with GitHub to join the conversation. Your GitHub username is displayed with your comment.</p>
        <script src="https://utteranc.es/client.js"
          repo="DLNEWS-sketch/meridian-magazine"
          issue-term="pathname"
          label="article-comment"
          theme="preferred-color-scheme"
          crossorigin="anonymous"
          async>
        </script>
      </section>
    </article>

    ${relatedSection}
  </main>

  <footer class="article-site-footer">
    <div class="article-footer-inner">
      <div class="article-footer-grid">
        <div>
          <p class="article-footer-brand">${SITE_NAME}</p>
          <p class="article-footer-desc">Independent coverage of Afrobeats, music, entertainment, technology, AI, business, sports, design, science, and digital culture.</p>
          <span class="footer-social-label">Follow Meridian Magazine</span>
          ${renderSocialIconsRow()}
        </div>
        <div class="article-footer-col">
          <h4>Information &amp; Policies</h4>
          <ul class="footer-links--two-col">
            ${renderPolicyFooterLinks("", true)}
          </ul>
        </div>
      </div>
      <div class="article-footer-bottom">
        <a href="${SITE_URL}">&larr; Back to ${SITE_NAME}</a>
        <span>&copy; 2027 ${SITE_NAME}</span>
      </div>
    </div>
  </footer>
  <script src="../../assets/analytics.js" defer></script>
</body>
</html>
`;
}

function updateIndexHtml(indexSource, articles) {
  const clientArticles = articles.map(({ _sortMs, ...rest }) => rest);
  const serialized = safeJsonForScript(clientArticles)
    .split("\n")
    .map((line, i) => (i === 0 ? line : `      ${line}`))
    .join("\n");

  const block = `${ARTICLES_START}\n      const ARTICLES = ${serialized};\n      ${ARTICLES_END}`;

  const startIdx = indexSource.indexOf(ARTICLES_START);
  const endIdx = indexSource.indexOf(ARTICLES_END);
  if (startIdx >= 0 && endIdx > startIdx) {
    return indexSource.slice(0, startIdx) + block + indexSource.slice(endIdx + ARTICLES_END.length);
  }

  // First-time fallback: replace `const ARTICLES = [...];`
  const assignmentIndex = indexSource.indexOf("const ARTICLES =");
  if (assignmentIndex < 0) {
    throw new Error("Could not find ARTICLES markers or `const ARTICLES =` in index.html");
  }
  const value = readAssignedValue(indexSource, "const ARTICLES =");
  const valueStart = indexSource.indexOf("[", assignmentIndex);
  const valueEnd = valueStart + value.length;
  const semiEnd = indexSource[valueEnd] === ";" ? valueEnd + 1 : valueEnd;
  return indexSource.slice(0, assignmentIndex) + block + indexSource.slice(semiEnd);
}

function removeStaleArticleDirs(validIds) {
  if (!fs.existsSync(ARTICLES_DIR)) return;
  for (const entry of fs.readdirSync(ARTICLES_DIR, { withFileTypes: true })) {
    if (entry.isDirectory() && !validIds.has(entry.name)) {
      fs.rmSync(path.join(ARTICLES_DIR, entry.name), { recursive: true, force: true });
      console.log(`Removed stale article directory: articles/${entry.name}`);
    }
  }
}

function main() {
  const indexPath = path.join(ROOT, "index.html");
  const indexSource = fs.readFileSync(indexPath, "utf8");
  const artworks = readArtworks(indexSource);
  const articles = readPosts();
  const validIds = new Set(articles.map((a) => a.id));

  fs.mkdirSync(ARTICLES_DIR, { recursive: true });
  fs.mkdirSync(DATA_DIR, { recursive: true });

  const latestIso = articles.reduce((max, a) => (a.dateModified > max ? a.dateModified : max), "") || new Date().toISOString().slice(0, 10);
  const sitemapEntries = [
    { loc: SITE_URL, lastmod: latestIso },
    ...INFO_PAGES.map((p) => ({ loc: absoluteUrl(`${p.slug}/`), lastmod: REVIEW_ISO }))
  ];

  for (const article of articles) {
    const directory = path.join(ARTICLES_DIR, article.id);
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, "index.html"), renderArticlePage(article, articles, artworks), "utf8");
    sitemapEntries.push({
      loc: absoluteUrl(`articles/${article.id}/`),
      lastmod: article.dateModified || article.isoDate
    });
  }

  removeStaleArticleDirs(validIds);

  // Update index.html ARTICLES array so homepage, search, offline PWA, and crawlers stay in sync
  const updatedIndex = updateIndexHtml(indexSource, articles);
  if (updatedIndex !== indexSource) {
    fs.writeFileSync(indexPath, updatedIndex, "utf8");
  }

  // Write lightweight manifest for the /admin/ dashboard
  const manifest = articles.map((article) => ({
    id: article.id,
    title: article.title,
    category: article.category,
    deck: article.deck,
    author: article.author,
    authorRole: article.authorRole,
    date: article.date,
    isoDate: article.isoDate,
    readTime: article.readTime,
    art: article.art || null,
    image: article.image || null,
    caption: article.caption || "",
    featured: Boolean(article.featured),
    pick: Boolean(article.pick),
    essayFeature: Boolean(article.essayFeature),
    tags: article.tags,
    postFile: `posts/${article.id}.html`,
    url: absoluteUrl(`articles/${article.id}/`)
  }));
  fs.writeFileSync(path.join(DATA_DIR, "posts-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

  // Write sitemap.xml with lastmod
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map((entry) => `  <url>\n    <loc>${escapeHtml(entry.loc)}</loc>\n    <lastmod>${escapeHtml(entry.lastmod)}</lastmod>\n  </url>`).join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");

  console.log(`Built ${articles.length} articles (with SEO breadcrumbs + JSON-LD), updated index.html, data/posts-manifest.json, and sitemap.xml`);
}

main();
