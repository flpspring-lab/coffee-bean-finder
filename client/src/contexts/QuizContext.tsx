/**
 * QUIZ CONTEXT - State management for the coffee finder quiz
 * 
 * Design Philosophy: "Morning Ritual" – Track the user's journey through the quiz
 */

import { createContext, useContext, useState, ReactNode } from 'react';
import { QuizAnswers, CoffeeBean, getRecommendations } from '@/data/coffeeData';

interface QuizState {
  currentStep: number;
  totalSteps: number;
  answers: QuizAnswers;
  recommendations: CoffeeBean[];
  isComplete: boolean;
}

interface QuizContextType {
  state: QuizState;
  setAnswer: (key: keyof QuizAnswers, value: string | number) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  completeQuiz: () => void;
  resetQuiz: () => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

const TOTAL_STEPS = 6;

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<QuizState>({
    currentStep: 0,
    totalSteps: TOTAL_STEPS,
    answers: {},
    recommendations: [],
    isComplete: false
  });

  const setAnswer = (key: keyof QuizAnswers, value: string | number) => {
    setState(prev => ({
      ...prev,
      answers: {
        ...prev.answers,
        [key]: value
      }
    }));
  };

  const nextStep = () => {
    setState(prev => ({
      ...prev,
      currentStep: Math.min(prev.currentStep + 1, prev.totalSteps)
    }));
  };

  const prevStep = () => {
    setState(prev => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 0)
    }));
  };

  const goToStep = (step: number) => {
    setState(prev => ({
      ...prev,
      currentStep: Math.max(0, Math.min(step, prev.totalSteps))
    }));
  };

  const completeQuiz = () => {
    const recommendations = getRecommendations(state.answers);
    setState(prev => ({
      ...prev,
      recommendations,
      isComplete: true,
      currentStep: prev.totalSteps
    }));
  };

  const resetQuiz = () => {
    setState({
      currentStep: 0,
      totalSteps: TOTAL_STEPS,
      answers: {},
      recommendations: [],
      isComplete: false
    });
  };

  return (
    <QuizContext.Provider value={{
      state,
      setAnswer,
      nextStep,
      prevStep,
      goToStep,
      completeQuiz,
      resetQuiz
    }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}
