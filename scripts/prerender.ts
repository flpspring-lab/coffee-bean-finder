/**
 * prerender.ts – Static Site Generation für Blog-Artikel
 *
 * Läuft nach `vite build` und generiert für jede Blog-URL eine eigene index.html
 * mit korrekten Meta-Tags und pre-gerendertem Article-HTML.
 *
 * Zweck: Google (und andere Crawler) sehen echten Content statt SPA-Shell →
 * behebt Soft 404 in der Google Search Console.
 */

import fs from 'fs';
import path from 'path';
import { marked } from 'marked';
import { getAllBlogPosts } from '../client/src/data/blogData.js';

const DIST_DIR = path.resolve('dist/public');
const SITE_URL = 'https://www.kaffeebohnen-finder.de';

function readTemplate(): string {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`dist/public/index.html nicht gefunden. Führe zuerst 'vite build' aus.`);
  }
  return fs.readFileSync(templatePath, 'utf-8');
}

function stripExistingMeta(html: string): string {
  return html
    .replace(/<title>[^<]*<\/title>/, '')
    .replace(/<meta\s+name="description"[^>]*>/i, '')
    .replace(/<link\s+rel="canonical"[^>]*>/i, '');
}

function injectHead(html: string, tags: string): string {
  return html.replace('</head>', `${tags}\n</head>`);
}

function injectBody(html: string, content: string): string {
  return html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function cleanMarkdownForServer(content: string): string {
  return content
    // YouTube shortcodes entfernen
    .replace(/\[youtube:[^\]]+\]/g, '')
    // 👉 Affiliate-Links entfernen (standalone Zeilen)
    .replace(/^👉\s+\[.*?\]\(.*?\)\s*$/gm, '')
    // Standalone Amazon/amzn Links entfernen
    .replace(/^\[([^\]]+)\]\(https?:\/\/(?:www\.amazon\.de|amzn\.to)[^)]+\)\s*$/gm, '')
    // Mehrfache Leerzeilen auf max 2 reduzieren
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function prerender() {
  const template = readTemplate();
  const posts = getAllBlogPosts();
  let count = 0;

  // Blog-Listing Seite
  {
    const blogDir = path.join(DIST_DIR, 'blog');
    fs.mkdirSync(blogDir, { recursive: true });

    const headTags = `
  <title>Kaffeebohnen Blog – Ratgeber, Tests und Tipps 2026 | Kaffeebohnen-Finder</title>
  <meta name="description" content="Kaffeebohnen Blog: Tests, Vergleiche und Ratgeber zu Kaffeebohnen, Espresso und Zubereitungsmethoden. Alles für deinen perfekten Kaffee 2026.">
  <meta property="og:title" content="Kaffeebohnen Blog – Ratgeber und Tests 2026">
  <meta property="og:description" content="Kaffeebohnen Blog: Tests, Vergleiche und Ratgeber zu Kaffeebohnen, Espresso und Zubereitungsmethoden.">
  <meta property="og:type" content="website">
  <link rel="canonical" href="${SITE_URL}/blog">`;

    let pageHtml = stripExistingMeta(template);
    pageHtml = injectHead(pageHtml, headTags);

    fs.writeFileSync(path.join(blogDir, 'index.html'), pageHtml);
    console.log('  ✓ /blog');
    count++;
  }

  // Jeder Blog-Post
  for (const post of posts) {
    const postDir = path.join(DIST_DIR, 'blog', post.slug);
    fs.mkdirSync(postDir, { recursive: true });

    // JSON-LD Article Schema
    const jsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.metaDescription,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: { '@type': 'Organization', name: 'Kaffeebohnen-Finder' },
      publisher: {
        '@type': 'Organization',
        name: 'Kaffeebohnen-Finder',
        url: SITE_URL,
      },
      image: `${SITE_URL}${post.featuredImage}`,
      url: `${SITE_URL}/blog/${post.slug}`,
    });

    const headTags = `
  <title>${escapeHtml(post.metaTitle)}</title>
  <meta name="description" content="${escapeHtml(post.metaDescription)}">
  <meta property="og:title" content="${escapeHtml(post.metaTitle)}">
  <meta property="og:description" content="${escapeHtml(post.metaDescription)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${SITE_URL}/blog/${post.slug}">
  <meta property="og:image" content="${SITE_URL}${post.featuredImage}">
  <meta property="article:published_time" content="${post.publishedAt}">
  <meta property="article:modified_time" content="${post.updatedAt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(post.metaTitle)}">
  <meta name="twitter:description" content="${escapeHtml(post.metaDescription)}">
  <meta name="twitter:image" content="${SITE_URL}${post.featuredImage}">
  <link rel="canonical" href="${SITE_URL}/blog/${post.slug}">
  <script type="application/ld+json">${jsonLd}</script>`;

    // Markdown → HTML für Googlebot
    const cleanContent = cleanMarkdownForServer(post.content);
    const contentHtml = await marked(cleanContent);

    // Breadcrumb JSON-LD
    const breadcrumbJsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Startseite', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
      ],
    });

    // Pre-rendered Article-HTML – React übernimmt nach JS-Load
    const bodyContent = `<article itemscope itemtype="https://schema.org/Article" style="max-width:800px;margin:0 auto;padding:20px;font-family:sans-serif">
      <script type="application/ld+json">${breadcrumbJsonLd}</script>
      <h1 itemprop="headline" style="font-size:2rem;margin-bottom:1rem">${escapeHtml(post.title)}</h1>
      <p itemprop="description" style="font-size:1.1rem;color:#555;margin-bottom:2rem">${escapeHtml(post.excerpt)}</p>
      <div itemprop="articleBody">${contentHtml}</div>
    </article>`;

    let pageHtml = stripExistingMeta(template);
    pageHtml = injectHead(pageHtml, headTags);
    pageHtml = injectBody(pageHtml, bodyContent);

    fs.writeFileSync(path.join(postDir, 'index.html'), pageHtml);
    console.log(`  ✓ /blog/${post.slug}`);
    count++;
  }

  console.log(`\nPrerendering abgeschlossen: ${count} Seiten generiert.\n`);
}

prerender().catch((err) => {
  console.error('Prerender-Fehler:', err);
  process.exit(1);
});
