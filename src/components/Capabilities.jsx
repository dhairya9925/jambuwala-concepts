import React from 'react';

function TiltCard({ className = '', children }) {
  const onMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion && window.innerWidth >= 1024) {
      const rx = (0.5 - py) * 5;
      const ry = (px - 0.5) * 6;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
    }
  };

  const onLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <article className={`exp-tilt-card ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </article>
  );
}

export default function Capabilities({ onOpenInquiry, onOpenCatalog, onOpenVideo }) {
  return (
    <section id="exp-capabilities" className="exp-section">
      <div className="exp-container">
        <div className="exp-section-head">
          <span className="exp-kicker">
            <span className="exp-kicker-line" />
            Integrated Infrastructure
          </span>
          <h2 className="exp-h2">Move your cursor across the floor — every discipline under one roof.</h2>
          <p className="exp-sub">
            Built for dependable volume, tight batch-to-batch repeatability, and competitive landed cost for domestic and export partners.
          </p>
        </div>

        <div className="exp-bento-grid">
          <TiltCard className="exp-span-7">
            <div className="exp-card-media">
              <img src="./assets/images/design5-clinical-qc.jpg" alt="WHO-GMP Tablet and Capsule Production Suites" />
            </div>
            <div className="exp-card-body">
              <div>
                <span className="exp-card-tag">Manufacturing</span>
                <h3>Lean Oral Solid Dosage Suites</h3>
                <p>
                  Automated granulation, high-speed rotary compression, film coating, and capsule filling inside climate-controlled WHO-GMP cleanrooms engineered for shorter lead times.
                </p>
              </div>
              <button type="button" onClick={onOpenInquiry} className="exp-card-link">
                Explore plant specifications →
              </button>
            </div>
          </TiltCard>

          <TiltCard className="exp-card-dark exp-span-5">
            <div className="exp-card-body">
              <div>
                <span className="exp-card-tag orb-live-badge">Live Footprint</span>
                <h3>Built to scale globally without moving plants.</h3>
                <p>
                  Designed with unidirectional material flow, dedicated quality control separation, and documentation ready for strict international audits.
                </p>
                <div className="exp-stat-strip">
                  <div className="exp-stat-chip">
                    <strong>72K+</strong>
                    <span>Campus sq. ft.</span>
                  </div>
                  <div className="exp-stat-chip">
                    <strong>45K+</strong>
                    <span>Cleanroom sq. ft.</span>
                  </div>
                  <div className="exp-stat-chip">
                    <strong>12+</strong>
                    <span>Therapeutic classes</span>
                  </div>
                  <div className="exp-stat-chip">
                    <strong>100%</strong>
                    <span>SOP documented</span>
                  </div>
                </div>
              </div>
              <button type="button" onClick={onOpenVideo} className="exp-btn exp-btn-primary exp-btn-sm orb-fit-btn">
                ▶ Watch Facility Tour
              </button>
            </div>
          </TiltCard>

          <TiltCard className="exp-span-4">
            <div className="exp-card-media">
              <img src="./assets/images/design5-diagnostic-lab.jpg" alt="GLP Analytical Laboratory" />
            </div>
            <div className="exp-card-body">
              <div>
                <span className="exp-card-tag">Laboratory</span>
                <h3>GLP QA/QC &amp; Stability</h3>
                <p>
                  Input API assay, in-process checks, dissolution profiling, and release sign-off backed by documented GLP controls.
                </p>
              </div>
              <button type="button" onClick={onOpenInquiry} className="exp-card-link">
                Request QMS overview →
              </button>
            </div>
          </TiltCard>

          <TiltCard className="exp-span-4">
            <div className="exp-card-media">
              <img src="./assets/images/formulation-rd.jpg" alt="Formulation Development Team" />
            </div>
            <div className="exp-card-body">
              <div>
                <span className="exp-card-tag">Development</span>
                <h3>Formulation R&amp;D &amp; Transfer</h3>
                <p>
                  Conventional and sustained-release development, exhibit runs, and frictionless tech-transfer from pilot to commercial batch.
                </p>
              </div>
              <button type="button" onClick={onOpenInquiry} className="exp-card-link">
                Start tech transfer →
              </button>
            </div>
          </TiltCard>

          <TiltCard className="exp-span-4">
            <div className="exp-card-media">
              <img src="./assets/images/export-packaging.jpg" alt="Blister and Export Packaging" />
            </div>
            <div className="exp-card-body">
              <div>
                <span className="exp-card-tag">Packaging &amp; Exports</span>
                <h3>Multi-Market Export Lines</h3>
                <p>
                  Alu-Alu, PVC/PVDC blisters, strips, and multilingual cartons built for institutional tenders and international markets.
                </p>
              </div>
              <button type="button" onClick={onOpenCatalog} className="exp-card-link orb-link-red">
                Open product catalog →
              </button>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

