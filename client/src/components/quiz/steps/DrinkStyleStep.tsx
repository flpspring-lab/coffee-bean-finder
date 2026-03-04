/**
 * DRINK STYLE STEP - Black or with milk?
 * 
 * Design Philosophy: "Morning Ritual" – Simple binary choice with visual impact
 */

import { motion } from 'framer-motion';
import { QuizStep } from '../QuizStep';
import { OptionCard } from '../OptionCard';

interface DrinkStyleStepProps {
  value?: string;
  onChange: (value: string) => void;
}

export function DrinkStyleStep({ value, onChange }: DrinkStyleStepProps) {
  const options = [
    {
      id: 'black',
      title: 'Schwarz',
      description: 'Pur und unverfälscht – der wahre Geschmack der Bohne',
      icon: '☕',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80'
    },
    {
      id: 'milk',
      title: 'Mit Milch',
      description: 'Cremig und mild – Cappuccino, Latte & Co.',
      icon: '🥛',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&q=80'
    },
    {
      id: 'both',
      title: 'Beides',
      description: 'Je nach Stimmung – mal so, mal so',
      icon: '✨',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80'
    }
  ];

  return (
    <QuizStep
      title="Wie trinkst du deinen Kaffee am liebsten?"
      subtitle="Schwarz, mit Milch oder beides?"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
        {options.map((option, index) => (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <OptionCard
              id={option.id}
              title={option.title}
              description={option.description}
              image={option.image}
              selected={value === option.id}
              onClick={() => onChange(option.id)}
              variant="image"
            />
          </motion.div>
        ))}
      </div>
    </QuizStep>
  );
}
