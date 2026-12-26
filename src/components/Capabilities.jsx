import React, { useCallback, useEffect, useRef, useState } from 'react';

const DISCIPLINES = [
  {
    id: 'manufacturing',
    num: '01',
    short: 'Manufacturing',
    tag: 'WHO-GMP Production',
    title: 'Lean Oral Solid Dosage Suites',
    desc: 'Automated granulation, high-speed rotary compression, film coating, and capsule filling inside climate-controlled cleanrooms engineered for shorter lead times.',
    image: './assets/images/oral-solid-dosages.jpg',
    alt: 'Pharmaceutical blister packs of tablets and capsules produced in oral solid dosage suites',
    metric: '45K+',
    metricLabel: 'Sq. ft. built-up',
    zoneLabel: 'ZONE A · OSD BLOCK',
    specs: ['WHO-GMP Cleanrooms', 'Rotary Compression', 'Film & Enteric Coat'],
    steps: [
      { label: 'Granulation', detail: 'Automated wet & dry granulation inside controlled humidity zones.' },
      { label: 'Compression', detail: 'High-speed rotary presses delivering tight weight & hardness control.' },
      { label: 'Coating & Fill', detail: 'Aqueous/organic film coating and moisture-safe encapsulation.' },
    ],
    ctaLabel: 'Explore plant specifications',
    ctaAction: 'inquiry',
    ctaVariant: 'blue',
    zone: { x: 14, y: 16, w: 128, h: 66, label: '01 OSD', sub: '45K+ sq. ft.' },
  },
  {
    id: 'laboratory',
    num: '02',
    short: 'Laboratory',
    tag: 'GLP Analytical Wing',
    title: 'GLP QA/QC & Stability',
    desc: 'Input API assay, in-process verification, multipoint dissolution profiling, and independent release sign-off backed by documented GLP controls.',
    image: './assets/images/glp-laboratory.jpg',
    alt: 'Scientist operating analytical instruments inside the modern GLP quality control laboratory',
    metric: '100%',
    metricLabel: 'SOP documented',
    zoneLabel: 'ZONE B · QA/QC LAB',
    specs: ['Independent QA', 'Multipoint Dissolution', 'Stability Chambers'],
    steps: [
      { label: 'Input Assay', detail: 'Raw API and excipient verification prior to suite release.' },
      { label: 'In-Process QC', detail: 'Continuous checks across blending, compression, and coating.' },
      { label: 'Disposition', detail: 'Independent QA batch sign-off with audit-ready BMR records.' },
    ],
    ctaLabel: 'Request QMS overview',
    ctaAction: 'inquiry',
    ctaVariant: 'blue',
    zone: { x: 158, y: 16, w: 128, h: 66, label: '02 GLP LAB', sub: 'QC & Stability' },
  },
  {
    id: 'development',
    num: '03',
    short: 'Development',
    tag: 'R&D & Tech Transfer',
    title: 'Formulation R&D & Transfer',
    desc: 'Conventional and sustained-release development, exhibit runs, and frictionless tech-transfer from pilot trial to validated commercial batch.',
    image: './assets/images/formulation-rd.jpg',
    alt: 'Precision pipette dispensing formulation samples into a microplate array',
    metric: 'Pilot→Scale',
    metricLabel: 'Seamless transfer',
    zoneLabel: 'ZONE C · R&D SUITE',
    specs: ['SR & Modified Release', 'Exhibit Batches', 'Method Validation'],
    steps: [
      { label: 'Screening', detail: 'API-excipient compatibility and target dissolution modeling.' },
      { label: 'Pilot Runs', detail: 'Controlled exhibit batches with full process parameter logs.' },
      { label: 'Tech Transfer', detail: 'Validated handover onto commercial compression and pack lines.' },
    ],
    ctaLabel: 'Start tech transfer',
    ctaAction: 'inquiry',
    ctaVariant: 'blue',
    zone: { x: 14, y: 98, w: 128, h: 62, label: '03 R&D', sub: 'Formulation' },
  },
  {
    id: 'exports',
    num: '04',
    short: 'Exports',
    tag: 'Packaging & Dispatch',
    title: 'Multi-Market Export Lines',
    desc: 'Alu-Alu, PVC/PVDC blisters, strip sealing, and multilingual cartons configured for institutional tenders and international distribution partners.',
    image: './assets/images/export-packaging.jpg',
    alt: 'Pharmaceutical capsules ready for blister and multi-market export packaging',
    metric: '12+',
    metricLabel: 'Therapeutic classes',
    zoneLabel: 'ZONE D · PACK LINE',
    specs: ['Alu-Alu & PVC/PVDC', 'Multilingual Cartons', 'Tender Ready'],
    steps: [
      { label: 'Primary Pack', detail: 'High-barrier Alu-Alu, PVC, and PVDC blistering plus strip sealing.' },
      { label: 'Cartoning', detail: 'Compliant multilingual secondary cartons and batch coding.' },
      { label: 'Dispatch', detail: 'Export-documented palletized shipments built for global audits.' },
    ],
    ctaLabel: 'Open product catalog',
    ctaAction: 'catalog',
    ctaVariant: 'red',
    zone: { x: 158, y: 98, w: 128, h: 62, label: '04 EXPORT', sub: 'Blister & Pack' },
  },
];

