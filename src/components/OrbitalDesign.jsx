import React from 'react';
import Header from './Header.jsx';
import Hero from './Hero.jsx';
import Marquee from './Marquee.jsx';
import Capabilities from './Capabilities.jsx';
import LifecycleWheel from './LifecycleWheel.jsx';
import DosageExplorer from './DosageExplorer.jsx';
import ValuesCta from './ValuesCta.jsx';
import Footer from './Footer.jsx';

export default function OrbitalDesign({ onOpenCatalog, onOpenInquiry, onOpenVideo, videoRef }) {
  return (
    <div id="option-9" className="orbital-root">
      <Header
        onOpenCatalog={onOpenCatalog}
        onOpenInquiry={onOpenInquiry}
        onOpenVideo={onOpenVideo}
      />
      <main>
        <Hero
          videoRef={videoRef}
          onOpenInquiry={onOpenInquiry}
          onOpenCatalog={onOpenCatalog}
          onOpenVideo={onOpenVideo}
        />
        <Marquee />
        <Capabilities
          onOpenInquiry={onOpenInquiry}
          onOpenCatalog={onOpenCatalog}
          onOpenVideo={onOpenVideo}
        />
        <LifecycleWheel />
        <DosageExplorer onOpenCatalog={onOpenCatalog} onOpenInquiry={onOpenInquiry} />
        <ValuesCta onOpenInquiry={onOpenInquiry} />
      </main>
      <Footer />
    </div>
  );
}

