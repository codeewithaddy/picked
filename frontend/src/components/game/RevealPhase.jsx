import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { hsbToHex } from '../../utils/converters';

export default function RevealPhase({ target, guess, score, onNext }) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    // Animate score from 0 to actual score over 600ms
    const duration = 600;
    const startTime = Date.now();
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      if (elapsed >= duration) {
        setDisplayScore(score);
        clearInterval(interval);
      } else {
        const progress = elapsed / duration;
        // easeOutExpo
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setDisplayScore(score * easeProgress);
      }
    }, 16);

    return () => clearInterval(interval);
  }, [score]);

  const renderPreview = (item) => {
    if (!item) return null;
    
    // Auto-detect mode based on object properties
    if ('h' in item && 's' in item && 'b' in item) {
      // Color
      return <div className="w-32 h-32 rounded-cards shadow-xl border border-border-dim" style={{ backgroundColor: hsbToHex(item.h, item.s, item.b) }} />;
    } else if ('colorA' in item) {
      // Gradient
      const hex1 = hsbToHex(item.colorA.h, item.colorA.s, item.colorA.b);
      const hex2 = hsbToHex(item.colorB.h, item.colorB.s, item.colorB.b);
      return <div className="w-32 h-24 rounded-cards shadow-xl border border-border-dim" style={{ background: `linear-gradient(${item.angle}deg, ${hex1}, ${hex2})` }} />;
    } else if ('weight' in item) {
      // Typography
      return (
        <div className="w-32 h-32 flex items-center justify-center rounded-cards shadow-xl border border-border-dim bg-bg-surface overflow-hidden">
          <span style={{ fontWeight: item.weight, fontSize: `${item.size * 0.8}px` }} className="text-text-primary">picked</span>
        </div>
      );
    } else if ('opacity' in item) {
      // Opacity
      return (
        <div className="relative w-32 h-32 rounded-cards shadow-xl border border-border-dim overflow-hidden flex items-center justify-center bg-bg-surface">
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #333 25%, transparent 25%, transparent 75%, #333 75%, #333), repeating-linear-gradient(45deg, #333 25%, transparent 25%, transparent 75%, #333 75%, #333)', backgroundPosition: '0 0, 10px 10px', backgroundSize: '20px 20px' }} />
          <div className="w-16 h-16 rounded-md bg-accent relative z-10" style={{ opacity: item.opacity }} />
        </div>
      );
    } else if ('gap' in item) {
      // Spacing
      // Scale gap down to fit in 128px width if it's large, but visual relative gap works.
      const scaledGap = Math.min(item.gap, 80); 
      return (
        <div className="w-32 h-32 flex items-center justify-center rounded-cards shadow-xl border border-border-dim bg-bg-surface overflow-hidden">
          <div className="flex items-center" style={{ gap: `${scaledGap}px` }}>
            <div className="w-3 h-3 rounded-full bg-accent" />
            <div className="w-3 h-3 rounded-full bg-accent" />
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center w-full"
    >
      <h2 className="text-xl font-medium mb-12 tracking-tight">results</h2>
      
      <div className="flex w-full items-center justify-center gap-8 mb-12">
        <div className="flex flex-col items-center gap-3">
          {renderPreview(target)}
          <span className="text-sm font-medium text-text-secondary">Original</span>
        </div>
        
        <div className="flex flex-col items-center gap-3">
          {renderPreview(guess)}
          <span className="text-sm font-medium text-text-secondary">Your Pick</span>
        </div>
      </div>

      <div className="flex flex-col items-center mb-12">
        <span className="text-sm text-text-muted mb-2">Score</span>
        <motion.div 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="text-6xl font-semibold tracking-tighter text-accent"
        >
          {displayScore.toFixed(1)}
        </motion.div>
      </div>

      <button 
        onClick={onNext}
        className="w-full py-4 bg-bg-surface hover:bg-bg-elevated border border-border-med rounded-cards text-text-primary font-medium tracking-wide transition-colors"
      >
        next round &rarr;
      </button>
    </motion.div>
  );
}
