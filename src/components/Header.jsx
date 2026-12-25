import React, { useEffect, useState } from 'react';

export default function Header({ onOpenCatalog, onOpenInquiry, onOpenVideo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="exp-header">
      <div className="exp-container exp-header-inner">
        <a href="#exp-top" className="exp-brand">
          <div className="exp-mark">
            JP
            <span className="exp-mark-dot" />
          </div>
          <div>
            <span className="exp-display orb-brand-name">JAMBUWALA</span>
            <span className="orb-brand-sub">CDMO &amp; Life Sciences</span>
          </div>
        </a>

        <nav className="exp-nav" aria-label="Primary navigation">
          <a href="#exp-capabilities">Capabilities</a>
          <a href="#exp-wheel">Lifecycle Dial</a>
          <a href="#exp-dosages">Dosages</a>
          <a href="#exp-values">Ethos</a>
          <button type="button" onClick={onOpenCatalog}>
            Product Catalog
          </button>
        </nav>

        <div className="exp-header-actions">
          <button
            type="button"
            onClick={onOpenVideo}
            className="exp-btn exp-btn-ghost exp-btn-sm orb-inline-btn"
          >
            ▶ Plant Film
          </button>
          <button
            type="button"
            onClick={onOpenInquiry}
            className="exp-btn exp-btn-primary exp-btn-sm"
          >
            Partner With Us
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="exp-burger"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <div className="exp-progress-rail" aria-hidden="true">
        <div className="exp-progress-bar" style={{ width: `${progress.toFixed(1)}%` }} />
      </div>

      {menuOpen && (
        <div className="exp-mobile-menu">
          <a href="#exp-capabilities" onClick={closeMenu}>Capabilities</a>
          <a href="#exp-wheel" onClick={closeMenu}>Lifecycle Dial</a>
          <a href="#exp-dosages" onClick={closeMenu}>Dosages</a>
          <a href="#exp-values" onClick={closeMenu}>Ethos</a>
          <button
            type="button"
            className="orb-mobile-cta"
            onClick={() => {
              closeMenu();
              onOpenCatalog();
            }}
          >
            Open Product Catalog →
          </button>
        </div>
      )}
    </header>
  );
}

