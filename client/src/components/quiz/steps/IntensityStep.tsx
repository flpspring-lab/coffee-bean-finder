/**
 * INTENSITY STEP - Choose coffee strength
 * 
 * Design Philosophy: "Morning Ritual" – Visual intensity slider
 */

import { QuizStep } from '../QuizStep';
import { IntensitySlider } from '../IntensitySlider';

interface IntensityStepProps {
  value?: number;
  onChange: (value: number) => void;
}

export function IntensityStep({ value = 5, onChange }: IntensityStepProps) {
  return (
    <QuizStep
      title="Wie stark magst du deinen Kaffee?"
      subtitle="Ziehe den Regler zu deiner bevorzugten Intensität"
    >
      <IntensitySlider
        value={value}
        onChange={onChange}
        min={1}
        max={10}
      />
    </QuizStep>
  );
}
