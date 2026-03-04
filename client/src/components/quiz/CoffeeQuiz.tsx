/**
 * COFFEE QUIZ - Main quiz orchestration component
 * 
 * Design Philosophy: "Morning Ritual" – Smooth transitions between scenes
 * Manages quiz flow and navigation
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { QuizAnswers, getRecommendations, CoffeeBean } from '@/data/coffeeData';
import { ProgressIndicator, CoffeeBeanProgress } from './ProgressIndicator';
import {
  WelcomeStep,
  FlavorStep,
  BrewingStep,
  IntensityStep,
  LifestyleStep,
  DrinkStyleStep,
  ResultsStep
} from './steps';

const TOTAL_STEPS = 6;

export function CoffeeQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({ intensity: 5 });
  const [recommendations, setRecommendations] = useState<CoffeeBean[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const setAnswer = (key: keyof QuizAnswers, value: string | number) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const startQuiz = () => {
    setCurrentStep(1);
  };

  const completeQuiz = () => {
    console.log('Quiz completed with answers:', answers);
    // Get recommendations synchronously and set state
    const results = getRecommendations(answers);
    console.log('Recommendations count:', results.length);
    console.log('Recommendations:', results.map(r => r.name));
    
    // Set recommendations first, then mark complete and advance
    setRecommendations(results);
    setIsComplete(true);
    // Use setTimeout to ensure state updates are processed
    setTimeout(() => {
      setCurrentStep(TOTAL_STEPS + 1);
    }, 100);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({ intensity: 5 });
    setRecommendations([]);
    setIsComplete(false);
  };

  // Auto-advance after selection (with delay for visual feedback)
  const handleSelection = (key: keyof QuizAnswers, value: string | number) => {
    setAnswer(key, value);
    setTimeout(() => {
      if (currentStep < TOTAL_STEPS) {
        nextStep();
      } else {
        completeQuiz();
      }
    }, 400);
  };

  // Check if current step has a valid answer
  const canProceed = () => {
    switch (currentStep) {
      case 1: return !!answers.flavorPreference;
      case 2: return !!answers.brewingMethod;
      case 3: return true; // Intensity has default value
      case 4: return !!answers.lifestyle;
      case 5: return !!answers.drinkStyle;
      default: return true;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <WelcomeStep onStart={startQuiz} />;
      case 1:
        return (
          <FlavorStep
            value={answers.flavorPreference}
            onChange={(v) => handleSelection('flavorPreference', v)}
          />
        );
      case 2:
        return (
          <BrewingStep
            value={answers.brewingMethod}
            onChange={(v) => handleSelection('brewingMethod', v)}
          />
        );
      case 3:
        return (
          <IntensityStep
            value={answers.intensity}
            onChange={(v) => setAnswer('intensity', v)}
          />
        );
      case 4:
        return (
          <LifestyleStep
            value={answers.lifestyle}
            onChange={(v) => handleSelection('lifestyle', v)}
          />
        );
      case 5:
        return (
          <DrinkStyleStep
            value={answers.drinkStyle}
            onChange={(v) => handleSelection('drinkStyle', v)}
          />
        );
      default:
        // Get fresh recommendations if state is empty (timing issue)
        const displayRecommendations = recommendations.length > 0 
          ? recommendations 
          : getRecommendations(answers);
        return (
          <ResultsStep
            recommendations={displayRecommendations}
            quizAnswers={answers}
            onRestart={resetQuiz}
          />
        );
    }
  };

  return (
    <div className="min-h-screen w-full relative">
      {/* Progress Indicator - Only show during quiz */}
      {currentStep > 0 && currentStep <= TOTAL_STEPS && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-0 left-0 right-0 z-50 p-4 bg-gradient-to-b from-background/80 to-transparent backdrop-blur-sm"
        >
          <div className="max-w-xl mx-auto">
            <CoffeeBeanProgress
              currentStep={currentStep - 1}
              totalSteps={TOTAL_STEPS}
            />
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons - Only for intensity step (no auto-advance) */}
      {currentStep === 3 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-6 pb-12 bg-gradient-to-t from-background via-background/80 to-transparent"
        >
          <div className="max-w-xl mx-auto flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={prevStep}
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Zurück
            </Button>
            <Button
              onClick={nextStep}
              className="gap-2"
              disabled={!canProceed()}
            >
              Weiter
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      )}

      {/* Back Button for other steps */}
      {currentStep > 1 && currentStep <= TOTAL_STEPS && currentStep !== 3 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:bottom-6 z-50"
        >
          <Button
            variant="ghost"
            onClick={prevStep}
            size="lg"
            className="gap-2 bg-white/95 backdrop-blur-sm hover:bg-white shadow-lg w-full sm:w-auto"
          >
            <ChevronLeft className="w-5 h-5" />
            Zurück
          </Button>
        </motion.div>
      )}
    </div>
  );
}
