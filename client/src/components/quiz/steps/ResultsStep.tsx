/**
 * RESULTS STEP - Display coffee recommendations with ratings
 * 
 * Design Philosophy: "Morning Ritual" – Dramatic reveal of perfect matches
 * SEO: Optimized with semantic HTML, alt tags, and structured content
 * Mobile-optimized: Responsive layout, touch-friendly buttons
 * Features: Star ratings, user reviews with moderation
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CoffeeBean, QuizAnswers } from '@/data/coffeeData';
import { RotateCcw, Coffee, MapPin, Flame, Droplets, ExternalLink, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { CoffeeRating, CompactStarRating } from '../CoffeeRating';

interface ResultsStepProps {
  recommendations: CoffeeBean[];
  quizAnswers?: QuizAnswers;
  onRestart: () => void;
}

export function ResultsStep({ recommendations: initialRecommendations, quizAnswers, onRestart }: ResultsStepProps) {
  const recommendations = initialRecommendations;
  const [expandedRatings, setExpandedRatings] = useState<Set<string>>(new Set());
  
  // Mutation for tracking clicks
  const trackClick = trpc.tracking.recordClick.useMutation();

  const handleAffiliateClick = (coffee: CoffeeBean) => {
    trackClick.mutate({
      coffeeId: coffee.id,
      coffeeName: coffee.name,
      affiliateUrl: coffee.affiliateUrl || '',
      quizAnswers: quizAnswers ? JSON.stringify(quizAnswers) : undefined,
    });
    
    if (coffee.affiliateUrl) {
      window.open(coffee.affiliateUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const toggleRatingExpanded = (coffeeId: string) => {
    setExpandedRatings(prev => {
      const newSet = new Set(prev);
      if (newSet.has(coffeeId)) {
        newSet.delete(coffeeId);
      } else {
        newSet.add(coffeeId);
      }
      return newSet;
    });
  };
  
  const getRoastLabel = (roast: string) => {
    const labels: Record<string, string> = {
      'light': 'Hell',
      'medium': 'Mittel',
      'medium-dark': 'Mittel-Dunkel',
      'dark': 'Dunkel'
    };
    return labels[roast] || roast;
  };

  const getRoastColor = (roast: string) => {
    const colors: Record<string, string> = {
      'light': 'bg-amber-200 text-amber-900',
      'medium': 'bg-amber-400 text-amber-950',
      'medium-dark': 'bg-amber-600 text-white',
      'dark': 'bg-amber-900 text-white'
    };
    return colors[roast] || 'bg-amber-400 text-amber-950';
  };

  if (recommendations.length === 0) {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12" aria-label="Keine Ergebnisse">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-full bg-muted flex items-center justify-center" aria-hidden="true">
            <Coffee className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground" />
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">
            Keine perfekte Übereinstimmung gefunden
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base mb-6 sm:mb-8">
            Deine Präferenzen sind sehr speziell! Versuche es mit etwas anderen Einstellungen.
          </p>
          <Button onClick={onRestart} variant="outline" size="lg" className="w-full sm:w-auto">
            <RotateCcw className="w-4 h-4 mr-2" />
            Nochmal versuchen
          </Button>
        </motion.div>
      </section>
    );
  }

  return (
    <main className="min-h-screen w-full relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/coffee-result.jpg"
          alt="Beste Kaffeebohnen Empfehlungen - Vollautomaten, Siebträger, French Press"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center"
              aria-hidden="true"
            >
              <Coffee className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </motion.div>
            <h1 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-2 sm:mb-4">
              Deine perfekten Bohnen
            </h1>
            <p className="text-white/80 text-sm sm:text-base md:text-lg max-w-xl mx-auto px-2">
              Basierend auf deinen Vorlieben haben wir diese Kaffeebohnen für dich ausgewählt
            </p>
          </motion.header>

          {/* Recommendations */}
          <section aria-label="Kaffeebohnen Empfehlungen" className="space-y-4 sm:space-y-6">
            {recommendations.map((coffee, index) => (
              <motion.article
                key={coffee.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
                className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl"
                itemScope
                itemType="https://schema.org/Product"
              >
                <div className="p-4 sm:p-6 md:p-8">
                  {/* Product Image & Content */}
                  <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                    {/* Product Image */}
                    {coffee.imageUrl && (
                      <div className="flex-shrink-0 w-full md:w-40 lg:w-48">
                        <div className="relative aspect-[3/4] md:aspect-[2/3] rounded-xl overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100 shadow-inner">
                          <img
                            src={coffee.imageUrl}
                            alt={`${coffee.name} - ${coffee.roastLevel === 'dark' ? 'Dunkel' : coffee.roastLevel === 'medium' ? 'Mittel' : coffee.roastLevel === 'light' ? 'Hell' : 'Mittel-Dunkel'} geröstete Kaffeebohnen aus ${coffee.origin}, Intensität ${coffee.intensity}/10`}
                            className="w-full h-full object-contain p-2"
                            loading="lazy"
                            itemProp="image"
                          />
                        </div>
                      </div>
                    )}
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                  {/* Rank Badge & Title */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-display text-lg sm:text-xl font-bold flex-shrink-0 ${
                        index === 0 ? 'bg-amber-400 text-amber-950' : 'bg-secondary text-secondary-foreground'
                      }`} aria-label={`Empfehlung ${index + 1}`}>
                        {index + 1}
                      </div>
                      <div className="min-w-0">
                        {coffee.affiliateUrl ? (
                          <button
                            onClick={() => handleAffiliateClick(coffee)}
                            className="font-display text-xl sm:text-2xl md:text-3xl font-semibold text-foreground hover:text-primary transition-colors cursor-pointer text-left truncate underline decoration-primary/30 hover:decoration-primary underline-offset-2"
                            itemProp="name"
                            title={`${coffee.name} bei Amazon kaufen`}
                          >
                            {coffee.name}
                          </button>
                        ) : (
                          <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold text-foreground truncate" itemProp="name">
                            {coffee.name}
                          </h2>
                        )}
                        <div className="flex items-center gap-2 text-muted-foreground mt-0.5 sm:mt-1">
                          <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" aria-hidden="true" />
                          <span className="text-xs sm:text-sm truncate" itemProp="brand">{coffee.origin} · {coffee.region}</span>
                        </div>
                        {/* Compact Star Rating */}
                        <div className="mt-1">
                          <CompactStarRating coffeeId={coffee.id} />
                        </div>
                      </div>
                    </div>
                    <span className={`self-start px-2.5 py-1 sm:px-3 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap ${getRoastColor(coffee.roastLevel)}`}>
                      {getRoastLabel(coffee.roastLevel)}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-foreground text-sm sm:text-base md:text-lg mb-3 sm:mb-4" itemProp="description">
                    {coffee.description}
                  </p>
                  
                  {/* Story */}
                  <p className="text-muted-foreground text-xs sm:text-sm italic mb-4 sm:mb-6">
                    "{coffee.story}"
                  </p>

                  {/* Flavor Profile */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {/* Primary Flavors */}
                    <div>
                      <h3 className="font-display text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2 sm:mb-3">
                        Geschmacksnoten
                      </h3>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {coffee.flavorProfile.primary.map((flavor) => (
                          <span
                            key={flavor}
                            className="px-2 py-0.5 sm:px-3 sm:py-1 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-medium"
                          >
                            {flavor}
                          </span>
                        ))}
                        {coffee.flavorProfile.secondary.slice(0, 2).map((flavor) => (
                          <span
                            key={flavor}
                            className="px-2 py-0.5 sm:px-3 sm:py-1 bg-secondary text-secondary-foreground rounded-full text-xs sm:text-sm"
                          >
                            {flavor}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Characteristics */}
                    <div>
                      <h3 className="font-display text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2 sm:mb-3">
                        Eigenschaften
                      </h3>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <Flame className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground flex-shrink-0" aria-hidden="true" />
                          <span className="text-xs sm:text-sm text-muted-foreground">Intensität:</span>
                          <div className="flex-1 h-1.5 sm:h-2 bg-secondary rounded-full overflow-hidden" role="progressbar" aria-valuenow={coffee.intensity} aria-valuemin={0} aria-valuemax={10}>
                            <div 
                              className="h-full bg-gradient-to-r from-amber-300 to-amber-600 rounded-full"
                              style={{ width: `${coffee.intensity * 10}%` }}
                            />
                          </div>
                          <span className="text-xs sm:text-sm font-medium">{coffee.intensity}/10</span>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3">
                          <Droplets className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground flex-shrink-0" aria-hidden="true" />
                          <span className="text-xs sm:text-sm text-muted-foreground">Körper:</span>
                          <span className="text-xs sm:text-sm font-medium capitalize">
                            {coffee.flavorProfile.body === 'light' ? 'Leicht' : 
                             coffee.flavorProfile.body === 'medium' ? 'Mittel' : 'Vollmundig'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Brewing Methods */}
                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-border">
                    <h3 className="font-display text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2 sm:mb-3">
                      Empfohlene Zubereitung
                    </h3>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {coffee.brewingMethods.map((method) => (
                        <span
                          key={method}
                          className="px-2 py-0.5 sm:px-3 sm:py-1 bg-muted text-muted-foreground rounded-full text-xs sm:text-sm"
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Rating Section - Expandable */}
                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-border">
                    <button
                      onClick={() => toggleRatingExpanded(coffee.id)}
                      className="w-full flex items-center justify-between text-left hover:bg-muted/50 rounded-lg p-2 -m-2 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
                        <span className="font-display text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                          Bewertungen & Reviews
                        </span>
                      </div>
                      {expandedRatings.has(coffee.id) ? (
                        <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                      )}
                    </button>
                    
                    <AnimatePresence>
                      {expandedRatings.has(coffee.id) && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4">
                            <CoffeeRating coffeeId={coffee.id} coffeeName={coffee.name} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Affiliate Link with Tracking and Price */}
                  {coffee.affiliateUrl && (
                    <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-border">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                        {/* Price Display */}
                        {coffee.price && (
                          <div className="flex items-baseline gap-2" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                            <span className="text-2xl sm:text-3xl font-bold text-primary" itemProp="price">
                              {coffee.price.toFixed(2).replace('.', ',')} €
                            </span>
                            {coffee.pricePerKg && (
                              <span className="text-xs sm:text-sm text-muted-foreground">
                                ({coffee.pricePerKg.toFixed(2).replace('.', ',')} €/kg)
                              </span>
                            )}
                            <meta itemProp="priceCurrency" content="EUR" />
                            <link itemProp="availability" href="https://schema.org/InStock" />
                          </div>
                        )}
                        <button
                          onClick={() => handleAffiliateClick(coffee)}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
                          aria-label={`${coffee.name} bei Amazon kaufen`}
                          itemProp="url"
                        >
                          <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                          Jetzt bei Amazon kaufen
                        </button>
                      </div>
                    </div>
                  )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </section>

          {/* Restart Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-center mt-8 sm:mt-12"
          >
            <Button
              onClick={onRestart}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white"
              aria-label="Neuen Kaffeebohnen-Test starten"
            >
              <RotateCcw className="w-4 h-4 mr-2" aria-hidden="true" />
              Neue Suche starten
            </Button>
          </motion.div>

          {/* Hidden SEO Footer Content */}
          <footer className="sr-only">
            <p>
              Kaffeebohnen Empfehlungen basierend auf deinen persönlichen Vorlieben. 
              Finde die besten Kaffeebohnen für Vollautomaten, Siebträger, French Press und mehr.
              Top-Marken: Melitta BellaCrema, Schwiizer Schüümli, MariaSole, by Amazon, Espresso Gorilla, Bonka.
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}
