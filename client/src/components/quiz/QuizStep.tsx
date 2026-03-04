/**
 * QUIZ STEP - Base component for quiz steps
 * 
 * Design Philosophy: "Morning Ritual" – Fullscreen immersive experience
 * Each step is a scene in the coffee discovery journey
 * 
 * Mobile-optimized: Responsive typography, touch-friendly spacing
 */

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface QuizStepProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  backgroundColor?: string;
  children: ReactNode;
  darkOverlay?: boolean;
}

export function QuizStep({
  title,
  subtitle,
  backgroundImage,
  backgroundColor = 'bg-background',
  children,
  darkOverlay = false
}: QuizStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className={`min-h-screen w-full flex flex-col items-center justify-start md:justify-center relative overflow-hidden ${backgroundColor}`}
    >
      {/* Background Image */}
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={backgroundImage}
            alt=""
            className="w-full h-full object-cover"
          />
          {darkOverlay && (
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
          )}
        </div>
      )}
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-12 flex flex-col items-center">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-6 sm:mb-8 md:mb-12"
        >
          <h2 
            className={`font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-2 sm:mb-4 leading-tight ${
              darkOverlay || backgroundImage ? 'text-white drop-shadow-lg' : 'text-foreground'
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p 
              className={`text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-2 ${
                darkOverlay || backgroundImage ? 'text-white/90' : 'text-muted-foreground'
              }`}
            >
              {subtitle}
            </p>
          )}
        </motion.div>
        
        {/* Children (Options/Content) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="w-full"
        >
          {children}
        </motion.div>
      </div>
    </motion.div>
  );
}
