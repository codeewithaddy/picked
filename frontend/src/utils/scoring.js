export const scoreColor = (target, guess) => {
  // target and guess are { h, s, b } (h: 0-360, s: 0-100, b: 0-100)
  const deltaH = Math.min(Math.abs(target.h - guess.h), 360 - Math.abs(target.h - guess.h)) / 360;
  const deltaS = Math.abs(target.s - guess.s) / 100;
  const deltaB = Math.abs(target.b - guess.b) / 100;
  
  let score = 50 * (1 - 0.4 * deltaH - 0.3 * deltaS - 0.3 * deltaB);
  return Math.max(0, Math.round(score * 10) / 10);
};

export const scoreGradient = (target, guess) => {
  const scoreA = scoreColor(target.colorA, guess.colorA) / 2; // max 25
  const scoreB = scoreColor(target.colorB, guess.colorB) / 2; // max 25
  const deltaAngle = Math.min(Math.abs(target.angle - guess.angle), 360 - Math.abs(target.angle - guess.angle)) / 360;
  const bonus = 10 * (1 - deltaAngle); // Up to 10 points bonus
  let total = scoreA + scoreB + bonus;
  // Cap at 50 to keep consistent with max 50 points per round
  return Math.max(0, Math.min(50, Math.round(total * 10) / 10));
};

export const scoreTypography = (target, guess) => {
  const deltaWeight = Math.abs(target.weight - guess.weight) / 800; // 100 to 900
  const deltaSize = Math.abs(target.size - guess.size) / 60; // 12 to 72
  const score = 50 * (1 - 0.5 * deltaWeight - 0.5 * deltaSize);
  return Math.max(0, Math.round(score * 10) / 10);
};

export const scoreOpacity = (target, guess) => {
  const delta = Math.abs(target.opacity - guess.opacity);
  const score = 50 * (1 - delta);
  return Math.max(0, Math.round(score * 10) / 10);
};

export const scoreSpacing = (target, guess) => {
  const delta = Math.abs(target.gap - guess.gap) / 196; // 4 to 200
  const score = 50 * (1 - delta);
  return Math.max(0, Math.round(score * 10) / 10);
};

export const calculateScore = (mode, target, guess) => {
  switch (mode) {
    case 'color': return scoreColor(target, guess);
    case 'gradient': return scoreGradient(target, guess);
    case 'typography': return scoreTypography(target, guess);
    case 'opacity': return scoreOpacity(target, guess);
    case 'spacing': return scoreSpacing(target, guess);
    default: return 0;
  }
};
