# Meridian

A clean, modern editorial magazine website built with standalone HTML, CSS, and JavaScript, hosted free on GitHub Pages.

## Features
- Responsive editorial front page with a lead cover story, Editors' Picks, and story grid
- Sticky category filtering (`All`, `Sports`, `Design`, `Culture`, `Technology`, `Science`, `Travel`, `Essays`)
- Built-in **Meridian Studio** HTML post editor at `/admin/` (works like Blogger — write raw HTML, live preview, Google Search breadcrumb preview, device photo uploads, and one-click publishing to GitHub)
- Standalone HTML articles in `posts/<slug>.html` compiled automatically into static SEO pages at `articles/<slug>/index.html`
- Visible breadcrumbs (`Home › Category › Title`) and Google JSON-LD `BreadcrumbList` + `Article` structured data on every article
- Automatic `sitemap.xml` updates with `<lastmod>` dates, Open Graph and Twitter previews, and internal related-article links
- Instant archive search modal (`/` shortcut) and `localStorage`-backed reading list

## Publishing New Articles
1. **Using Meridian Studio (recommended):** Visit `https://dlnews-sketch.github.io/meridian-magazine/admin/`, connect your free fine-grained GitHub token once (`Contents: Read and write` scoped to this repository), write your HTML article, and click **Publish to GitHub**.
2. **Directly on GitHub.com (no token needed):** Add or upload a `.html` file inside `posts/` with a `<!--MERIDIAN-META { ... } MERIDIAN-META-->` block at the top (you can generate and download it from `/admin/`).

Whenever `posts/` is updated on `main`, GitHub Actions automatically runs `node build-articles.js` to rebuild `articles/`, update `index.html`, refresh `data/posts-manifest.json`, update `sitemap.xml`, and trigger a GitHub Pages deployment.

## Local Build
Run `node build-articles.js` after editing files in `posts/` or `index.html`.
