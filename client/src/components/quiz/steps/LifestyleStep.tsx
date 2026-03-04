/**
 * LIFESTYLE STEP - Choose your coffee lifestyle
 * 
 * Design Philosophy: "Morning Ritual" – Personality-based selection
 */

import { motion } from 'framer-motion';
import { QuizStep } from '../QuizStep';
import { OptionCard } from '../OptionCard';
import { lifestyleTypes } from '@/data/coffeeData';

interface LifestyleStepProps {
  value?: string;
  onChange: (value: string) => void;
}

export function LifestyleStep({ value, onChange }: LifestyleStepProps) {
  return (
    <QuizStep
      title="Welcher Kaffee-Typ bist du?"
      subtitle="Wähle den Lebensstil, der am besten zu dir passt"
    >
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {lifestyleTypes.map((lifestyle, index) => (
          <motion.div
            key={lifestyle.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            <OptionCard
              id={lifestyle.id}
              title={lifestyle.name}
              description={lifestyle.description}
              icon={lifestyle.icon}
              selected={value === lifestyle.id}
              onClick={() => onChange(lifestyle.id)}
              variant="large"
            />
          </motion.div>
        ))}
      </div>
    </QuizStep>
  );
}
