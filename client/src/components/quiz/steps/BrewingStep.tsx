/**
 * BREWING STEP - Choose your brewing method
 * 
 * Design Philosophy: "Morning Ritual" – Equipment selection with visual cards
 * Mobile-optimized: Scrollable grid, better spacing, no overlap with navigation
 */

import { motion } from 'framer-motion';
import { QuizStep } from '../QuizStep';
import { OptionCard } from '../OptionCard';
import { brewingMethods } from '@/data/coffeeData';

interface BrewingStepProps {
  value?: string;
  onChange: (value: string) => void;
}

export function BrewingStep({ value, onChange }: BrewingStepProps) {
  return (
    <QuizStep
      title="Wie bereitest du deinen Kaffee zu?"
      subtitle="Wähle deine bevorzugte Zubereitungsmethode"
      backgroundImage="/images/brewing-methods.jpg"
      darkOverlay
    >
      {/* Scrollable container for mobile with padding for back button */}
      <div className="w-full max-w-4xl mx-auto pb-20 sm:pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 px-1">
          {brewingMethods.map((method, index) => (
            <motion.div
              key={method.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <OptionCard
                id={method.id}
                title={method.name}
                description={method.difficulty}
                icon={method.icon}
                selected={value === method.id}
                onClick={() => onChange(method.id)}
                variant="compact"
                className="bg-white/95 backdrop-blur-sm h-full"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </QuizStep>
  );
}
