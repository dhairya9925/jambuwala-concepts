import React, { useEffect, useRef, useState } from 'react';

const SPEEDS = [1, 1.5, 0.75];

export default function VideoStage({ videoRef, onOpenVideo }) {
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const hudTopRef = useRef(null);
  const hudBottomRef = useRef(null);
  const chipRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(0);

  // Subtle spring-interpolated 3D cursor-tracking parallax tilt (±3° / ±4°)
  useEffect(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!stage || !frame || reduceMotion) return undefined;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    const render = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      frame.style.transform = `perspective(1400px) rotateX(${(-currentY * 3).toFixed(2)}deg) rotateY(${(currentX * 4).toFixed(2)}deg)`;

      if (videoRef.current) {
        videoRef.current.style.transform = `scale(1.03) translate3d(${(-currentX * 4).toFixed(1)}px, ${(-currentY * 3).toFixed(1)}px, 0)`;
      }
      if (hudTopRef.current) {
        hudTopRef.current.style.transform = `translate3d(${(currentX * 3).toFixed(1)}px, ${(currentY * 2).toFixed(1)}px, 0)`;
      }
      if (hudBottomRef.current) {
        hudBottomRef.current.style.transform = `translate3d(${(currentX * 4.5).toFixed(1)}px, ${(currentY * 3).toFixed(1)}px, 0)`;
      }
      if (chipRef.current) {
        chipRef.current.style.translate = `${(currentX * 7).toFixed(1)}px ${(currentY * 5).toFixed(1)}px`;
      }

      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
        if (targetX === 0 && targetY === 0) {
          frame.style.transform = '';
          if (videoRef.current) videoRef.current.style.transform = '';
          if (hudTopRef.current) hudTopRef.current.style.transform = '';
          if (hudBottomRef.current) hudBottomRef.current.style.transform = '';
          if (chipRef.current) chipRef.current.style.translate = '';
        }
      }
    };

    const kick = () => {
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    const onMove = (e) => {
      if (window.innerWidth < 768) return;
      const rect = frame.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      frame.style.setProperty('--vx', `${(px * 100).toFixed(1)}%`);
      frame.style.setProperty('--vy', `${(py * 100).toFixed(1)}%`);
      frame.classList.add('is-tilting');
      targetX = (px - 0.5) * 2;
      targetY = (py - 0.5) * 2;
      kick();
    };

    const onLeave = () => {
      frame.classList.remove('is-tilting');
      targetX = 0;
      targetY = 0;
      kick();
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    return () => {
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [videoRef]);

  // Keep button label synced with actual playback state (e.g. after modal resume)
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return undefined;
    const onPlay = () => setPaused(false);
    const onPause = () => setPaused(true);
    vid.addEventListener('play', onPlay);
    vid.addEventListener('pause', onPause);
    return () => {
      vid.removeEventListener('play', onPlay);
      vid.removeEventListener('pause', onPause);
    };
  }, [videoRef]);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.muted = true;
      vid.play().catch(() => {});
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  const cycleSpeed = () => {
    const nextIdx = (speedIdx + 1) % SPEEDS.length;
    setSpeedIdx(nextIdx);
    if (videoRef.current) videoRef.current.playbackRate = SPEEDS[nextIdx];
  };

  return (
    <div ref={stageRef} className="exp-video-stage-wrap">
      <div ref={frameRef} className="exp-video-frame">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="./assets/images/design5-clinical-qc.jpg"
        >
          <source src="./assets/videos/jambuwala-lab-reel.mp4" type="video/mp4" />
        </video>
        <div className="exp-video-scrim" />
        <div className="exp-video-glare" aria-hidden="true" />

        <div ref={hudTopRef} className="exp-video-hud-top">
          <div className="orb-hud-left">
            <span className="exp-hud-pill exp-hud-pill-red">
              <span className="orb-chip-dot" />
              Lab Reel
            </span>
            <span className="exp-hud-pill">Tablets &amp; Capsules</span>
          </div>

          <div className="exp-video-controls">
            <button type="button" onClick={cycleSpeed} className="exp-vid-ctrl" title="Change playback speed">
              {SPEEDS[speedIdx]}× Speed
            </button>
            <button type="button" onClick={togglePlayback} className="exp-vid-ctrl">
              {paused ? '▶ Play BG' : '❚❚ Pause BG'}
            </button>
            <button type="button" onClick={onOpenVideo} className="exp-vid-ctrl exp-vid-ctrl-light">
              Expand Film ↗
            </button>
          </div>
        </div>

        <div ref={hudBottomRef} className="exp-video-hud-bottom">
          <div>
            <span className="orb-hud-badge">Gallops Industrial Park-II</span>
            <h3>WHO-GMP Production Suites &amp; GLP Analytical Wing</h3>
          </div>
          <p>Upgradeable to EU-GMP &amp; USFDA norms</p>
        </div>
      </div>

      <div ref={chipRef} className="exp-floating-chip">
        <div className="exp-floating-chip-ring">QC</div>
        <div>
          <strong className="orb-chip-title">Independent QA Release</strong>
          <span className="orb-chip-sub">Batch traceability from API to export carton</span>
        </div>
      </div>
    </div>
  );
}

