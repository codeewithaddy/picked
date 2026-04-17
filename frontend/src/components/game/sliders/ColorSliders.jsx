import { useState, useEffect } from 'react';
import { hsbToHex } from '../../../utils/converters';

export default function ColorSliders({ onChange }) {
  const [h, setH] = useState(180);
  const [s, setS] = useState(50);
  const [b, setB] = useState(50);

  useEffect(() => {
    onChange({ h, s, b });
  }, [h, s, b, onChange]);

  const hex = hsbToHex(h, s, b);

  return (
    <div className="w-full flex flex-col items-center gap-8">
      {/* Live Preview */}
      <div 
        className="w-40 h-40 rounded-cards shadow-xl border border-border-dim transition-colors duration-75"
        style={{ backgroundColor: hex }}
      />
      
      {/* Sliders */}
      <div className="w-full flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-medium text-text-secondary">
            <span>Hue</span>
            <span>{h}°</span>
          </div>
          <input 
            type="range" min="0" max="360" value={h} onChange={e => setH(Number(e.target.value))}
            className="w-full accent-accent"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-medium text-text-secondary">
            <span>Saturation</span>
            <span>{s}%</span>
          </div>
          <input 
            type="range" min="0" max="100" value={s} onChange={e => setS(Number(e.target.value))}
            className="w-full accent-accent"
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-medium text-text-secondary">
            <span>Brightness</span>
            <span>{b}%</span>
          </div>
          <input 
            type="range" min="0" max="100" value={b} onChange={e => setB(Number(e.target.value))}
            className="w-full accent-accent"
          />
        </div>
      </div>
    </div>
  );
}
