# Meridian

A clean, modern editorial magazine website built as a standalone HTML, CSS, and JavaScript file.

## Features
- Responsive editorial front page with a lead cover story, Editors' Picks, and story grid
- Sticky category filtering (`All`, `Design`, `Culture`, `Technology`, `Science`, `Travel`, `Essays`)
- Bespoke inline SVG editorial illustrations (zero external dependencies)
- Full-page distraction-free article reader with progress bar, text-size controls, and related stories
- Instant archive search modal (`/` shortcut) and `localStorage`-backed reading list

## Customizing
Edit the `ARTICLES` array in [`index.html`](index.html) to replace headlines, categories, authors, tags, and story copy, or replace the SVG entries in `ARTWORKS` with your own images.

After adding or editing an article, run `node build-articles.js` before publishing. It generates a static page at `articles/<id>/index.html` for every article, creates a share-preview image for inline SVG artwork, and updates `sitemap.xml`. Article pages include their own Open Graph and Twitter metadata and work without JavaScript.
