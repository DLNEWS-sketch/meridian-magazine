const fs = require("node:fs");
const path = require("node:path");

const ROOT = __dirname;
const SITE_URL = "https://dlnews-sketch.github.io/meridian-magazine/";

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

function readSourceData() {
  const source = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const articlesSource = readAssignedValue(source, "const ARTICLES =");
  const artworksSource = readAssignedValue(source, "const ARTWORKS =");
  return {
    articles: Function(`"use strict"; return (${articlesSource});`)(),
    artworks: Function(`"use strict"; return (${artworksSource});`)()
  };
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function absoluteUrl(filePath) {
  return new URL(filePath.replace(/^\.\//, ""), SITE_URL).href;
}

function getFeaturedImage(article, artworks) {
  const artwork = artworks[article.art];
  if (!artwork) throw new Error(`Missing artwork "${article.art}" for "${article.id}"`);

  const image = artwork.match(/<img\b[^>]*\bsrc="([^"]+)"/i);
  if (image) {
    return {
      url: absoluteUrl(image[1]),
      alt: artwork.match(/\balt="([^"]*)"/i)?.[1] || article.caption || article.title,
      hero: artwork.replace(image[1], absoluteUrl(image[1]))
    };
  }

  const svg = artwork.match(/<svg\b[\s\S]*?<\/svg>/i);
  if (!svg) throw new Error(`Artwork "${article.art}" has no image or SVG`);
  const imagePath = `images/article-previews/${article.id}.svg`;
  fs.mkdirSync(path.dirname(path.join(ROOT, imagePath)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, imagePath), `${svg[0].trim()}\n`);
  return {
    url: absoluteUrl(imagePath),
    alt: svg[0].match(/\baria-label="([^"]*)"/i)?.[1] || article.caption || article.title,
    hero: svg[0]
  };
}

function renderBodyBlock(block) {
  if (block.type === "h2") return `<h2>${escapeHtml(block.text)}</h2>`;
  if (block.type === "quote") return `<blockquote>${escapeHtml(block.text)}</blockquote>`;
  if (block.type === "image") {
    const imageUrl = absoluteUrl(block.src);
    return `<figure><img src="${imageUrl}" alt="${escapeHtml(block.alt)}" loading="lazy">${block.caption ? `<figcaption>${escapeHtml(block.caption)}</figcaption>` : ""}</figure>`;
  }
  if (block.type === "p") {
    return `<p${block.lead ? ' class="lead"' : ""}>${escapeHtml(block.text)}</p>`;
  }
  throw new Error(`Unsupported article block type "${block.type}"`);
}

function renderArticle(article, artworks) {
  const featuredImage = getFeaturedImage(article, artworks);
  const url = absoluteUrl(`articles/${article.id}/`);
  const title = escapeHtml(article.title);
  const description = escapeHtml(article.deck);
  const author = escapeHtml(article.author);
  const date = escapeHtml(article.date);
  const image = escapeHtml(featuredImage.url);
  const imageType = featuredImage.url.endsWith(".svg") ? "image/svg+xml" : "image/jpeg";
  const imageAlt = escapeHtml(featuredImage.alt);
  const body = (article.body || []).map(renderBodyBlock).join("\n");
  const hero = featuredImage.hero;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} — Meridian Magazine</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Meridian Magazine">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">
  <meta property="og:url" content="${url}">
  <meta property="og:image:secure_url" content="${image}">
  <meta property="og:image:type" content="${imageType}">
  <meta property="og:image:alt" content="${imageAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:url" content="${url}">
  <style>
    :root { color-scheme: light; font-family: Georgia, "Times New Roman", serif; color: #242725; background: #fafaf7; }
    * { box-sizing: border-box; }
    body { max-width: 760px; margin: 0 auto; padding: 32px 22px 72px; line-height: 1.75; }
    a { color: #315d53; }
    .brand { display: inline-block; margin-bottom: 42px; color: inherit; font: 700 1rem Arial, sans-serif; letter-spacing: .12em; text-decoration: none; text-transform: uppercase; }
    .category { color: #a64b34; font: 700 .75rem Arial, sans-serif; letter-spacing: .16em; text-transform: uppercase; }
    h1 { margin: 12px 0; font-size: clamp(2.4rem, 8vw, 4.5rem); line-height: 1.05; }
    .deck { color: #5b615d; font-size: 1.2rem; }
    .byline { color: #6d726e; font: .9rem Arial, sans-serif; }
    .hero { margin: 34px 0; }
    .hero img, .hero svg { display: block; width: 100%; height: auto; }
    figcaption { margin-top: 8px; color: #6d726e; font: .85rem Arial, sans-serif; }
    .prose { margin-top: 36px; }
    .prose p, .prose h2, .prose blockquote { margin: 1.5em 0; }
    .prose p.lead { font-size: 1.2rem; }
    .prose h2 { font-size: 1.65rem; line-height: 1.2; }
    blockquote { border-left: 3px solid #a64b34; padding-left: 20px; font-size: 1.35rem; font-style: italic; }
    .prose img { display: block; width: 100%; height: auto; }
    footer { margin-top: 56px; padding-top: 20px; border-top: 1px solid #dcded8; font: .9rem Arial, sans-serif; }
  </style>
</head>
<body>
  <a class="brand" href="${SITE_URL}">Meridian Magazine</a>
  <main>
    <article>
      <header>
        <span class="category">${escapeHtml(article.category)}</span>
        <h1>${title}</h1>
        <p class="deck">${description}</p>
        <p class="byline">${author} · ${date} · ${escapeHtml(article.readTime)}</p>
      </header>
      <figure class="hero">${hero}<figcaption>${escapeHtml(article.caption || "")}</figcaption></figure>
      <div class="prose">${body}</div>
    </article>
  </main>
  <footer><a href="${SITE_URL}">Back to Meridian Magazine</a></footer>
</body>
</html>
`;
}

function main() {
  const { articles, artworks } = readSourceData();
  const seen = new Set();
  const urls = [SITE_URL];

  for (const article of articles) {
    if (!/^[a-z0-9-]+$/.test(article.id) || seen.has(article.id)) {
      throw new Error(`Invalid or duplicate article id "${article.id}"`);
    }
    seen.add(article.id);
    const directory = path.join(ROOT, "articles", article.id);
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, "index.html"), renderArticle(article, artworks));
    urls.push(absoluteUrl(`articles/${article.id}/`));
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap);
  console.log(`Generated ${articles.length} static article pages and sitemap.xml`);
}

main();
