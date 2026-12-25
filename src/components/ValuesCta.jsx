import React from 'react';

export default function ValuesCta({ onOpenInquiry }) {
  return (
    <section id="exp-values" className="exp-section">
      <div className="exp-container">
        <div className="exp-values-grid">
          <div className="exp-value-card">
            <span className="exp-card-tag">Vision</span>
            <h3>Front Runner in CDMO &amp; Exports</h3>
            <p>
              Winning long-term partner trust worldwide through dependable formulation manufacturing and responsive service.
            </p>
          </div>
          <div className="exp-value-card orb-value-red-top">
            <span className="exp-card-tag">Mission</span>
            <h3>Empathy Meets Cleanroom Tech</h3>
            <p>
              Understanding partner demand deeply and applying modern automated systems to deliver sustainable healthcare solutions.
            </p>
          </div>
          <div className="exp-value-card">
            <span className="exp-card-tag">Values &amp; Leadership</span>
            <h3>Integrity &amp; Transparency</h3>
            <p>
              Customer-centric processes led by experienced heads across Quality, Production, Finance, Marketing, and HR.
            </p>
          </div>
        </div>

        <div className="exp-cta-banner">
          <div className="orb-cta-copy">
            <span className="orb-cta-kicker">Changodar Campus · Ahmedabad</span>
            <h2 className="exp-display orb-cta-h2">Schedule your facility audit with QA &amp; BD leadership.</h2>
            <p className="orb-cta-desc">
              Direct access for dossiers, custom CDMO quotes, exhibit batches, and technical transfers.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="exp-seal-btn"
            aria-label="Book Changodar Facility Audit"
          >
            <svg className="exp-seal-ring" viewBox="0 0 160 160" aria-hidden="true">
              <defs>
                <path id="exp-seal-path" d="M 80,80 m -62,0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0" />
              </defs>
              <circle
                cx="80"
                cy="80"
                r="76"
                fill="none"
                stroke="rgba(254,254,254,0.28)"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
              <text
                fill="#FEFEFE"
                fontSize="11"
                fontWeight="600"
                letterSpacing="2.6"
                fontFamily="IBM Plex Sans, sans-serif"
              >
                <textPath href="#exp-seal-path">BOOK FACILITY AUDIT • WHO-GMP • </textPath>
              </text>
            </svg>
            <span className="exp-seal-core">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}

