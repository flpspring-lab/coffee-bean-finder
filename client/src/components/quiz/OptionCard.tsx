/**
 * OPTION CARD - Selectable card for quiz options
 * 
 * Design Philosophy: "Morning Ritual" – Organic, inviting selection cards
 * Large touch targets, visual feedback, warm aesthetics
 * 
 * Mobile-optimized: Touch-friendly sizes, responsive typography
 */

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface OptionCardProps {
  id: string;
  title: string;
  description?: string;
  icon?: ReactNode | string;
  image?: string;
  selected?: boolean;
  onClick: () => void;
  variant?: 'default' | 'large' | 'compact' | 'image';
  className?: string;
}

export function OptionCard({
  title,
  description,
  icon,
  image,
  selected = false,
  onClick,
  variant = 'default',
  className
}: OptionCardProps) {
  const baseClasses = cn(
    'relative overflow-hidden transition-all duration-300 cursor-pointer group',
    'border-2 rounded-xl sm:rounded-2xl',
    // Touch-friendly: minimum 44px touch target
    'min-h-[44px]',
    selected
      ? 'border-primary bg-primary/5 shadow-lg shadow-primary/20'
      : 'border-border bg-card hover:border-primary/50 hover:shadow-md active:scale-[0.98]',
    className
  );

  if (variant === 'image' && image) {
    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={cn(baseClasses, 'aspect-[4/3] sm:aspect-square md:aspect-[4/3] min-h-[140px] sm:min-h-[180px] md:min-h-[200px]')}
      >
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-6 text-left">
          <h3 className="font-display text-lg sm:text-xl md:text-2xl font-semibold text-white mb-0.5 sm:mb-1">
            {title}
          </h3>
          {description && (
            <p className="text-white/80 text-xs sm:text-sm md:text-base line-clamp-2">
              {description}
            </p>
          )}
        </div>
        {selected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-primary flex items-center justify-center"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>
        )}
      </motion.button>
    );
  }

  if (variant === 'large') {
    return (
      <motion.button
        whileHover={{ scale: 1.02, y: -4 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={cn(baseClasses, 'p-4 sm:p-6 md:p-8 text-left')}
      >
        {icon && (
          <div className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">
            {typeof icon === 'string' ? icon : icon}
          </div>
        )}
        <h3 className="font-display text-lg sm:text-xl md:text-2xl font-semibold text-card-foreground mb-1 sm:mb-2">
          {title}
        </h3>
        {description && (
          <p className="text-muted-foreground text-xs sm:text-sm md:text-base">
            {description}
          </p>
        )}
        {selected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary flex items-center justify-center"
          >
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>
        )}
      </motion.button>
    );
  }

  if (variant === 'compact') {
    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={cn(baseClasses, 'p-3 sm:p-4 flex items-center gap-3 sm:gap-4 text-left')}
      >
        {icon && (
          <div className="text-xl sm:text-2xl flex-shrink-0">
            {typeof icon === 'string' ? icon : icon}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-base sm:text-lg font-semibold text-card-foreground truncate">
            {title}
          </h3>
          {description && (
            <p className="text-muted-foreground text-xs sm:text-sm truncate">
              {description}
            </p>
          )}
        </div>
        {selected && (
          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </motion.button>
    );
  }

  // Default variant
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(baseClasses, 'p-4 sm:p-5 md:p-6 text-center')}
    >
      {icon && (
        <div className="text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3 transition-transform duration-300 group-hover:scale-110">
          {typeof icon === 'string' ? icon : icon}
        </div>
      )}
      <h3 className="font-display text-base sm:text-lg md:text-xl font-semibold text-card-foreground mb-0.5 sm:mb-1">
        {title}
      </h3>
      {description && (
        <p className="text-muted-foreground text-xs sm:text-sm">
          {description}
        </p>
      )}
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2 right-2 sm:top-3 sm:right-3 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary flex items-center justify-center"
        >
          <svg className="w-3 h-3 sm:w-4 sm:h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
      )}
    </motion.button>
  );
}
