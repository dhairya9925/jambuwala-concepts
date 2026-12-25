import React, { useCallback, useEffect, useRef, useState } from 'react';
import StudioBar from './components/StudioBar.jsx';
import CompareModal from './components/CompareModal.jsx';
import DesignClinical1B from './components/DesignClinical1B.jsx';
import DesignHorizon4 from './components/DesignHorizon4.jsx';
import OrbitalDesign from './components/OrbitalDesign.jsx';
import CatalogModal from './components/CatalogModal.jsx';
import InquiryModal from './components/InquiryModal.jsx';
import VideoModal from './components/VideoModal.jsx';

export default function App() {
  const [activeDesign, setActiveDesign] = useState('orbital');
  const [barHidden, setBarHidden] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const activeVideoRef = useRef(null);
  const wasPlayingRef = useRef(false);

  const handleSelectDesign = useCallback((id) => {
    setActiveDesign(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openVideo = useCallback(() => {
    const bg = activeVideoRef.current;
    if (bg && !bg.paused) {
      wasPlayingRef.current = true;
      bg.pause();
    } else {
      wasPlayingRef.current = false;
    }
    setVideoOpen(true);
  }, []);

  const closeVideo = useCallback(() => {
    setVideoOpen(false);
    const bg = activeVideoRef.current;
    if (bg && wasPlayingRef.current) {
      wasPlayingRef.current = false;
      bg.muted = true;
      bg.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (videoOpen) closeVideo();
      else if (compareOpen) setCompareOpen(false);
      else if (catalogOpen) setCatalogOpen(false);
      else if (inquiryOpen) setInquiryOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [videoOpen, compareOpen, catalogOpen, inquiryOpen, closeVideo]);

  return (
    <div className={barHidden ? '' : 'gallery-has-bar'}>
      <StudioBar
        activeDesign={activeDesign}
        onSelectDesign={handleSelectDesign}
        onOpenCompare={() => setCompareOpen(true)}
        hidden={barHidden}
        onToggleHidden={() => setBarHidden((prev) => !prev)}
      />

      {activeDesign === '1b' && (
        <DesignClinical1B
          onOpenCatalog={() => setCatalogOpen(true)}
          onOpenInquiry={() => setInquiryOpen(true)}
          onOpenVideo={openVideo}
        />
      )}

      {activeDesign === '4' && (
        <DesignHorizon4
          videoRef={activeVideoRef}
          onOpenCatalog={() => setCatalogOpen(true)}
          onOpenInquiry={() => setInquiryOpen(true)}
          onOpenVideo={openVideo}
        />
      )}

      {activeDesign === 'orbital' && (
        <OrbitalDesign
          videoRef={activeVideoRef}
          onOpenCatalog={() => setCatalogOpen(true)}
          onOpenInquiry={() => setInquiryOpen(true)}
          onOpenVideo={openVideo}
        />
      )}

      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        activeDesign={activeDesign}
        onSelectDesign={handleSelectDesign}
      />
      <CatalogModal
        open={catalogOpen}
        onClose={() => setCatalogOpen(false)}
        onOpenInquiry={() => setInquiryOpen(true)}
      />
      <InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
      <VideoModal open={videoOpen} onClose={closeVideo} />
    </div>
  );
}
