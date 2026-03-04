/**
 * Affiliate Links Mapping
 * Zentrale Stelle für alle Affiliate-Links zu Kaffeebohnen
 */

export interface AffiliateLink {
  name: string;
  url: string;
  keywords: string[]; // Verschiedene Schreibweisen für Matching
}

export const affiliateLinks: AffiliateLink[] = [
  {
    name: 'by Amazon Espresso Crema',
    url: 'https://amzn.to/4pW2uyi',
    keywords: ['by amazon', 'amazon espresso', 'amazon crema', 'by amazon espresso crema']
  },
  {
    name: 'MariaSole Caffè Crema',
    url: 'https://amzn.to/4reulLs',
    keywords: ['mariasole', 'maria sole', 'mariasole caffè', 'mariasole crema']
  },
  {
    name: 'Schwiizer Schüümli Crema',
    url: 'https://amzn.to/4jWjpQ4',
    keywords: ['schwiizer', 'schüümli', 'schweizer', 'schwiizer schüümli']
  },
  {
    name: 'Bonka Selección Professional Natural',
    url: 'https://amzn.to/4t3bSTN',
    keywords: ['bonka', 'bonka selección', 'bonka professional']
  },
  {
    name: 'Espresso Gorilla Super Bar Crema',
    url: 'https://amzn.to/4qAmXK6',
    keywords: ['espresso gorilla', 'gorilla', 'gorilla super bar', 'gorilla crema']
  },
  {
    name: 'Melitta BellaCrema Speciale',
    url: 'https://amzn.to/4jSY5uC',
    keywords: ['melitta speciale', 'bellacrema speciale', 'melitta bellacrema speciale']
  },
  {
    name: 'Melitta BellaCrema Decaf',
    url: 'https://amzn.to/4r9qKOA',
    keywords: ['melitta decaf', 'bellacrema decaf', 'melitta entkoffeiniert', 'melitta bellacrema decaf']
  },
  {
    name: 'Melitta BellaCrema La Crema',
    url: 'https://amzn.to/4r1D97c',
    keywords: ['melitta la crema', 'bellacrema la crema', 'melitta bellacrema la crema', 'la crema']
  },
  {
    name: 'Melitta Barista Classic Crema',
    url: 'https://amzn.to/4qyBVjR',
    keywords: ['melitta barista', 'barista classic', 'melitta barista classic', 'barista crema']
  }
];

/**
 * Findet den Affiliate-Link für einen Kaffeenamen
 */
export function findAffiliateLink(coffeeName: string): string | null {
  const lowerName = coffeeName.toLowerCase();
  
  for (const link of affiliateLinks) {
    // Exakter Match
    if (link.name.toLowerCase() === lowerName) {
      return link.url;
    }
    // Keyword Match
    for (const keyword of link.keywords) {
      if (lowerName.includes(keyword) || keyword.includes(lowerName)) {
        return link.url;
      }
    }
  }
  
  return null;
}

/**
 * Ersetzt Kaffeenamen im Text durch klickbare Links
 */
export function linkifyCoffeeNames(text: string): string {
  let result = text;
  
  for (const link of affiliateLinks) {
    // Ersetze den Namen (case-insensitive) durch einen Link
    const regex = new RegExp(`\\b(${escapeRegex(link.name)})\\b`, 'gi');
    result = result.replace(regex, `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="affiliate-link">$1</a>`);
    
    // Auch für Varianten wie "Melitta BellaCrema" ohne Zusatz
    for (const keyword of link.keywords) {
      if (keyword.length > 5) { // Nur längere Keywords
        const keywordRegex = new RegExp(`\\b(${escapeRegex(keyword)})\\b`, 'gi');
        if (!result.includes(`>${keyword}<`)) { // Nicht bereits verlinkt
          result = result.replace(keywordRegex, `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="affiliate-link">$1</a>`);
        }
      }
    }
  }
  
  return result;
}

function escapeRegex(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
