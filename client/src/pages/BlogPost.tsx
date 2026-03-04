/**
 * BLOG POST PAGE - SEO-optimierte Artikel-Detailseite
 * Mobile-optimized: Responsive typography, touch-friendly elements
 */

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams, useLocation } from 'wouter';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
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

  // Extract YouTube video ID from content
  const extractYouTubeVideoId = (content: string): string | null => {
    const tagMatch = content.match(/\[youtube:([a-zA-Z0-9_-]+)\]/);
    if (tagMatch) return tagMatch[1];
    const embedMatch = content.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
    return embedMatch ? embedMatch[1] : null;
  };

  // Finde Produktbild basierend auf Affiliate-URL
  const getProductImageFromUrl = (url: string): { image: string; name: string } | null => {
    const urlMap: Record<string, string> = {
      'https://amzn.to/4q1fGBX': 'lavazzaQualitaOro',
      'https://amzn.to/49TCKfU': 'segafredoIntermezzo',
      'https://amzn.to/4r1D97c': 'melittaLaCrema',
      'https://amzn.to/4pXqRvK': 'lavazzaCremaAroma',
      'https://amzn.to/4jWjpQ4': 'schwiizer',
      'https://amzn.to/3LXgcD4': 'gimokaClassico',
      'https://amzn.to/4pW2uyi': 'amazonEspresso',
      'https://amzn.to/4qyBVjR': 'melittaBarista',
      'https://amzn.to/3O20eZ2': 'jacobsCremaIntense',
      'https://amzn.to/49VTaVq': 'lavazzaQualitaRossa',
      'https://amzn.to/4qAmXK6': 'espressoGorilla',
      'https://amzn.to/4reulLs': 'mariaSole',
      'https://amzn.to/4jSY5uC': 'melittaSpeciale',
      'https://amzn.to/4r9qKOA': 'melittaDecaf',
      'https://amzn.to/4pXqFg0': 'melittaBio',
      'https://amzn.to/4r9LFkm': 'melittaIntenso',
      'https://amzn.to/4pYrK74': 'lavazzaCremaGusto',
      'https://amzn.to/3M6aajH': 'lavazzaPerfectSymphony',
      'https://amzn.to/4r3EQRm': 'lavazzaCaffeCrema',
      'https://amzn.to/3O45ueE': 'incaptoKolumbien',
      'https://amzn.to/3NBaU0K': 'deltaCafesGold',
      'https://amzn.to/49VFtFZ': 'gorillaImpianto',
      'https://amzn.to/461JGXj': 'amazonHouseBlend',
      'https://amzn.to/4t3bSTN': 'bonka',
    };
    const key = urlMap[url];
    if (!key) return null;
    const image = PRODUCT_IMAGES[key];
    const name = PRODUCT_NAMES[key];
    return image && name ? { image, name } : null;
  };

  // Pre-process content: extract special blocks (YouTube, affiliate cards)
  // Returns array of segments: { type: 'markdown' | 'youtube' | 'affiliate', content: string }
  const parseContentSegments = (content: string) => {
    const segments: Array<{ type: 'markdown' | 'youtube' | 'affiliate'; content: string; url?: string }> = [];
    const lines = content.split('\n');
    let markdownBuffer: string[] = [];

    const flushMarkdown = () => {
      const md = markdownBuffer.join('\n').trim();
      if (md) segments.push({ type: 'markdown', content: md });
      markdownBuffer = [];
    };

    for (const line of lines) {
      // YouTube tag
      const ytMatch = line.match(/^\[youtube:([a-zA-Z0-9_-]+)\]$/);
      if (ytMatch) {
        flushMarkdown();
        segments.push({ type: 'youtube', content: ytMatch[1] });
        continue;
      }
      // Affiliate card (👉 [text](url))
      if (line.startsWith('👉')) {
        const linkMatch = line.match(/\[([^\]]+)\]\(([^)]+)\)/);
        if (linkMatch) {
          flushMarkdown();
          segments.push({ type: 'affiliate', content: linkMatch[1], url: linkMatch[2] });
          continue;
        }
      }
      markdownBuffer.push(line);
    }
    flushMarkdown();
    return segments;
  };

  // ReactMarkdown custom components
  const markdownComponents = {
    h1: ({ children }: any) => (
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 mt-8 mb-4">{children}</h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="font-display text-xl sm:text-2xl font-bold text-gray-900 mt-8 sm:mt-10 mb-3 sm:mb-4">{children}</h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="font-display text-lg sm:text-xl font-semibold text-gray-900 mt-6 sm:mt-8 mb-3 sm:mb-4">{children}</h3>
    ),
    h4: ({ children }: any) => (
      <h4 className="font-display text-base sm:text-lg font-semibold text-gray-900 mt-4 sm:mt-6 mb-2 sm:mb-3">{children}</h4>
    ),
    p: ({ children }: any) => (
      <p className="mb-3 sm:mb-4 text-gray-700 leading-relaxed text-sm sm:text-base">{children}</p>
    ),
    strong: ({ children }: any) => (
      <strong className="font-semibold text-gray-900">{children}</strong>
    ),
    ul: ({ children }: any) => (
      <ul className="mb-4 space-y-1 list-disc list-inside text-gray-700">{children}</ul>
    ),
    ol: ({ children }: any) => (
      <ol className="mb-4 space-y-1 list-decimal list-inside text-gray-700">{children}</ol>
    ),
    li: ({ children }: any) => (
      <li className="ml-2 mb-1 text-sm sm:text-base text-gray-700">{children}</li>
    ),
    hr: () => <hr className="my-6 sm:my-8 border-gray-200" />,
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-amber-400 bg-amber-50 pl-4 pr-3 py-2 italic text-gray-600 my-4 sm:my-6 rounded-r-lg">
        {children}
      </blockquote>
    ),
    table: ({ children }: any) => (
      <div className="my-4 sm:my-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm sm:text-base">{children}</table>
      </div>
    ),
    thead: ({ children }: any) => <thead className="bg-amber-50">{children}</thead>,
    tbody: ({ children }: any) => <tbody>{children}</tbody>,
    tr: ({ children }: any) => <tr className="even:bg-gray-50">{children}</tr>,
    th: ({ children }: any) => (
      <th className="border border-gray-200 px-3 py-2 text-left font-semibold text-gray-900">{children}</th>
    ),
    td: ({ children }: any) => (
      <td className="border border-gray-200 px-3 py-2 text-gray-700">{children}</td>
    ),
    img: ({ src, alt }: any) => (
      <figure className="my-6 sm:my-8">
        <img src={src} alt={alt || ''} className="w-full rounded-xl shadow-lg" />
        {alt && <figcaption className="text-center text-sm text-gray-500 mt-2">{alt}</figcaption>}
      </figure>
    ),
    a: ({ href, children }: any) => {
      const isExternal = href?.startsWith('http');
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 hover:text-amber-700 underline font-medium"
          >
            {children}
          </a>
        );
      }
      return (
        <Link href={href || '/'} className="text-amber-600 hover:text-amber-700 underline">
          {children}
        </Link>
      );
    },
    code: ({ children }: any) => (
      <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-mono text-gray-800">{children}</code>
    ),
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
          className="max-w-none"
          itemProp="articleBody"
        >
          {parseContentSegments(post.content).map((segment, idx) => {
            if (segment.type === 'youtube') {
              return (
                <div key={idx} className="my-6 sm:my-8">
                  <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                    <iframe
                      className="absolute top-0 left-0 w-full h-full rounded-xl shadow-lg"
                      src={`https://www.youtube.com/embed/${segment.content}`}
                      title="Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              );
            }
            if (segment.type === 'affiliate') {
              const productInfo = getProductImageFromUrl(segment.url || '');
              if (productInfo) {
                return (
                  <div key={idx} className="my-6 sm:my-8">
                    <a
                      href={segment.url}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="flex items-center gap-4 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 hover:border-amber-400 p-4 rounded-xl shadow-md hover:shadow-lg transition-all group"
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 bg-white rounded-lg overflow-hidden shadow-sm">
                        <img src={productInfo.image} alt={productInfo.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-500 mb-1">Unsere Empfehlung</p>
                        <p className="font-semibold text-gray-900 group-hover:text-amber-700 transition-colors truncate">{productInfo.name}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <span className="inline-flex items-center gap-2 bg-amber-500 group-hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded-lg shadow transition-all">
                          Bei Amazon →
                        </span>
                      </div>
                    </a>
                  </div>
                );
              }
              return (
                <div key={idx} className="my-6 sm:my-8">
                  <a
                    href={segment.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-all"
                  >
                    👉 {segment.content}
                  </a>
                </div>
              );
            }
            return (
              <ReactMarkdown
                key={idx}
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
              >
                {segment.content}
              </ReactMarkdown>
            );
          })}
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
