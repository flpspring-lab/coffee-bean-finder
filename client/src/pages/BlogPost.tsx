/**
 * BLOG POST PAGE - SEO-optimierte Artikel-Detailseite
 * Mobile-optimized: Responsive typography, touch-friendly elements
 */

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams, useLocation } from 'wouter';
import { getBlogPostBySlug, getAllBlogPosts, PRODUCT_IMAGES, PRODUCT_NAMES } from '@/data/blogData';
import { Calendar, Clock, ArrowLeft, Coffee, Home, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BlogPost() {
  const params = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();
  const post = getBlogPostBySlug(params.slug || '');
  const allPosts = getAllBlogPosts();
  
  // Find related posts (exclude current)
  const relatedPosts = allPosts.filter(p => p.id !== post?.id).slice(0, 2);

  useEffect(() => {
    if (!post) return;

    const BASE_URL = 'https://www.kaffeebohnen-finder.de';
    const pageUrl = `${BASE_URL}/blog/${post.slug}`;
    const imageUrl = `${BASE_URL}${post.featuredImage}`;

    // Snapshot original values for cleanup
    const origTitle = document.title;
    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    const getMeta = (selector: string, attr: string) =>
      document.querySelector(selector)?.getAttribute(attr) ?? '';

    const origDesc = getMeta('meta[name="description"]', 'content');
    const origCanonical = getMeta('link[rel="canonical"]', 'href');
    const origOgType = getMeta('meta[property="og:type"]', 'content');
    const origOgUrl = getMeta('meta[property="og:url"]', 'content');
    const origOgTitle = getMeta('meta[property="og:title"]', 'content');
    const origOgDesc = getMeta('meta[property="og:description"]', 'content');
    const origOgImage = getMeta('meta[property="og:image"]', 'content');
    const origTwUrl = getMeta('meta[property="twitter:url"]', 'content');
    const origTwTitle = getMeta('meta[property="twitter:title"]', 'content');
    const origTwDesc = getMeta('meta[property="twitter:description"]', 'content');
    const origTwImage = getMeta('meta[property="twitter:image"]', 'content');

    // Apply blog post values
    document.title = post.metaTitle;
    setMeta('meta[name="description"]', 'content', post.metaDescription);
    setMeta('link[rel="canonical"]', 'href', pageUrl);
    setMeta('meta[property="og:type"]', 'content', 'article');
    setMeta('meta[property="og:url"]', 'content', pageUrl);
    setMeta('meta[property="og:title"]', 'content', post.metaTitle);
    setMeta('meta[property="og:description"]', 'content', post.metaDescription);
    setMeta('meta[property="og:image"]', 'content', imageUrl);
    setMeta('meta[property="article:published_time"]', 'content', post.publishedAt);
    setMeta('meta[property="article:modified_time"]', 'content', post.updatedAt);
    setMeta('meta[property="twitter:url"]', 'content', pageUrl);
    setMeta('meta[property="twitter:title"]', 'content', post.metaTitle);
    setMeta('meta[property="twitter:description"]', 'content', post.metaDescription);
    setMeta('meta[property="twitter:image"]', 'content', imageUrl);

    // Inject Article + BreadcrumbList JSON-LD
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'blog-post-jsonld';
    script.textContent = JSON.stringify([
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.metaDescription,
        image: imageUrl,
        url: pageUrl,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: {
          '@type': 'Organization',
          name: 'Kaffeebohnen-Finder',
          url: BASE_URL,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Kaffeebohnen-Finder',
          url: BASE_URL,
          logo: { '@type': 'ImageObject', url: `${BASE_URL}/images/hero-3d-coffee.png` },
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Start', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title },
        ],
      },
    ]);
    document.head.appendChild(script);

    return () => {
      // Restore original values on unmount
      document.title = origTitle;
      setMeta('meta[name="description"]', 'content', origDesc);
      setMeta('link[rel="canonical"]', 'href', origCanonical);
      setMeta('meta[property="og:type"]', 'content', origOgType);
      setMeta('meta[property="og:url"]', 'content', origOgUrl);
      setMeta('meta[property="og:title"]', 'content', origOgTitle);
      setMeta('meta[property="og:description"]', 'content', origOgDesc);
      setMeta('meta[property="og:image"]', 'content', origOgImage);
      setMeta('meta[property="article:published_time"]', 'content', '');
      setMeta('meta[property="article:modified_time"]', 'content', '');
      setMeta('meta[property="twitter:url"]', 'content', origTwUrl);
      setMeta('meta[property="twitter:title"]', 'content', origTwTitle);
      setMeta('meta[property="twitter:description"]', 'content', origTwDesc);
      setMeta('meta[property="twitter:image"]', 'content', origTwImage);
      document.getElementById('blog-post-jsonld')?.remove();
    };
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50 px-4">
        <div className="text-center">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
            Artikel nicht gefunden
          </h1>
          <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6">
            Der gesuchte Artikel existiert leider nicht.
          </p>
          <Link href="/blog">
            <Button className="w-full sm:w-auto">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Zurück zum Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Helper function to parse inline markdown (links, bold) and return React nodes
  const parseInlineMarkdown = (text: string, keyPrefix: string = ''): React.ReactNode[] => {
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let partIndex = 0;

    while (remaining.length > 0) {
      // Check for link pattern first
      const linkMatch = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/);
      // Check for bold pattern
      const boldMatch = remaining.match(/\*\*([^*]+)\*\*/);

      // Find which comes first
      const linkIndex = linkMatch ? remaining.indexOf(linkMatch[0]) : -1;
      const boldIndex = boldMatch ? remaining.indexOf(boldMatch[0]) : -1;

      // No more patterns found
      if (linkIndex === -1 && boldIndex === -1) {
        if (remaining) parts.push(remaining);
        break;
      }

      // Determine which pattern comes first
      const processLink = linkIndex !== -1 && (boldIndex === -1 || linkIndex < boldIndex);
      const processBold = boldIndex !== -1 && (linkIndex === -1 || boldIndex < linkIndex);

      if (processLink && linkMatch) {
        // Add text before the link
        if (linkIndex > 0) {
          parts.push(remaining.substring(0, linkIndex));
        }

        const linkUrl = linkMatch[2];
        const linkText = linkMatch[1];
        const isExternal = linkUrl.startsWith('http');

        if (isExternal) {
          parts.push(
            <a
              key={`${keyPrefix}-link-${partIndex}`}
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-600 hover:text-amber-700 underline font-medium"
            >
              {linkText}
            </a>
          );
        } else {
          parts.push(
            <Link
              key={`${keyPrefix}-link-${partIndex}`}
              href={linkUrl}
              className="text-amber-600 hover:text-amber-700 underline"
            >
              {linkText}
            </Link>
          );
        }

        remaining = remaining.substring(linkIndex + linkMatch[0].length);
        partIndex++;
      } else if (processBold && boldMatch) {
        // Add text before the bold
        if (boldIndex > 0) {
          parts.push(remaining.substring(0, boldIndex));
        }

        parts.push(
          <strong key={`${keyPrefix}-bold-${partIndex}`} className="text-gray-900">
            {boldMatch[1]}
          </strong>
        );

        remaining = remaining.substring(boldIndex + boldMatch[0].length);
        partIndex++;
      }
    }

    return parts;
  };

  // Extract YouTube video ID from content
  const extractYouTubeVideoId = (content: string): string | null => {
    // Check for [youtube:ID] format first
    const tagMatch = content.match(/\[youtube:([a-zA-Z0-9_-]+)\]/);
    if (tagMatch) return tagMatch[1];
    // Fallback to embed URL format
    const embedMatch = content.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
    return embedMatch ? embedMatch[1] : null;
  };

  // Finde Produktbild basierend auf Affiliate-URL
  const getProductImageFromUrl = (url: string): { image: string; name: string } | null => {
    // Suche nach dem passenden Produkt basierend auf der URL
    for (const [key, affiliateUrl] of Object.entries({
      lavazzaQualitaOro: 'https://amzn.to/4q1fGBX',
      segafredoIntermezzo: 'https://amzn.to/49TCKfU',
      melittaLaCrema: 'https://amzn.to/4r1D97c',
      lavazzaCremaAroma: 'https://amzn.to/4pXqRvK',
      schwiizer: 'https://amzn.to/4jWjpQ4',
      gimokaClassico: 'https://amzn.to/3LXgcD4',
      amazonEspresso: 'https://amzn.to/4pW2uyi',
      melittaBarista: 'https://amzn.to/4qyBVjR',
      jacobsCremaIntense: 'https://amzn.to/3O20eZ2',
      lavazzaQualitaRossa: 'https://amzn.to/49VTaVq',
      espressoGorilla: 'https://amzn.to/4qAmXK6',
      mariaSole: 'https://amzn.to/4reulLs',
      melittaSpeciale: 'https://amzn.to/4jSY5uC',
      melittaDecaf: 'https://amzn.to/4r9qKOA',
      melittaBaristaForte: 'https://amzn.to/4qAFXIt',
      melittaCremaDolce: 'https://amzn.to/49NRFK9',
      melittaBio: 'https://amzn.to/4pXqFg0',
      melittaIntenso: 'https://amzn.to/4r9LFkm',
      lavazzaCremaGusto: 'https://amzn.to/4pYrK74',
      lavazzaPerfectSymphony: 'https://amzn.to/3M6aajH',
      lavazzaCaffeCrema: 'https://amzn.to/4r3EQRm',
      incaptoKolumbien: 'https://amzn.to/3O45ueE',
      deltaCafesGold: 'https://amzn.to/3NBaU0K',
      gorillaImpianto: 'https://amzn.to/49VFtFZ',
      amazonHouseBlend: 'https://amzn.to/461JGXj',
      bonka: 'https://amzn.to/4t3bSTN',
      sageBaristaExpress: 'https://amzn.to/49DAZor',
    })) {
      if (url === affiliateUrl) {
        const image = PRODUCT_IMAGES[key];
        const name = PRODUCT_NAMES[key];
        if (image && name) {
          return { image, name };
        }
      }
    }
    return null;
  };

  // Extract images from markdown content
  const extractImages = (content: string): { alt: string; src: string }[] => {
    const images: { alt: string; src: string }[] = [];
    const regex = /!\[([^\]]*)\]\(([^)]+)\)/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
      images.push({ alt: match[1], src: match[2] });
    }
    return images;
  };

  // Convert markdown-like content to HTML
  const formatContent = (content: string) => {
    const elements: React.ReactNode[] = [];
    const lines = content.split('\n');
    let i = 0;
    
    // Check for YouTube video and render it first if present
    const videoId = extractYouTubeVideoId(content);
    if (videoId) {
      elements.push(
        <div key="youtube-video" className="my-6 sm:my-8">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-xl shadow-lg"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      );
    }
    
    while (i < lines.length) {
      const line = lines[i];
      
      // Skip HTML tags (video container, iframe, etc.)
      if (line.includes('<div') || line.includes('</div>') || line.includes('<iframe') || line.includes('</iframe>') || line.includes('style=') || line.includes('allowfullscreen')) {
        i++;
        continue;
      }
      
      // Skip [youtube:ID] tag (already rendered at top)
      if (line.match(/^\[youtube:[a-zA-Z0-9_-]+\]$/)) {
        i++;
        continue;
      }
      
      // Affiliate link with emoji (👉) - mit Produktbild
      if (line.startsWith('👉')) {
        const linkMatch = line.match(/\[([^\]]+)\]\(([^)]+)\)/);
        if (linkMatch) {
          const productInfo = getProductImageFromUrl(linkMatch[2]);
          
          if (productInfo) {
            // Produktkarte mit Bild
            elements.push(
              <div key={`cta-${i}`} className="my-6 sm:my-8">
                <a
                  href={linkMatch[2]}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="flex items-center gap-4 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 hover:border-amber-400 p-4 rounded-xl shadow-md hover:shadow-lg transition-all group"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 bg-white rounded-lg overflow-hidden shadow-sm">
                    <img
                      src={productInfo.image}
                      alt={productInfo.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-500 mb-1">Unsere Empfehlung</p>
                    <p className="font-semibold text-gray-900 group-hover:text-amber-700 transition-colors truncate">
                      {productInfo.name}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center gap-2 bg-amber-500 group-hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded-lg shadow transition-all">
                      Bei Amazon →
                    </span>
                  </div>
                </a>
              </div>
            );
          } else {
            // Fallback ohne Bild
            elements.push(
              <div key={`cta-${i}`} className="my-6 sm:my-8">
                <a
                  href={linkMatch[2]}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-all hover:shadow-xl"
                >
                  👉 {linkMatch[1]}
                </a>
              </div>
            );
          }
          i++;
          continue;
        }
      }
      
      // Skip image markdown (we'll handle them inline)
      if (line.match(/^!\[.*\]\(.*\)$/)) {
        const imgMatch = line.match(/!\[([^\]]*)\]\(([^)]+)\)/);
        if (imgMatch) {
          elements.push(
            <figure key={`img-${i}`} className="my-6 sm:my-8">
              <img
                src={imgMatch[2]}
                alt={imgMatch[1]}
                className="w-full rounded-xl shadow-lg"
              />
              {imgMatch[1] && (
                <figcaption className="text-center text-sm text-gray-500 mt-2">
                  {imgMatch[1]}
                </figcaption>
              )}
            </figure>
          );
        }
        i++;
        continue;
      }
      
      // Headers
      if (line.startsWith('#### ')) {
        const headerContent = line.replace('#### ', '');
        elements.push(
          <h4 key={i} className="font-display text-base sm:text-lg font-semibold text-gray-900 mt-4 sm:mt-6 mb-2 sm:mb-3">
            {parseInlineMarkdown(headerContent, `h4-${i}`)}
          </h4>
        );
        i++;
        continue;
      }
      if (line.startsWith('### ')) {
        const headerContent = line.replace('### ', '');
        elements.push(
          <h3 key={i} className="font-display text-lg sm:text-xl font-semibold text-gray-900 mt-6 sm:mt-8 mb-3 sm:mb-4">
            {parseInlineMarkdown(headerContent, `h3-${i}`)}
          </h3>
        );
        i++;
        continue;
      }
      if (line.startsWith('## ')) {
        const headerContent = line.replace('## ', '');
        elements.push(
          <h2 key={i} className="font-display text-xl sm:text-2xl font-bold text-gray-900 mt-8 sm:mt-10 mb-3 sm:mb-4">
            {parseInlineMarkdown(headerContent, `h2-${i}`)}
          </h2>
        );
        i++;
        continue;
      }
      
      // Horizontal rule
      if (line.trim() === '---') {
        elements.push(<hr key={i} className="my-6 sm:my-8 border-gray-200" />);
        i++;
        continue;
      }
      
      // Table handling
      if (line.startsWith('|')) {
        const tableRows: string[] = [];
        while (i < lines.length && lines[i].startsWith('|')) {
          tableRows.push(lines[i]);
          i++;
        }
        if (tableRows.length >= 2) {
          const headerCells = tableRows[0].split('|').filter(c => c.trim()).map(c => c.trim());
          const dataRows = tableRows.slice(2); // Skip header and separator
          elements.push(
            <div key={`table-${i}`} className="my-4 sm:my-6 overflow-x-auto">
              <table className="w-full border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="bg-amber-50">
                    {headerCells.map((cell, ci) => (
                      <th key={ci} className="border border-gray-200 px-3 py-2 text-left font-semibold text-gray-900">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dataRows.map((row, ri) => {
                    const cells = row.split('|').filter(c => c.trim()).map(c => c.trim());
                    return (
                      <tr key={ri} className={ri % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        {cells.map((cell, ci) => (
                          <td key={ci} className="border border-gray-200 px-3 py-2 text-gray-700">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          );
        }
        continue;
      }
      
      // Lists with bold labels or bold links
      if (line.startsWith('- **')) {
        // Check if it's a bold link pattern: - **[LinkText](url)** – description
        const boldLinkMatch = line.match(/- \*\*\[([^\]]+)\]\(([^)]+)\)\*\*\s*[–\-]?\s*(.*)/);
        if (boldLinkMatch) {
          const linkText = boldLinkMatch[1];
          const linkUrl = boldLinkMatch[2];
          const description = boldLinkMatch[3];
          const isExternal = linkUrl.startsWith('http');
          elements.push(
            <li key={i} className="ml-4 mb-2 text-sm sm:text-base flex items-start gap-2">
              <span className="text-amber-500">•</span>
              <span>
                {isExternal ? (
                  <a
                    href={linkUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="text-amber-600 hover:text-amber-700 font-semibold underline"
                  >
                    {linkText}
                  </a>
                ) : (
                  <Link href={linkUrl} className="text-amber-600 hover:text-amber-700 font-semibold underline">
                    {linkText}
                  </Link>
                )}
                {description && <span className="text-gray-700"> – {description}</span>}
              </span>
            </li>
          );
          i++;
          continue;
        }
        // Regular bold label pattern: - **Label:** description
        const match = line.match(/- \*\*(.+?)\*\*:?\s*(.*)/);
        if (match) {
          elements.push(
            <li key={i} className="ml-4 mb-2 text-sm sm:text-base">
              <strong className="text-gray-900">{match[1]}:</strong> {parseInlineMarkdown(match[2], `li-${i}`)}
            </li>
          );
        }
        i++;
        continue;
      }
      
      // Regular list items
      if (line.startsWith('- ')) {
        const listContent = line.replace('- ', '');
        elements.push(
          <li key={i} className="ml-4 mb-2 text-sm sm:text-base">
            {parseInlineMarkdown(listContent, `li-${i}`)}
          </li>
        );
        i++;
        continue;
      }
      
      // Numbered list items
      if (line.match(/^\d+\. /)) {
        const listContent = line.replace(/^\d+\. /, '');
        elements.push(
          <li key={i} className="ml-4 mb-2 list-decimal text-sm sm:text-base">
            {parseInlineMarkdown(listContent, `oli-${i}`)}
          </li>
        );
        i++;
        continue;
      }
      
      // Empty lines
      if (line.trim() === '') {
        i++;
        continue;
      }
      
      // Regular paragraphs
      elements.push(
        <p key={i} className="mb-3 sm:mb-4 text-gray-700 leading-relaxed text-sm sm:text-base">
          {parseInlineMarkdown(line, `p-${i}`)}
        </p>
      );
      i++;
    }
    
    return elements;
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-900 to-amber-800 text-white">
        <div className="container max-w-5xl py-4 sm:py-6 px-4 sm:px-6">
          <nav className="flex items-center justify-between gap-2">
            <Link href="/" className="flex items-center gap-2 text-white hover:text-amber-200 transition-colors">
              <Coffee className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="font-display font-semibold text-sm sm:text-base">Coffee Bean Finder</span>
            </Link>
            <div className="flex items-center gap-2 sm:gap-3">
              <Link href="/blog">
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 text-xs sm:text-sm px-2 sm:px-3">
                  Blog
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" size="sm" className="border-white/30 text-white hover:bg-white/10 text-xs sm:text-sm px-2 sm:px-3">
                  <Home className="w-4 h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Zum Finder</span>
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Article */}
      <article className="container max-w-3xl py-6 sm:py-8 md:py-12 px-4 sm:px-6" itemScope itemType="https://schema.org/Article">
        {/* Back Link */}
        <Link href="/blog" className="inline-flex items-center text-amber-600 hover:text-amber-700 mb-4 sm:mb-6 md:mb-8 text-sm sm:text-base">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Zurück zum Blog
        </Link>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 sm:mb-6 md:mb-8"
        >
          <img
            src={post.featuredImage}
            alt={post.featuredImageAlt}
            className="w-full h-48 sm:h-64 md:h-96 object-cover rounded-xl sm:rounded-2xl shadow-lg"
            itemProp="image"
          />
        </motion.div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
          {post.tags.map(tag => (
            <span
              key={tag}
              className="px-2 py-0.5 sm:px-3 sm:py-1 bg-amber-100 text-amber-800 text-xs sm:text-sm font-medium rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6"
          itemProp="headline"
        >
          {post.title}
        </motion.h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-gray-500 text-xs sm:text-sm mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-gray-200">
          <span className="flex items-center gap-1" itemProp="author">
            <Coffee className="w-3 h-3 sm:w-4 sm:h-4" />
            {post.author}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
            <time itemProp="datePublished" dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString('de-DE', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })}
            </time>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
            {post.readingTime} Min.
          </span>
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-sm sm:prose-base md:prose-lg max-w-none"
          itemProp="articleBody"
        >
          {formatContent(post.content)}
        </motion.div>

        {/* CTA Box */}
        <div className="mt-8 sm:mt-12 p-4 sm:p-6 md:p-8 bg-gradient-to-r from-amber-100 to-amber-50 rounded-xl sm:rounded-2xl">
          <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
            Finde deine perfekten Kaffeebohnen
          </h3>
          <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6">
            Beantworte 6 kurze Fragen und erhalte personalisierte Empfehlungen basierend auf deinem Geschmack, deiner Zubereitungsart und deinen Vorlieben.
          </p>
          <Link href="/">
            <Button size="lg" className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white">
              <Coffee className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Zum Kaffeebohnen-Finder
            </Button>
          </Link>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-gray-50 py-8 sm:py-12 px-4 sm:px-6">
          <div className="container max-w-5xl">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 md:mb-8">
              Weitere Artikel
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              {relatedPosts.map(relatedPost => (
                <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`}>
                  <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                    <img
                      src={relatedPost.featuredImage}
                      alt={relatedPost.featuredImageAlt}
                      className="w-full h-32 sm:h-40 object-cover"
                      loading="lazy"
                    />
                    <div className="p-4 sm:p-5">
                      <h3 className="font-display text-base sm:text-lg font-semibold text-gray-900 mb-2 hover:text-amber-700 transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-gray-600 text-xs sm:text-sm line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                      <div className="mt-2 sm:mt-3 flex items-center text-amber-600 text-xs sm:text-sm font-medium">
                        Weiterlesen
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 sm:py-8 px-4 sm:px-6">
        <div className="container max-w-5xl text-center text-xs sm:text-sm">
          <p>© 2026 Coffee Bean Finder. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </main>
  );
}
