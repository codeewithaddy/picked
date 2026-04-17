import { useState, useEffect } from 'react';
import { hsbToHex } from '../../../utils/converters';

export default function GradientSliders({ onChange }) {
  const [h1, setH1] = useState(180);
  const [s1, setS1] = useState(50);
  const [b1, setB1] = useState(50);

  const [h2, setH2] = useState(240);
  const [s2, setS2] = useState(50);
  const [b2, setB2] = useState(50);

  const [angle, setAngle] = useState(90);

  useEffect(() => {
    onChange({
      colorA: { h: h1, s: s1, b: b1 },
      colorB: { h: h2, s: s2, b: b2 },
      angle
    });
  }, [h1, s1, b1, h2, s2, b2, angle, onChange]);

  const hex1 = hsbToHex(h1, s1, b1);
  const hex2 = hsbToHex(h2, s2, b2);

  return (
    <div className="w-full flex flex-col items-center gap-8">
      {/* Live Preview */}
      <div 
        className="w-full h-32 rounded-cards shadow-xl border border-border-dim transition-colors duration-75"
        style={{ background: `linear-gradient(${angle}deg, ${hex1}, ${hex2})` }}
      />
      
      {/* Sliders */}
      <div className="w-full grid grid-cols-2 gap-x-8 gap-y-4">
        {/* Color A */}
        <div className="flex flex-col gap-3">
          <span className="text-sm font-medium text-text-primary mb-1 border-b border-border-dim pb-1">Color A</span>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs font-medium text-text-secondary"><span>Hue</span><span>{h1}°</span></div>
            <input type="range" min="0" max="360" value={h1} onChange={e => setH1(Number(e.target.value))} className="w-full accent-accent" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs font-medium text-text-secondary"><span>Sat</span><span>{s1}%</span></div>
            <input type="range" min="0" max="100" value={s1} onChange={e => setS1(Number(e.target.value))} className="w-full accent-accent" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs font-medium text-text-secondary"><span>Bri</span><span>{b1}%</span></div>
            <input type="range" min="0" max="100" value={b1} onChange={e => setB1(Number(e.target.value))} className="w-full accent-accent" />
          </div>
        </div>

        {/* Color B */}
        <div className="flex flex-col gap-3">
          <span className="text-sm font-medium text-text-primary mb-1 border-b border-border-dim pb-1">Color B</span>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs font-medium text-text-secondary"><span>Hue</span><span>{h2}°</span></div>
            <input type="range" min="0" max="360" value={h2} onChange={e => setH2(Number(e.target.value))} className="w-full accent-accent" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs font-medium text-text-secondary"><span>Sat</span><span>{s2}%</span></div>
            <input type="range" min="0" max="100" value={s2} onChange={e => setS2(Number(e.target.value))} className="w-full accent-accent" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs font-medium text-text-secondary"><span>Bri</span><span>{b2}%</span></div>
            <input type="range" min="0" max="100" value={b2} onChange={e => setB2(Number(e.target.value))} className="w-full accent-accent" />
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col gap-2 mt-2">
        <div className="flex justify-between text-xs font-medium text-text-secondary">
          <span>Angle</span>
          <span>{angle}°</span>
        </div>
        <input 
          type="range" min="0" max="360" value={angle} onChange={e => setAngle(Number(e.target.value))}
          className="w-full accent-accent"
        />
      </div>
    </div>
  );
}
