import React, { useEffect, useRef } from 'react';

export default function VideoModal({ open, onClose }) {
  const modalVideoRef = useRef(null);

  useEffect(() => {
    const vid = modalVideoRef.current;
    if (!open || !vid) return undefined;
    vid.currentTime = 0;
    vid.muted = false;
    const p = vid.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        vid.muted = true;
        vid.play().catch(() => {});
      });
    }
    return () => {
      vid.pause();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="orb-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Corporate Facility Film"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="orb-modal-panel orb-modal-max-4xl orb-video-modal-panel">
        <div className="orb-modal-header">
          <div>
            <span className="orb-modal-eyebrow">Corporate Film</span>
            <h3 className="orb-modal-title">Jambuwala Pharmaceuticals · WHO-GMP &amp; GLP Facility Tour</h3>
          </div>
          <button type="button" className="orb-modal-close" onClick={onClose} aria-label="Close Video">
            ✕
          </button>
        </div>

        <div className="orb-video-box">
          <video
            ref={modalVideoRef}
            controls
            playsInline
            loop
            poster="./assets/images/cleanroom-hero.jpg"
          >
            <source src="./assets/videos/jambuwala-facility-hero.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </div>
  );
}

