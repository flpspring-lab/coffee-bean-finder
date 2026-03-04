/**
 * FLAVOR STEP - Choose your flavor preference
 * 
 * Design Philosophy: "Morning Ritual" – Visual flavor categories with images
 */

import { motion } from 'framer-motion';
import { QuizStep } from '../QuizStep';
import { OptionCard } from '../OptionCard';
import { flavorCategories } from '@/data/coffeeData';

interface FlavorStepProps {
  value?: string;
  onChange: (value: string) => void;
}

export function FlavorStep({ value, onChange }: FlavorStepProps) {
  const flavorOptions = [
    {
      id: 'fruity',
      title: 'Fruchtig & Hell',
      description: 'Beeren, Zitrus, lebhafte Säure',
      icon: '🍒',
      image: '/images/flavor-fruity.jpg'
    },
    {
      id: 'nutty',
      title: 'Nussig & Schokoladig',
      description: 'Nuss, Karamell, Schokolade',
      icon: '🍫',
      image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&q=80'
    },
    {
      id: 'earthy',
      title: 'Erdig & Würzig',
      description: 'Holz, Tabak, Gewürze',
      icon: '🌿',
      image: '/images/flavor-earthy.jpg'
    },
    {
      id: 'floral',
      title: 'Blumig & Tee-artig',
      description: 'Jasmin, Bergamotte, elegant',
      icon: '🌸',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80'
    }
  ];

  return (
    <QuizStep
      title="Welche Aromen sprechen dich an?"
      subtitle="Wähle die Geschmacksrichtung, die dich am meisten anspricht"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-3xl mx-auto">
        {flavorOptions.map((option, index) => (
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
