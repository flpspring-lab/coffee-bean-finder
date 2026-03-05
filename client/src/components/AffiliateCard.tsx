/**
 * AffiliateCard - Conversion-optimierte Produktkarte für Amazon-Affiliate-Links
 */

interface AffiliateCardProps {
  href: string;
  productName: string;
  productImage?: string;
}

export function AffiliateCard({ href, productName, productImage }: AffiliateCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="group my-5 sm:my-6 flex items-center gap-3 sm:gap-4 bg-white border-2 border-amber-200 hover:border-amber-400 rounded-xl p-3 sm:p-4 shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 no-underline"
      style={{ display: 'flex', textDecoration: 'none' }}
    >
      {/* Produktbild oder Kaffee-Icon */}
      <div className="w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 bg-amber-50 rounded-lg overflow-hidden flex items-center justify-center border border-amber-100">
        {productImage ? (
          <img
            src={productImage}
            alt={productName}
            className="w-full h-full object-contain p-1"
            loading="lazy"
          />
        ) : (
          <span className="text-3xl" role="img" aria-label="Kaffee">☕</span>
        )}
      </div>

      {/* Produktinfo */}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-0.5">
          Empfehlung
        </p>
        <p className="font-bold text-gray-900 group-hover:text-amber-700 transition-colors text-sm sm:text-base leading-tight mb-1.5 line-clamp-2">
          {productName}
        </p>
        <div className="flex items-center gap-1.5">
          <span className="text-amber-400 text-base leading-none tracking-tight">★★★★★</span>
          <span className="text-xs text-gray-500 font-medium">4,5&thinsp;/&thinsp;5,0</span>
        </div>
      </div>

      {/* CTA */}
      <div className="flex-shrink-0 flex flex-col items-end gap-1.5">
        <span className="inline-flex items-center gap-1 bg-amber-500 group-hover:bg-amber-600 text-white text-xs sm:text-sm font-bold px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg shadow-sm transition-colors whitespace-nowrap">
          Jetzt kaufen&nbsp;→
        </span>
        <span className="text-xs text-gray-400 flex items-center gap-1">
          <svg className="w-3 h-3 opacity-60" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
          </svg>
          Bei Amazon.de
        </span>
      </div>
    </a>
  );
}
