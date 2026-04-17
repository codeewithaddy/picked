const seedrandom = require('seedrandom');

const generateTargets = (mode, variant, count = 5) => {
  let rng;
  if (variant === 'daily') {
    const dateStr = new Date().toISOString().split('T')[0];
    rng = seedrandom(`picked-${mode}-${dateStr}`);
  } else {
    rng = Math.random;
  }

  const targets = [];
  for (let i = 0; i < count; i++) {
    if (mode === 'color') {
      targets.push({
        h: Math.floor(rng() * 360),
        s: Math.floor(rng() * 60) + 40, // 40-100
        b: Math.floor(rng() * 60) + 40, // 40-100
      });
    } else if (mode === 'gradient') {
      targets.push({
        colorA: { h: Math.floor(rng() * 360), s: Math.floor(rng() * 60) + 40, b: Math.floor(rng() * 60) + 40 },
        colorB: { h: Math.floor(rng() * 360), s: Math.floor(rng() * 60) + 40, b: Math.floor(rng() * 60) + 40 },
        angle: Math.floor(rng() * 360)
      });
    } else if (mode === 'typography') {
      targets.push({
        weight: (Math.floor(rng() * 9) + 1) * 100, // 100 to 900
        size: Math.floor(rng() * 61) + 12 // 12 to 72
      });
    } else if (mode === 'opacity') {
      targets.push({
        opacity: Math.round((rng() * 0.9 + 0.1) * 100) / 100 // 0.1 to 1.0
      });
    } else if (mode === 'spacing') {
      targets.push({
        gap: Math.floor(rng() * 197) + 4 // 4 to 200
      });
    }
  }
  return targets;
};

module.exports = { generateTargets };
