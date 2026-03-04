/**
 * PROGRESS INDICATOR - Visual progress through the quiz
 * 
 * Design Philosophy: "Morning Ritual" – Coffee beans filling up
 * Organic, warm visualization of progress
 */

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  className?: string;
}

export function ProgressIndicator({
  currentStep,
  totalSteps,
  className
}: ProgressIndicatorProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className={cn('w-full', className)}>
      {/* Progress Bar */}
      <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent rounded-full"
        />
      </div>
      
      {/* Step Indicators */}
      <div className="flex justify-between mt-3">
        {Array.from({ length: totalSteps }, (_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{
              scale: i <= currentStep ? 1 : 0.8,
              opacity: i <= currentStep ? 1 : 0.5
            }}
            className={cn(
              'w-3 h-3 rounded-full transition-colors duration-300',
              i < currentStep
                ? 'bg-primary'
                : i === currentStep
                ? 'bg-accent'
                : 'bg-secondary'
            )}
          />
        ))}
      </div>
      
      {/* Step Counter */}
      <div className="text-center mt-2">
        <span className="text-sm text-muted-foreground">
          Schritt {currentStep + 1} von {totalSteps}
        </span>
      </div>
    </div>
  );
}

// Coffee Bean Progress - Alternative visual
export function CoffeeBeanProgress({
  currentStep,
  totalSteps,
  className
}: ProgressIndicatorProps) {
  return (
    <div className={cn('flex items-center justify-center gap-2', className)}>
      {Array.from({ length: totalSteps }, (_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0.8 }}
          animate={{
            scale: i <= currentStep ? 1 : 0.8,
          }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
          className="relative"
        >
          {/* Coffee Bean Shape */}
          <svg
            width="24"
            height="32"
            viewBox="0 0 24 32"
            className={cn(
              'transition-all duration-500',
              i < currentStep
                ? 'text-primary'
                : i === currentStep
                ? 'text-accent'
                : 'text-secondary'
            )}
          >
            <ellipse
              cx="12"
              cy="16"
              rx="10"
              ry="14"
              fill="currentColor"
              className="transition-colors duration-300"
            />
            {/* Bean line */}
            <path
              d="M12 4 Q8 16 12 28"
              stroke={i <= currentStep ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.1)'}
              strokeWidth="2"
              fill="none"
            />
          </svg>
          
          {/* Glow effect for current */}
          {i === currentStep && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-accent blur-md -z-10"
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
