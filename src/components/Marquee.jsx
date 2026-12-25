import React from 'react';
import { MARQUEE_ITEMS } from '../data/pharmaData.js';

export default function Marquee() {
  return (
    <div className="exp-marquee-band" aria-label="Certifications and capabilities">
      <div className="exp-marquee-track">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <span key={`${item}-${idx}`} className="exp-marquee-item">
            <span className="exp-marquee-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

