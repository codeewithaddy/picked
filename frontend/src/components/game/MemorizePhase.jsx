import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../store/useGameStore';
import { hsbToHex } from '../../utils/converters';

export default function MemorizePhase({ mode, target, duration }) {
  const { setPhase } = useGameStore();
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, duration - elapsed);
      setTimeLeft(remaining);
      
      if (remaining === 0) {
        clearInterval(interval);
        setTimeout(() => setPhase('picking'), 400); // Wait for blur animation
      }
    }, 16);

    return () => clearInterval(interval);
  }, [duration, setPhase]);

  const isEnding = timeLeft <= 0;

  const renderTarget = () => {
    if (mode === 'color') {
      const hex = hsbToHex(target.h, target.s, target.b);
      return (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={isEnding ? { filter: 'blur(8px)', opacity: 0, scale: 0.98 } : { scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: isEnding ? 0.4 : 0.6, ease: "easeOut" }}
          className="w-48 h-48 rounded-cards shadow-2xl mx-auto border border-border-dim"
          style={{ backgroundColor: hex }}
        />
      );
    } else if (mode === 'gradient') {
      const hex1 = hsbToHex(target.colorA.h, target.colorA.s, target.colorA.b);
      const hex2 = hsbToHex(target.colorB.h, target.colorB.s, target.colorB.b);
      return (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={isEnding ? { filter: 'blur(8px)', opacity: 0, scale: 0.98 } : { scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: isEnding ? 0.4 : 0.6, ease: "easeOut" }}
          className="w-full max-w-[320px] h-32 rounded-cards shadow-2xl mx-auto border border-border-dim"
          style={{ background: `linear-gradient(${target.angle}deg, ${hex1}, ${hex2})` }}
        />
      );
    } else if (mode === 'typography') {
      return (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={isEnding ? { filter: 'blur(8px)', opacity: 0, scale: 0.98 } : { scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: isEnding ? 0.4 : 0.6, ease: "easeOut" }}
          className="w-full max-w-[320px] h-40 flex items-center justify-center rounded-cards shadow-2xl mx-auto border border-border-dim bg-bg-surface overflow-hidden"
        >
          <span style={{ fontWeight: target.weight, fontSize: `${target.size}px` }} className="text-text-primary">
            picked
          </span>
        </motion.div>
      );
    } else if (mode === 'opacity') {
      return (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={isEnding ? { filter: 'blur(8px)', opacity: 0, scale: 0.98 } : { scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: isEnding ? 0.4 : 0.6, ease: "easeOut" }}
          className="relative w-48 h-48 rounded-cards shadow-2xl mx-auto border border-border-dim overflow-hidden flex items-center justify-center bg-bg-surface"
        >
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #333 25%, transparent 25%, transparent 75%, #333 75%, #333), repeating-linear-gradient(45deg, #333 25%, transparent 25%, transparent 75%, #333 75%, #333)', backgroundPosition: '0 0, 10px 10px', backgroundSize: '20px 20px' }} />
          <div className="w-24 h-24 rounded-md bg-accent relative z-10" style={{ opacity: target.opacity }} />
        </motion.div>
      );
    } else if (mode === 'spacing') {
      return (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={isEnding ? { filter: 'blur(8px)', opacity: 0, scale: 0.98 } : { scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: isEnding ? 0.4 : 0.6, ease: "easeOut" }}
          className="w-full max-w-[400px] h-40 flex items-center justify-center rounded-cards shadow-2xl mx-auto border border-border-dim bg-bg-surface overflow-hidden"
        >
          <div className="flex items-center" style={{ gap: `${target.gap}px` }}>
            <div className="w-6 h-6 rounded-full bg-accent" />
            <div className="w-6 h-6 rounded-full bg-accent" />
          </div>
        </motion.div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-xl font-medium mb-12 tracking-tight">memorize</h2>
      
      <div className="h-64 flex items-center justify-center w-full">
        {renderTarget()}
      </div>

      <div className="w-full h-1 bg-border-dim mt-12 rounded-full overflow-hidden">
        <div 
          className="h-full bg-accent"
          style={{ width: `${(timeLeft / duration) * 100}%` }}
        />
      </div>
    </div>
  );
}