const FOOTPRINT_STATS = [
  { target: 72, suffix: 'K+', label: 'Campus sq. ft.', id: 'campus' },
  { target: 45, suffix: 'K+', label: 'Cleanroom sq. ft.', id: 'cleanroom' },
  { target: 12, suffix: '+', label: 'Therapeutic classes', id: 'classes' },
  { target: 100, suffix: '%', label: 'SOP documented', id: 'sop' },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

function AnimatedStat({ target, suffix, label, started, reducedMotion }) {
  const [val, setVal] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setVal(target);
      return undefined;
    }
    if (!started) return undefined;
    let raf;
    const duration = 950;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target, reducedMotion]);

  return (
    <div className="cap-stat-tile">
      <strong className="exp-tabular">
        {val}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

export default function Capabilities({ onOpenInquiry, onOpenCatalog, onOpenVideo }) {
  const sectionRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const [activeIdx, setActiveIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [viewMode, setViewMode] = useState('stage'); // 'stage' | 'grid'
  const [autoCycle, setAutoCycle] = useState(false);
  const [inView, setInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const active = DISCIPLINES[activeIdx];
  const activeStep = active.steps[activeStepIdx] || active.steps[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.16 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!autoCycle || isHovered || reducedMotion) return undefined;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % DISCIPLINES.length);
      setActiveStepIdx(0);
    }, 4500);
    return () => clearInterval(id);
  }, [autoCycle, isHovered, reducedMotion]);

  const selectDiscipline = useCallback((idx) => {
    setActiveIdx(idx);
    setActiveStepIdx(0);
  }, []);

  const stepDiscipline = useCallback((delta) => {
    setActiveIdx((prev) => (prev + delta + DISCIPLINES.length) % DISCIPLINES.length);
    setActiveStepIdx(0);
  }, []);

  const handleCta = (action) => {
    if (action === 'catalog') onOpenCatalog?.();
    else onOpenInquiry?.();
  };

  const handleSpotlightMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--my', `${py.toFixed(1)}%`);
  };

  const handleRailKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepDiscipline(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepDiscipline(-1);
    }
  };

  // Flow path highlight based on active zone
  const flowSegments = [
    'M 142 49 L 158 49',
    'M 222 82 L 222 90 L 78 90 L 78 98',
    'M 142 129 L 158 129',
    'M 286 129 L 296 129 L 296 49 L 286 49',
  ];

  return (
    <section
      ref={sectionRef}
      id="exp-capabilities"
      className={`exp-section cap-section${inView ? ' is-inview' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="exp-container">
        {/* Header + View Mode Reshape Controls */}
        <div className="cap-header-row">
          <div className="exp-section-head cap-head-compact">
            <span className="exp-kicker">
              <span className="exp-kicker-line" />
              Integrated Infrastructure
            </span>
            <h2 className="exp-h2">Four disciplines engineered around one unidirectional floor.</h2>
            <p className="exp-sub">
              Explore each wing below or switch layouts to inspect how manufacturing, GLP quality control, R&amp;D transfer, and export packaging operate under one roof.
            </p>
          </div>

          <div className="cap-controls" role="group" aria-label="Infrastructure layout controls">
            <div className="cap-mode-switch" role="tablist" aria-label="Layout view mode">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'stage'}
                className={`cap-mode-btn${viewMode === 'stage' ? ' is-active' : ''}`}
                onClick={() => setViewMode('stage')}
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="1" y="2" width="7" height="12" rx="1.5" fill="currentColor" />
                  <rect x="9.5" y="2" width="2" height="12" rx="0.8" fill="currentColor" opacity="0.5" />
                  <rect x="13" y="2" width="2" height="12" rx="0.8" fill="currentColor" opacity="0.5" />
                </svg>
                Stage
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'grid'}
                className={`cap-mode-btn${viewMode === 'grid' ? ' is-active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="1" y="2" width="6.2" height="5.2" rx="1.4" fill="currentColor" />
                  <rect x="8.8" y="2" width="6.2" height="5.2" rx="1.4" fill="currentColor" opacity="0.65" />
                  <rect x="1" y="8.8" width="6.2" height="5.2" rx="1.4" fill="currentColor" opacity="0.65" />
                  <rect x="8.8" y="8.8" width="6.2" height="5.2" rx="1.4" fill="currentColor" />
                </svg>
                Mosaic
              </button>
            </div>

            <button
              type="button"
              className={`cap-auto-btn${autoCycle ? ' is-active' : ''}`}
              onClick={() => setAutoCycle((prev) => !prev)}
              aria-pressed={autoCycle}
              title="Toggle automatic discipline cycling"
            >
              <span className="cap-auto-dot" aria-hidden="true" />
              {autoCycle ? 'Cycling' : 'Auto'}
            </button>
          </div>
        </div>

        {/* Main Interactive Stage + Live Footprint Blueprint */}
        <div className="cap-workspace">
          {/* LEFT: Reshaping Discipline Showcase */}
          <div
            className={`cap-deck ${viewMode === 'stage' ? 'is-stage' : 'is-grid'}`}
            aria-label="Facility disciplines"
            onKeyDown={handleRailKeyDown}
          >
            {DISCIPLINES.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <article
                  key={item.id}
                  className={`cap-panel${isActive ? ' is-active' : ''}`}
                  onPointerMove={handleSpotlightMove}
                  onClick={() => {
                    if (!isActive) selectDiscipline(idx);
                  }}
                  aria-label={`${item.num} ${item.title}`}
                  data-active={isActive}
                >
                  <div className="cap-panel-media">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                    <div className="cap-panel-scrim" aria-hidden="true" />
                  </div>

                  {/* Collapsed spine trigger (shown only in Stage mode when inactive) */}
                  <button
                    type="button"
                    className="cap-spine-trigger"
                    onClick={() => selectDiscipline(idx)}
                    aria-expanded={isActive}
                    aria-label={`Expand ${item.short}`}
                  >
                    <span className="cap-spine-num exp-tabular">{item.num}</span>
                    <span className="cap-spine-label">{item.short}</span>
                    <span className="cap-spine-plus" aria-hidden="true">+</span>
                  </button>

                  {/* Top floating corner badge on active / grid cards */}
                  <div className="cap-panel-top">
                    <span className="cap-zone-pill">
                      <span className="cap-zone-dot" aria-hidden="true" />
                      {item.zoneLabel}
                    </span>
                    <span className="cap-panel-metric exp-tabular">
                      <strong>{item.metric}</strong>
                      <span>{item.metricLabel}</span>
                    </span>
                  </div>

                  {/* Bottom rich content */}
                  <div className="cap-panel-content">
                    <div className="cap-panel-copy">
                      <span className="cap-panel-tag">{item.tag}</span>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>

                    {/* Interactive micro-process stepper on active stage panel */}
                    {viewMode === 'stage' && isActive && (
                      <div className="cap-micro-flow" onClick={(e) => e.stopPropagation()}>
                        <div className="cap-step-tabs" role="group" aria-label={`${item.short} workflow steps`}>
                          {item.steps.map((step, sIdx) => (
                            <button
                              key={step.label}
                              type="button"
                              className={`cap-step-tab${sIdx === activeStepIdx ? ' is-active' : ''}`}
                              onClick={() => setActiveStepIdx(sIdx)}
                              aria-pressed={sIdx === activeStepIdx}
                            >
                              <span className="exp-tabular">{sIdx + 1}.</span> {step.label}
                            </button>
                          ))}
                        </div>
                        <p className="cap-step-detail">{activeStep.detail}</p>
                      </div>
                    )}

                    {/* Spec pills */}
                    <div className="cap-spec-row">
                      {item.specs.map((spec) => (
                        <span key={spec} className="cap-spec-chip">
                          {spec}
                        </span>
                      ))}
                    </div>

                    <div className="cap-panel-actions" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => handleCta(item.ctaAction)}
                        className={`cap-cta-btn${item.ctaVariant === 'red' ? ' is-red' : ''}`}
                      >
                        {item.ctaLabel}
                      </button>

                      {viewMode === 'stage' && isActive && (
                        <div className="cap-inline-nav">
                          <button
                            type="button"
                            className="cap-arrow-btn"
                            onClick={() => stepDiscipline(-1)}
                            aria-label="Previous discipline"
                          >
                            ←
                          </button>
                          <button
                            type="button"
                            className="cap-arrow-btn"
                            onClick={() => stepDiscipline(1)}
                            aria-label="Next discipline"
                          >
                            →
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Active bottom accent progress bar */}
                  <div className="cap-panel-rail" aria-hidden="true">
                    <span className="cap-panel-rail-fill" />
                  </div>
                </article>
              );
            })}
          </div>

          {/* RIGHT: Compact Live Footprint Telemetry & Interactive Blueprint */}
          <aside className="cap-blueprint-card" onPointerMove={handleSpotlightMove} aria-label="Live Campus Footprint Blueprint">
            <div className="cap-bp-top">
              <div className="cap-bp-header">
                <span className="cap-live-pill">
                  <span className="cap-live-dot" aria-hidden="true" />
                  Live Footprint
                </span>
                <span className="cap-bp-code exp-tabular">UNIT · G-II</span>
              </div>
              <h3>Built to scale globally without moving plants.</h3>
              <p>
                Click any zone on the schematic to inspect unidirectional material flow and quality separation.
              </p>
            </div>

            {/* Interactive SVG Floor Plan Schematic */}
            <div className="cap-bp-map-wrap">
              <svg
                className="cap-bp-svg"
                viewBox="0 0 300 176"
                role="img"
                aria-label="Interactive facility blueprint connecting Manufacturing, Laboratory, R&D, and Export zones"
              >
                <defs>
                  <pattern id="capGridPattern" width="14" height="14" patternUnits="userSpaceOnUse">
                    <path d="M 14 0 L 0 0 0 14" fill="none" stroke="rgba(254,254,254,0.08)" strokeWidth="0.7" />
                  </pattern>
                </defs>

                {/* Architectural grid backdrop */}
                <rect x="2" y="2" width="296" height="172" rx="14" fill="rgba(254,254,254,0.04)" stroke="rgba(254,254,254,0.14)" strokeWidth="1" />
                <rect x="2" y="2" width="296" height="172" rx="14" fill="url(#capGridPattern)" />

                {/* Unidirectional flow connector lines */}
                {flowSegments.map((d, sIdx) => (
                  <g key={d}>
                    <path d={d} fill="none" stroke="rgba(254,254,254,0.22)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path
                      d={d}
                      fill="none"
                      stroke={sIdx === activeIdx ? '#D1262A' : 'rgba(254,254,254,0.65)'}
                      strokeWidth={sIdx === activeIdx ? '2.6' : '1.5'}
                      strokeDasharray="5 5"
                      className="cap-flow-dash"
                    />
                  </g>
                ))}

                {/* Interactive Zone Blocks */}
                {DISCIPLINES.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  const { x, y, w, h, label, sub } = item.zone;
                  return (
                    <g
                      key={item.id}
                      className={`cap-bp-zone${isActive ? ' is-active' : ''}`}
                      onClick={() => selectDiscipline(idx)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${item.title}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          selectDiscipline(idx);
                        }
                      }}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        rx="10"
                        fill={isActive ? '#D1262A' : 'rgba(254,254,254,0.08)'}
                        stroke={isActive ? '#FEFEFE' : 'rgba(254,254,254,0.28)'}
                        strokeWidth={isActive ? '1.8' : '1'}
                      />
                      {/* Pulse beacon dot on active zone */}
                      <circle
                        cx={x + w - 13}
                        cy={y + 13}
                        r={isActive ? 4 : 2.8}
                        fill={isActive ? '#FEFEFE' : 'rgba(254,254,254,0.45)'}
                        className={isActive ? 'cap-bp-beacon' : ''}
                      />
                      <text
                        x={x + 12}
                        y={y + 28}
                        fill="#FEFEFE"
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="Space Grotesk, sans-serif"
                        letterSpacing="0.02em"
                      >
                        {label}
                      </text>
                      <text
                        x={x + 12}
                        y={y + 46}
                        fill={isActive ? 'rgba(254,254,254,0.92)' : 'rgba(254,254,254,0.68)'}
                        fontSize="10"
                        fontFamily="IBM Plex Sans, sans-serif"
                      >
                        {sub}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <div className="cap-bp-caption">
                <span>Active wing: <strong>{active.short}</strong></span>
                <span className="exp-tabular">{active.num} / 04</span>
              </div>
            </div>

            {/* Count-up 2x2 Stat Grid */}
            <div className="cap-stat-grid">
              {FOOTPRINT_STATS.map((stat) => (
                <AnimatedStat
                  key={stat.id}
                  target={stat.target}
                  suffix={stat.suffix}
                  label={stat.label}
                  started={inView}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>

            {/* Interactive Video Tour CTA */}
            <button type="button" onClick={onOpenVideo} className="cap-tour-btn">
              <span className="cap-tour-play" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M3 1.8L10 6L3 10.2V1.8Z" fill="currentColor" />
                </svg>
              </span>
              <span className="cap-tour-text">
                <strong>Watch Facility Tour</strong>
                <span>Changodar WHO-GMP Campus</span>
              </span>
              <span className="cap-tour-eq" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </aside>
        </div>

        {/* Bottom Interactive Material-Flow Sync Rail */}
        <div className="cap-flow-rail" role="tablist" aria-label="Jump to facility wing" onKeyDown={handleRailKeyDown}>
          <div className="cap-flow-rail-label">
            <span>Material &amp; Quality Flow</span>
          </div>
          <div className="cap-flow-rail-items">
            {DISCIPLINES.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`cap-rail-item${isActive ? ' is-active' : ''}`}
                  onClick={() => selectDiscipline(idx)}
                >
                  <span className="cap-rail-num exp-tabular">{item.num}</span>
                  <span className="cap-rail-copy">
                    <strong>{item.short}</strong>
                    <span>{item.specs[0]}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
