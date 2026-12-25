import React, { useEffect, useState } from 'react';
import { WHEEL_STAGES } from '../data/pharmaData.js';

export default function LifecycleWheel() {
  const [stageIdx, setStageIdx] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);

  useEffect(() => {
    if (!autoRotate) return undefined;
    const id = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % WHEEL_STAGES.length);
    }, 3800);
    return () => clearInterval(id);
  }, [autoRotate]);

  const stage = WHEEL_STAGES[stageIdx];
  const angle = stageIdx * 72;

  const step = (delta) => {
    setStageIdx((prev) => (prev + delta + WHEEL_STAGES.length) % WHEEL_STAGES.length);
  };

  return (
    <section id="exp-wheel" className="exp-wheel-section">
      <div className="exp-container">
        <div className="exp-section-head orb-wheel-head">
          <span className="exp-kicker orb-wheel-kicker">
            <span className="exp-kicker-line" />
            Interactive CDMO Wheel
          </span>
          <h2 className="exp-h2 orb-wheel-h2">Spin through the full product lifecycle.</h2>
          <p className="exp-sub orb-wheel-sub">
            Click any numbered node around the dial to rotate the precision indicator and inspect how each stage connects into one accountable workflow.
          </p>
        </div>

        <div className="exp-wheel-grid">
          <div>
            <div className="exp-wheel-stage">
              <svg className="exp-wheel-svg" viewBox="0 0 400 400" fill="none" aria-hidden="true">
                <circle cx="200" cy="200" r="168" stroke="rgba(254,254,254,0.16)" strokeWidth="1.5" />
                <g className="exp-wheel-ambient">
                  <circle cx="200" cy="200" r="188" stroke="rgba(254,254,254,0.14)" strokeWidth="1" strokeDasharray="3 9" />
                </g>
                <g className="exp-wheel-rotor" style={{ transform: `rotate(${angle}deg)` }}>
                  <path d="M 142 42 A 168 168 0 0 1 258 42" stroke="#D1262A" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="200" cy="32" r="5" fill="#FEFEFE" />
                </g>
              </svg>

              <div className="exp-wheel-center">
                <img src={stage.image} alt={stage.title} />
                <div className="exp-wheel-center-badge">{stage.short}</div>
              </div>

              {WHEEL_STAGES.map((item, i) => (
                <button
                  key={item.num}
                  type="button"
                  className={`exp-wheel-btn${i === stageIdx ? ' is-active' : ''}`}
                  style={item.pos}
                  onClick={() => setStageIdx(i)}
                  aria-label={`Stage ${i + 1}: ${item.pill}`}
                >
                  {item.num}
                </button>
              ))}
            </div>
          </div>

          <div className="exp-wheel-panel">
            <div className="exp-wheel-step-pills">
              {WHEEL_STAGES.map((item, i) => (
                <button
                  key={item.num}
                  type="button"
                  className={`exp-wheel-pill${i === stageIdx ? ' is-active' : ''}`}
                  onClick={() => setStageIdx(i)}
                >
                  {item.pill}
                </button>
              ))}
            </div>

            <div>
              <span className="orb-wheel-stage-meta">{stage.meta}</span>
              <h3 className="exp-display orb-wheel-title">{stage.title}</h3>
              <p className="orb-wheel-desc">{stage.desc}</p>
            </div>

            <ul className="exp-wheel-bullets">
              {stage.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <div className="exp-wheel-nav">
              <div className="orb-wheel-nav-group">
                <button type="button" className="exp-circle-nav" onClick={() => step(-1)} aria-label="Previous stage">
                  ←
                </button>
                <button type="button" className="exp-circle-nav" onClick={() => step(1)} aria-label="Next stage">
                  →
                </button>
                <span className="exp-tabular orb-wheel-deg">Dial angle: {angle}°</span>
              </div>
              <button
                type="button"
                className={`exp-wheel-pill${autoRotate ? ' is-active' : ''}`}
                onClick={() => setAutoRotate((prev) => !prev)}
              >
                Auto-rotate: {autoRotate ? 'On' : 'Off'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

