import React, { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Capabilities from './components/Capabilities.jsx';
import LifecycleWheel from './components/LifecycleWheel.jsx';
import DosageExplorer from './components/DosageExplorer.jsx';
import ValuesCta from './components/ValuesCta.jsx';
import Footer from './components/Footer.jsx';
import CatalogModal from './components/CatalogModal.jsx';
import InquiryModal from './components/InquiryModal.jsx';
import VideoModal from './components/VideoModal.jsx';

export default function App() {
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const heroVideoRef = useRef(null);
  const wasPlayingRef = useRef(false);

  const openVideo = useCallback(() => {
    const bg = heroVideoRef.current;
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
    const bg = heroVideoRef.current;
    if (bg && wasPlayingRef.current) {
      wasPlayingRef.current = false;
      bg.muted = true;
      bg.play().catch(() => {});
    }
  }, []);

  // Close active modal on Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (videoOpen) closeVideo();
      else if (catalogOpen) setCatalogOpen(false);
      else if (inquiryOpen) setInquiryOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [videoOpen, catalogOpen, inquiryOpen, closeVideo]);

  return (
    <div className="orbital-root">
      <Header
        onOpenCatalog={() => setCatalogOpen(true)}
        onOpenInquiry={() => setInquiryOpen(true)}
        onOpenVideo={openVideo}
      />

      <main>
        <Hero
          videoRef={heroVideoRef}
          onOpenInquiry={() => setInquiryOpen(true)}
          onOpenCatalog={() => setCatalogOpen(true)}
          onOpenVideo={openVideo}
        />
        <Marquee />
        <Capabilities
          onOpenInquiry={() => setInquiryOpen(true)}
          onOpenCatalog={() => setCatalogOpen(true)}
          onOpenVideo={openVideo}
        />
        <LifecycleWheel />
        <DosageExplorer
          onOpenCatalog={() => setCatalogOpen(true)}
          onOpenInquiry={() => setInquiryOpen(true)}
        />
        <ValuesCta onOpenInquiry={() => setInquiryOpen(true)} />
      </main>

      <Footer />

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
