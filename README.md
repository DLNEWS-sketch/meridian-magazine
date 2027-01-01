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

## Gemini Writing Assistant
Meridian Studio can draft or revise article HTML through a Cloudflare Worker. The Gemini API key is stored only as a Worker secret; it is never added to this repository or sent to the browser. The Worker also requires a separate access token, and the admin editor asks for that token for each page session.

1. Revoke any Gemini key that has been pasted into chat, a repository, or another exposed location, then create a replacement.
2. From the repository root, deploy the Worker with `npx wrangler deploy` (Wrangler will prompt before downloading if it is not installed).
3. Configure the Worker secrets: `npx wrangler secret put GEMINI_API_KEY` and `npx wrangler secret put MERIDIAN_AI_ACCESS_TOKEN`. Use Wrangler's secure prompt; the access token should be a separate random value (for example, generate one with `openssl rand -hex 32`). Never use the Gemini key as the Worker access token.
4. Open `/admin/`, enter the deployed Worker URL and the Worker access token in the Gemini panel, then write an editorial brief and click **Draft / revise with Gemini**. The generated article replaces the current body only after confirmation and should be fact-checked before publishing.

The Worker accepts requests only from the published GitHub Pages origin and limits request sizes. The access token is an additional gate, not a substitute for keeping the Gemini key private. Configure Gemini billing/quota limits and rotate both tokens if they are exposed.
