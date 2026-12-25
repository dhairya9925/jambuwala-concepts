import React, { useState } from 'react';

export default function InquiryModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <div
      className="orb-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Partner Inquiry"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setSubmitted(false);
          onClose();
        }
      }}
    >
      <div className="orb-modal-panel orb-modal-max-xl">
        <div className="orb-modal-header">
          <div>
            <span className="orb-modal-eyebrow">CDMO &amp; Audits</span>
            <h3 className="orb-modal-title">Partner With Jambuwala</h3>
          </div>
          <button
            type="button"
            className="orb-modal-close"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            aria-label="Close Inquiry"
          >
            ✕
          </button>
        </div>

        <form className="orb-form" onSubmit={handleSubmit}>
          <div className="orb-form-grid">
            <div>
              <label className="orb-label" htmlFor="inq-name">Full Name</label>
              <input id="inq-name" className="orb-input" type="text" required placeholder="Your name" />
            </div>
            <div>
              <label className="orb-label" htmlFor="inq-company">Company</label>
              <input id="inq-company" className="orb-input" type="text" required placeholder="Organization" />
            </div>
          </div>

          <div className="orb-form-grid">
            <div>
              <label className="orb-label" htmlFor="inq-email">Work Email</label>
              <input id="inq-email" className="orb-input" type="email" required placeholder="name@company.com" />
            </div>
            <div>
              <label className="orb-label" htmlFor="inq-type">Inquiry Type</label>
              <select id="inq-type" className="orb-input">
                <option>Contract Manufacturing (CDMO)</option>
                <option>WHO-GMP Plant Audit</option>
                <option>Export Formulation Partnership</option>
                <option>Product Dossier / Samples</option>
              </select>
            </div>
          </div>

          <div>
            <label className="orb-label" htmlFor="inq-msg">Message / Target Molecules</label>
            <textarea
              id="inq-msg"
              className="orb-input"
              rows="3"
              placeholder="Share dosage forms, expected batch volume, or preferred audit dates..."
            />
          </div>

          {submitted && (
            <div className="orb-feedback">
              Thank you! Your inquiry has been recorded for Jambuwala Pharmaceuticals BD &amp; QA Desk (pharma@jambuwalapharma.com).
            </div>
          )}

          <div className="orb-form-submit-row">
            <button
              type="button"
              className="exp-btn exp-btn-ghost exp-btn-sm"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
            >
              Close
            </button>
            <button type="submit" className="exp-btn exp-btn-primary exp-btn-sm">
              Submit Inquiry →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

