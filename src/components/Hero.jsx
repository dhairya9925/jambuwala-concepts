import React, { useEffect, useState } from 'react';
import { ORBIT_NODES } from '../data/pharmaData.js';
import VideoStage from './VideoStage.jsx';

export default function Hero({ onOpenInquiry, onOpenCatalog, onOpenVideo, videoRef }) {
  const [orbitIdx, setOrbitIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userPicked, setUserPicked] = useState(false);
  const [pulse, setPulse] = useState(false);
  const [campusCount, setCampusCount] = useState(0);
  const [cleanroomCount, setCleanroomCount] = useState(0);

  // Subtle KPI count-up on mount
  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let rafId;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCampusCount(Math.round(72000 * eased));
      setCleanroomCount(Math.round(45000 * eased));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Gentle auto-cycle on hero orbital readout until user interacts
  useEffect(() => {
    if (hovered || userPicked) return undefined;
    const id = setInterval(() => {
      setOrbitIdx((prev) => (prev + 1) % ORBIT_NODES.length);
    }, 4200);
    return () => clearInterval(id);
  }, [hovered, userPicked]);

  const handleSelectNode = (idx) => {
    setOrbitIdx(idx);
    setUserPicked(true);
    setPulse(true);
    setTimeout(() => setPulse(false), 140);
  };

  const activeNode = ORBIT_NODES[orbitIdx];

  return (
    <section id="exp-top" className="exp-hero">
      <div className="exp-hero-grid-bg" aria-hidden="true" />

      <div className="exp-container">
        <div className="exp-hero-top">
          <div>
            <div className="exp-status-pill">
              <span className="exp-live-dot" />
              <span>WHO-GMP Certified · GLP Laboratory · Changodar, Gujarat</span>
            </div>

            <h1 className="exp-hero-h1">
              Precision pharma manufacturing, built to move faster.
            </h1>

            <p className="exp-hero-lead">
              Automated oral solid dosage suites, documented SOP discipline, and global export agility inside our <strong>72,000 sq. ft.</strong> campus near Ahmedabad — engineered to scale seamlessly toward EU-GMP and USFDA standards.
            </p>

            <div className="exp-hero-ctas">
              <button type="button" onClick={onOpenInquiry} className="exp-btn exp-btn-primary">
                Request CDMO Proposal →
              </button>
              <button type="button" onClick={onOpenCatalog} className="exp-btn exp-btn-navy">
                Browse 12+ Therapeutic Classes
              </button>
            </div>

            <div className="exp-hero-meta">
              <div className="exp-meta-item">
                <strong>{campusCount.toLocaleString()}+</strong>
                <span>Sq. ft. campus footprint</span>
              </div>
              <div className="exp-meta-item">
                <strong>{cleanroomCount.toLocaleString()}+</strong>
                <span>Sq. ft. cleanroom suites</span>
              </div>
              <div className="exp-meta-item">
                <strong>WHO-GMP</strong>
                <span>GLP analytical wing</span>
              </div>
            </div>
          </div>

          <div>
            <div
              className={`exp-orbit-wrap${hovered ? ' is-paused' : ''}`}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <div className="exp-orbit-glow" aria-hidden="true" />

              <svg className="exp-orbit-svg" viewBox="0 0 400 400" fill="none" aria-hidden="true">
                <g className="exp-ring-outer">
                  <circle cx="200" cy="200" r="184" stroke="#063C85" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 10" />
                  <circle cx="200" cy="16" r="5" fill="#D1262A" />
                  <circle cx="384" cy="200" r="4" fill="#063C85" />
                  <circle cx="200" cy="384" r="3.5" fill="#063C85" fillOpacity="0.45" />
                  <circle cx="16" cy="200" r="4.5" fill="#D1262A" fillOpacity="0.7" />
                </g>

                <g className="exp-ring-mid">
                  <circle cx="200" cy="200" r="154" stroke="#063C85" strokeOpacity="0.14" strokeWidth="1.25" />
                  <path d="M 200 46 A 154 154 0 0 1 344 146" stroke="#D1262A" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 200 354 A 154 154 0 0 1 58 258" stroke="#063C85" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="344" cy="146" r="4.5" fill="#D1262A" />
                </g>

                <g className="exp-ring-inner">
                  <circle cx="200" cy="200" r="126" stroke="#D1262A" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="10 8" />
                  <circle cx="200" cy="74" r="3.5" fill="#063C85" />
                  <circle cx="200" cy="326" r="3.5" fill="#D1262A" />
                </g>
              </svg>

              <div
                className="exp-orbit-core"
                style={{ transform: pulse ? 'scale(0.95)' : 'scale(1)' }}
              >
                <span className="exp-core-tag">{activeNode.tag}</span>
                <div className="exp-core-value">{activeNode.value}</div>
                <div className="exp-core-label">{activeNode.label}</div>
                <p className="exp-core-sub">{activeNode.sub}</p>
                <div className="exp-core-dots" aria-label="Select orbital metric">
                  {ORBIT_NODES.map((node, i) => (
                    <button
                      key={node.tag}
                      type="button"
                      className={i === orbitIdx ? 'is-active' : ''}
                      onClick={() => handleSelectNode(i)}
                      aria-label={`Show ${node.label}`}
                    />
                  ))}
                </div>
              </div>

              {ORBIT_NODES.map((node, i) => (
                <button
                  key={node.tag}
                  type="button"
                  className={`exp-orbit-node exp-node-${i}${i === orbitIdx ? ' is-active' : ''}`}
                  onClick={() => handleSelectNode(i)}
                >
                  <span className="dot" /> {node.short}
                </button>
              ))}
            </div>
            <p className="exp-orbit-hint">Hover to pause rotation · click any station to inspect</p>
          </div>
        </div>

        <VideoStage videoRef={videoRef} onOpenVideo={onOpenVideo} />
      </div>
    </section>
  );
}

