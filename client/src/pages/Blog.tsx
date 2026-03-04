/**
 * BLOG PAGE - SEO-optimierte Artikel-Übersicht
 * Mobile-optimized: Responsive layout, touch-friendly elements
 */

import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { getAllBlogPosts } from '@/data/blogData';
import { Calendar, Clock, ArrowRight, Coffee, Home, ChevronRight, Filter, Cpu, Bean, Wrench } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function Blog() {
  const allPosts = getAllBlogPosts();
  const [activeCategory, setActiveCategory] = useState<'all' | 'bohnen' | 'maschinen' | 'wartung'>('all');
  
  const posts = allPosts.filter(post => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'maschinen') return post.tags.some(tag => 
      ['Siebträger', 'Maschinen-Test', 'Review', 'Sage'].includes(tag)
    );
    if (activeCategory === 'wartung') return post.tags.some(tag => 
      ['Wartung', 'Reparatur', 'Reinigung', 'Pflege', 'DeLonghi'].includes(tag)
    );
    // Kaffeebohnen: Alle Artikel außer Maschinen-Tests und Wartung
    return !post.tags.some(tag => 
      ['Siebträger', 'Maschinen-Test', 'Review', 'Sage', 'Wartung', 'Reparatur', 'Reinigung', 'Pflege', 'DeLonghi'].includes(tag)
    );
  });

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-900 to-amber-800 text-white">
        <div className="container max-w-5xl py-4 sm:py-6 px-4 sm:px-6">
          <nav className="flex items-center justify-between gap-2">
            <Link href="/" className="flex items-center gap-2 text-white hover:text-amber-200 transition-colors">
              <Coffee className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="font-display font-semibold text-sm sm:text-base">Kaffeebohnen-Finder</span>
            </Link>
            <Link href="/">
              <Button variant="outline" size="sm" className="border-white/30 text-white hover:bg-white/10 text-xs sm:text-sm px-2 sm:px-3">
                <Home className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Zum Finder</span>
              </Button>
            </Link>
          </nav>
          
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mt-4 flex items-center gap-2 text-sm text-amber-200">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              <Home className="w-3 h-3" />
              Start
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white font-medium">Blog & Ratgeber</span>
          </nav>
        </div>
        
        <div className="container max-w-5xl py-8 sm:py-12 md:py-16 px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4">
              Kaffee-Wissen & Ratgeber
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-amber-100 max-w-2xl">
              Tipps, Tests und Guides rund um Kaffeebohnen, Zubereitungsarten und die perfekte Tasse Kaffee.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Category Filter */}
      <section className="container max-w-5xl pt-8 sm:pt-12 px-4 sm:px-6">
        <div className="flex flex-wrap gap-2 sm:gap-3">
          <button
            onClick={() => setActiveCategory('all')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all ${
              activeCategory === 'all'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-amber-50 border border-gray-200'
            }`}
          >
            <Filter className="w-4 h-4" />
            Alle Artikel
          </button>
          <button
            onClick={() => setActiveCategory('bohnen')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all ${
              activeCategory === 'bohnen'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-amber-50 border border-gray-200'
            }`}
          >
            <Bean className="w-4 h-4" />
            Kaffeebohnen
          </button>
          <button
            onClick={() => setActiveCategory('maschinen')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all ${
              activeCategory === 'maschinen'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-amber-50 border border-gray-200'
            }`}
          >
            <Cpu className="w-4 h-4" />
            Maschinen-Tests
          </button>
          <button
            onClick={() => setActiveCategory('wartung')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all ${
              activeCategory === 'wartung'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-amber-50 border border-gray-200'
            }`}
          >
            <Wrench className="w-4 h-4" />
            Wartung & Reparatur
          </button>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="container max-w-5xl py-6 sm:py-8 px-4 sm:px-6" aria-label="Blog-Artikel">
        <div className="grid gap-4 sm:gap-6 md:gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="md:flex">
                  {/* Image */}
                  <div className="md:w-1/3 h-40 sm:h-48 md:h-auto relative overflow-hidden">
                    <img
                      src={post.featuredImage}
                      alt={post.featuredImageAlt}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="md:w-2/3 p-4 sm:p-6 md:p-8">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                      {post.tags.slice(0, 3).map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 sm:py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Title */}
                    <h2 className="font-display text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-900 mb-2 sm:mb-3 hover:text-amber-700 transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    
                    {/* Excerpt */}
                    <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    
                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        {new Date(post.publishedAt).toLocaleDateString('de-DE', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                        {post.readingTime} Min.
                      </span>
                    </div>
                    
                    {/* Read More */}
                    <div className="mt-3 sm:mt-4 flex items-center text-amber-600 font-medium group text-sm sm:text-base">
                      Artikel lesen
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-amber-900 text-white py-10 sm:py-16 px-4 sm:px-6">
        <div className="container max-w-3xl text-center">
          <h2 className="font-display text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
            Finde deine perfekten Kaffeebohnen
          </h2>
          <p className="text-amber-100 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 px-2">
            Beantworte 6 kurze Fragen und erhalte personalisierte Empfehlungen basierend auf deinem Geschmack.
          </p>
          <Link href="/">
            <Button size="lg" className="w-full sm:w-auto bg-white text-amber-900 hover:bg-amber-50">
              <Coffee className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Zum Kaffeebohnen-Finder
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 sm:py-8 px-4 sm:px-6">
        <div className="container max-w-5xl text-center text-xs sm:text-sm">
          <p>© 2026 Kaffeebohnen-Finder. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </main>
  );
}
