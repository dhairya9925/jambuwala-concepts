import React, { useState } from 'react';
import { DOSAGE_FORMATS } from '../data/pharmaData.js';

export default function DosageExplorer({ onOpenCatalog, onOpenInquiry }) {
  const [activeKey, setActiveKey] = useState('tablets');
  const format = DOSAGE_FORMATS.find((f) => f.key === activeKey) || DOSAGE_FORMATS[0];

  return (
    <section id="exp-dosages" className="exp-dosage-wrap">
      <div className="exp-container">
        <div className="exp-section-head">
          <span className="exp-kicker">
            <span className="exp-kicker-line" />
            Dosage Delivery Systems
          </span>
          <h2 className="exp-h2">Tailored formats across 12+ therapeutic classes.</h2>
          <p className="exp-sub">
            Select a delivery format to compare line focus, QA depth, and packaging flexibility.
          </p>
        </div>

        <div className="exp-seg-bar" role="tablist" aria-label="Dosage delivery formats">
          {DOSAGE_FORMATS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={item.key === activeKey}
              className={`exp-seg-btn${item.key === activeKey ? ' is-active' : ''}`}
              onClick={() => setActiveKey(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="exp-dosage-grid">
          <div className="exp-dosage-card">
            <div>
              <span className="exp-card-tag">{format.kicker}</span>
              <h3 className="exp-display orb-dosage-title">{format.title}</h3>
              <p className="orb-dosage-desc">{format.desc}</p>
            </div>

            <div className="exp-bars">
              {format.bars.map((bar) => (
                <div key={bar.label} className="exp-bar-row">
                  <div className="exp-bar-head">
                    <span>{bar.label}</span>
                    <span className="exp-tabular">{bar.value}%</span>
                  </div>
                  <div className="exp-bar-track">
                    <div className="exp-bar-fill" style={{ width: `${bar.value}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="orb-dosage-actions">
              <button type="button" onClick={onOpenCatalog} className="exp-btn exp-btn-primary exp-btn-sm">
                Search Full Product Catalog →
              </button>
              <button type="button" onClick={onOpenInquiry} className="exp-btn exp-btn-ghost exp-btn-sm">
                Request Sample Dossier
              </button>
            </div>
          </div>

          <div className="exp-dosage-visual">
            <img src={format.image} alt={format.title} />
            <div className="exp-dosage-chip-bar">
              <div>
                <span className="orb-dosage-chip-label">Active Segment Focus</span>
                <strong className="orb-dosage-chip-val">{format.chip}</strong>
              </div>
              <button type="button" onClick={onOpenCatalog} className="exp-vid-ctrl exp-vid-ctrl-light">
                View All
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

