import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../store/useGameStore';
import { calculateScore } from '../../utils/scoring';
import ColorSliders from './sliders/ColorSliders';
import GradientSliders from './sliders/GradientSliders';
import TypographySliders from './sliders/TypographySliders';
import OpacitySlider from './sliders/OpacitySlider';
import SpacingSlider from './sliders/SpacingSlider';

export default function PickPhase({ mode, target }) {
  const { submitGuess } = useGameStore();
  const [guess, setGuess] = useState(null);
  const [startTime] = useState(Date.now());

  const handleSubmit = () => {
    if (!guess) return;
    const timeTaken = Date.now() - startTime;
    const score = calculateScore(mode, target, guess);
    submitGuess(guess, score, timeTaken);
  };

  const renderSliders = () => {
    switch (mode) {
      case 'color': return <ColorSliders onChange={setGuess} />;
      case 'gradient': return <GradientSliders onChange={setGuess} />;
      case 'typography': return <TypographySliders onChange={setGuess} />;
      case 'opacity': return <OpacitySlider onChange={setGuess} />;
      case 'spacing': return <SpacingSlider onChange={setGuess} />;
      default: return <div>Sliders for {mode} not implemented yet.</div>;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center w-full"
    >
      <h2 className="text-xl font-medium mb-8 tracking-tight">recreate it</h2>
      
      {renderSliders()}

      <button 
        onClick={handleSubmit}
        className="w-full mt-10 py-4 bg-accent hover:bg-accent-glow border border-accent rounded-cards text-text-primary font-medium tracking-wide transition-all"
      >
        pick it
      </button>
    </motion.div>
  );
}
