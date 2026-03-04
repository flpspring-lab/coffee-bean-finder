/**
 * INTENSITY SLIDER - Visual intensity selection
 * 
 * Design Philosophy: "Morning Ritual" – Classic slide rule design
 * Interactive, visual representation of coffee strength
 * Mobile-optimized with touch-friendly controls
 */

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface IntensitySliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

const intensityLabels = [
  { value: 1, label: 'Sehr mild', description: 'Sanft wie ein Morgenhauch' },
  { value: 2, label: 'Mild', description: 'Leicht und bekömmlich' },
  { value: 3, label: 'Leicht', description: 'Dezent und ausgewogen' },
  { value: 4, label: 'Mittel-leicht', description: 'Harmonisch und rund' },
  { value: 5, label: 'Mittel', description: 'Der goldene Mittelweg' },
  { value: 6, label: 'Mittel-kräftig', description: 'Charaktervoll und präsent' },
  { value: 7, label: 'Kräftig', description: 'Vollmundig und intensiv' },
  { value: 8, label: 'Stark', description: 'Kraftvoll und aromatisch' },
  { value: 9, label: 'Sehr stark', description: 'Für echte Kaffeeliebhaber' },
  { value: 10, label: 'Extrem', description: 'Der ultimative Wachmacher' }
];

export function IntensitySlider({
  value,
  onChange,
  min = 1,
  max = 10,
  className
}: IntensitySliderProps) {
  const [localValue, setLocalValue] = useState(value);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const currentLabel = intensityLabels.find(l => l.value === localValue) || intensityLabels[4];
  
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleChange = (newValue: number) => {
    const clampedValue = Math.max(min, Math.min(max, newValue));
    setLocalValue(clampedValue);
    onChange(clampedValue);
  };

  // Calculate position from value
  const getPositionFromValue = (val: number) => {
    return ((val - min) / (max - min)) * 100;
  };

  // Calculate value from position
  const getValueFromPosition = (clientX: number) => {
    if (!sliderRef.current) return localValue;
    const rect = sliderRef.current.getBoundingClientRect();
    const position = (clientX - rect.left) / rect.width;
    const rawValue = min + position * (max - min);
    return Math.round(rawValue);
  };

  // Mouse/Touch handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    const newValue = getValueFromPosition(e.clientX);
    handleChange(newValue);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const newValue = getValueFromPosition(e.clientX);
    handleChange(newValue);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };

  const thumbPosition = getPositionFromValue(localValue);

  return (
    <div className={cn('w-full max-w-xl mx-auto', className)}>
      {/* Current Value Display */}
      <motion.div
        key={localValue}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6 sm:mb-8"
      >
        <div className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground mb-1 sm:mb-2">
          {currentLabel.label}
        </div>
        <div className="text-muted-foreground text-sm sm:text-base">
          {currentLabel.description}
        </div>
      </motion.div>

      {/* Classic Slide Rule Design */}
      <div 
        ref={sliderRef}
        className="relative h-14 sm:h-16 cursor-pointer touch-none select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Track Background - Gradient from light to dark */}
        <div 
          className="absolute inset-0 rounded-full overflow-hidden shadow-inner"
          style={{
            background: 'linear-gradient(to right, #F5E6D3 0%, #E8D4BC 15%, #D4A574 30%, #B8864A 45%, #8B4513 60%, #5D2E0C 75%, #3D2314 90%, #1A0F0A 100%)'
          }}
        />

        {/* Scale Marks */}
        <div className="absolute inset-0 flex items-center justify-between px-2 sm:px-4 pointer-events-none">
          {Array.from({ length: 11 }, (_, i) => (
            <div 
              key={i} 
              className={cn(
                "w-0.5 rounded-full transition-all",
                i === 0 || i === 5 || i === 10 
                  ? "h-6 sm:h-8 bg-white/60" 
                  : "h-3 sm:h-4 bg-white/30"
              )}
            />
          ))}
        </div>

        {/* Slider Thumb - Classic Regelschieber Handle */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 z-10"
          style={{ left: `calc(${thumbPosition}% - 16px)` }}
          animate={{ 
            left: `calc(${thumbPosition}% - 16px)`,
            scale: isDragging ? 1.1 : 1
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          {/* Thumb Container */}
          <div 
            className={cn(
              "w-8 sm:w-10 h-16 sm:h-20 bg-white rounded-lg shadow-xl border-2 transition-all",
              isDragging ? "border-amber-500 shadow-2xl" : "border-amber-600/80"
            )}
            style={{
              boxShadow: isDragging 
                ? '0 8px 30px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.8)' 
                : '0 4px 15px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.8)'
            }}
          >
            {/* Grip Lines */}
            <div className="h-full flex flex-col items-center justify-center gap-1">
              <div className="w-3 sm:w-4 h-0.5 bg-amber-600/40 rounded-full" />
              <div className="w-3 sm:w-4 h-0.5 bg-amber-600/40 rounded-full" />
              <div className="w-3 sm:w-4 h-0.5 bg-amber-600/40 rounded-full" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Labels */}
      <div className="flex justify-between text-xs sm:text-sm text-muted-foreground mt-3 sm:mt-4 px-1">
        <span>Mild</span>
        <span>Mittel</span>
        <span>Stark</span>
      </div>

      {/* Hidden native input for accessibility */}
      <input
        type="range"
        min={min}
        max={max}
        value={localValue}
        onChange={(e) => handleChange(parseInt(e.target.value))}
        className="sr-only"
        aria-label="Kaffee-Intensität"
      />

      {/* Coffee Cup Visualization */}
      <div className="flex justify-center mt-6 sm:mt-8">
        <div className="relative">
          {/* Cup */}
          <div className="w-20 h-16 sm:w-24 sm:h-20 bg-card border-4 border-border rounded-b-3xl relative overflow-hidden">
            {/* Coffee Level */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 rounded-b-2xl"
              style={{
                background: `linear-gradient(to top, #1A0F0A, ${
                  localValue <= 3 ? '#D4A574' : localValue <= 6 ? '#8B4513' : '#3D2314'
                })`
              }}
              animate={{ height: `${(localValue / max) * 100}%` }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            />
            
            {/* Steam */}
            {localValue >= 5 && (
              <div className="absolute -top-6 sm:-top-8 left-1/2 -translate-x-1/2 flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-0.5 sm:w-1 bg-muted-foreground/30 rounded-full"
                    animate={{
                      height: [6, 12, 6],
                      opacity: [0.3, 0.6, 0.3],
                      y: [0, -3, 0]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3
                    }}
                  />
                ))}
              </div>
            )}
          </div>
          
          {/* Handle */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full">
            <div className="w-3 h-8 sm:w-4 sm:h-10 border-4 border-border rounded-r-full bg-transparent" />
          </div>
        </div>
      </div>

      {/* Intensity Value Indicator */}
      <div className="text-center mt-4 sm:mt-6">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-primary/10 rounded-full">
          <span className="text-xs sm:text-sm text-muted-foreground">Intensität:</span>
          <span className="font-display text-lg sm:text-xl font-bold text-primary">{localValue}/10</span>
        </span>
      </div>
    </div>
  );
}
