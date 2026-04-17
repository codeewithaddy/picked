import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function ScoreCard({ mode, rounds }) {
  const [copied, setCopied] = useState(false);

  const totalScore = useMemo(() => {
    return rounds.reduce((sum, r) => sum + (r.score || 0), 0);
  }, [rounds]);

  const maxScore = rounds.length * 50;

  const handleShare = () => {
    const emojis = {
      color: '🟪',
      gradient: '🌈',
      typography: '🔤',
      opacity: '🔲',
      spacing: '⬛'
    };
    const e = emojis[mode] || '🟪';
    
    let text = `picked · ${mode} · ${(totalScore).toFixed(1)}/${maxScore}\n`;
    
    rounds.forEach(r => {
      const score = r.score || 0;
      const filled = Math.round(score / 10);
      let line = '';
      for (let i = 0; i < 5; i++) {
        line += (i < filled) ? e : '🟫'; // Using brown/dim for empty as per spec
      }
      text += `${line} ${score.toFixed(1)}\n`;
    });
    text += 'picked.gg';

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center w-full"
    >
      <h2 className="text-xl font-medium mb-8 tracking-tight">final score</h2>
      
      <div className="text-6xl font-semibold tracking-tighter text-accent mb-2">
        {totalScore.toFixed(1)}
      </div>
      <div className="text-sm text-text-muted mb-12">
        out of {maxScore}
      </div>

      <div className="w-full flex flex-col gap-3 mb-12">
        {rounds.map((r, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between p-4 bg-bg-surface border border-border-dim rounded-cards"
          >
            <span className="text-sm text-text-secondary">Round {i + 1}</span>
            <span className="font-medium">{r.score?.toFixed(1)}</span>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-4 w-full">
        <Link 
          to="/"
          className="flex-1 py-4 flex items-center justify-center bg-bg-surface hover:bg-bg-elevated border border-border-med rounded-cards text-text-primary font-medium tracking-wide transition-colors"
        >
          home
        </Link>
        <button 
          onClick={handleShare}
          className="flex-1 py-4 bg-accent hover:bg-accent-glow border border-accent rounded-cards text-text-primary font-medium tracking-wide transition-all"
        >
          {copied ? 'copied!' : 'share score'}
        </button>
      </div>
    </motion.div>
  );
}
